/* Neighborhoods: the list parents pick from in onboarding, profile and Discovery.
   Added 29 Dec 2026 from the call with Mohit (list lives in Sprout, synced or added by hand).
   Example data only. Rules this screen shows:
   - Names come from a ZIP search or from an admin. The first search for a ZIP saves its results here,
     so the next parent with that ZIP reads this list (Tony, 30 Dec 2026).
   - Parents cannot add one (Tony, 30 Dec 2026: no "Add it"). An admin adds it here. Skipping the step is proposed, not decided.
   - A sync only offers new names. It never renames or removes one.
   - A neighborhood with families in it cannot be removed, only merged.
   - A parent has one neighborhood or none. An admin adds, moves or removes a parent from Users (Tony, 30 Dec 2026).
     Example data treats each parent as one family. A linked spouse is still an open question. */
(function(){
  var $ = function(id){ return document.getElementById(id); };
  var esc = function(s){ return String(s).replace(/[&<>"']/g, function(c){ return '&#'+c.charCodeAt(0)+';'; }); };
  var ART = '<img src="assets/illustrations/neighborhood.webp" alt=""/>';
  var CHECK = '<svg viewBox="0 0 24 24"><path d="M5 12l5 5L20 7"/></svg>';

  var LIST = [
    { id:1, name:'Circle C Ranch', city:'Austin, TX', zips:['78739'], families:214, by:'ZIP search', on:'Dec 18, 2026', point:'30.1866, -97.8848' },
    { id:2, name:'Avana', city:'Austin, TX', zips:['78739'], families:52, by:'ZIP search', on:'Dec 18, 2026', point:'' },
    { id:3, name:'Meridian', city:'Austin, TX', zips:['78739'], families:38, by:'ZIP search', on:'Dec 18, 2026', point:'' },
    { id:4, name:'Legend Oaks', city:'Austin, TX', zips:['78749'], families:27, by:'ZIP search', on:'Dec 18, 2026', point:'' },
    { id:5, name:'Shady Hollow', city:'Austin, TX', zips:['78739','78748'], families:9, by:'Admin', on:'Dec 21, 2026', point:'' },
    { id:6, name:'Shady Hollow West', city:'Austin, TX', zips:['78748'], families:0, by:'Admin', on:'Dec 21, 2026', point:'' },
    { id:7, name:'Circle C', city:'Austin, TX', zips:['78739'], families:3, by:'ZIP search', on:'Dec 27, 2026', point:'' },
    { id:8, name:'Greyrock Ridge', city:'Austin, TX', zips:['78739'], families:1, by:'ZIP search', on:'Dec 28, 2026', point:'' }
  ];
  /* What a sync brings back. The source is still open (see HANDOFF note in the meeting file). */
  var SOURCE = [
    ['Circle C Ranch','78739'],['Avaña','78739'],['Meridian','78739'],['Legend Oaks','78749'],['Shady Hollow','78748'],
    ['Belterra','78737'],['Maple Run','78749'],['Sendera','78749'],['Travis Country','78735']
  ];
  var nextId = 9, query = '', lastSync = 'Dec 18, 2026';

  var get = function(id){ return LIST.find(function(n){ return n.id === id; }); };
  var fam = function(n){ return n === 1 ? '1 family' : n + ' families'; };
  var plain = function(s){ return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim(); };
  var shares = function(a,b){ return a.some(function(z){ return b.indexOf(z) > -1; }); };
  /* Same ZIP and one name starts with the other: "Circle C" and "Circle C Ranch" */
  function lookalike(name, zips, skip){
    var p = plain(name); if(!p) return null;
    return LIST.filter(function(n){
      var q = plain(n.name);
      return n.id !== skip && shares(zips, n.zips) && (q === p || q.indexOf(p + ' ') === 0 || p.indexOf(q + ' ') === 0);
    }).sort(function(a,b){ return b.families - a.families; })[0] || null;
  }

  /* ── list ── */
  function render(){
    var q = plain(query);
    var rows = LIST.filter(function(n){ return !q || plain(n.name + ' ' + n.city + ' ' + n.zips.join(' ')).indexOf(q) > -1; })
      .sort(function(a,b){ return b.families - a.families; });
    $('nbBody').innerHTML = rows.map(function(n){
      return '<tr data-nb="'+n.id+'"><td><div class="ev-cell"><div class="ev-thumb nb-thumb">'+ART+'</div><div class="event-name-cell">'+esc(n.name)+'<div class="sub">'+esc(n.city)+'</div></div></div></td>'+
        '<td class="td-muted">'+esc(n.zips.join(', '))+'</td><td class="td-muted">'+n.families+'</td><td class="td-muted">'+n.by+'</td>'+
        '<td><button class="action-btn" type="button" aria-label="Edit '+esc(n.name)+'">Edit</button></td></tr>';
    }).join('') || '<tr class="nb-none"><td colspan="5">No neighborhood matches “'+esc(query)+'”.</td></tr>';
    $('nbSync').textContent = 'Last sync ' + lastSync;
  }

  /* ── form shared by Add and Edit ── */
  function fields(n){
    return '<div class="fieldrow"><label for="nbName">Name</label><input id="nbName" value="'+esc(n.name)+'" placeholder="Circle C Ranch" autocomplete="off"/></div>'+
      '<div class="nb-two"><div class="fieldrow"><label for="nbCity">City</label><input id="nbCity" value="'+esc(n.city)+'"/></div>'+
      '<div class="fieldrow"><label for="nbZips">ZIP codes</label><input id="nbZips" value="'+esc(n.zips.join(', '))+'" placeholder="78739" inputmode="numeric"/></div></div>'+
      '<div class="fieldrow"><label for="nbPoint">Center point (optional)</label><input id="nbPoint" value="'+esc(n.point)+'" placeholder="Latitude, longitude"/><div class="nb-help">For the miles parents see. If empty, Sprout uses the center of the ZIP.</div></div>'+
      '<div class="nb-err" id="nbErr" role="alert"></div>';
  }
  function read(skip){
    var v = { name:$('nbName').value.trim(), city:$('nbCity').value.trim(), zips:$('nbZips').value.split(/[\s,]+/).filter(Boolean), point:$('nbPoint').value.trim() }, err = '';
    var xy = v.point.split(',').map(Number);
    if(!v.name) err = 'Add a name.';
    else if(!v.city) err = 'Add a city.';
    else if(!v.zips.length || v.zips.some(function(z){ return !/^\d{5}$/.test(z); })) err = 'Add a 5-digit ZIP. Put a comma between two ZIPs.';
    else if(v.point && !(xy.length === 2 && Math.abs(xy[0]) <= 90 && Math.abs(xy[1]) <= 180)) err = 'Write the center point as latitude, longitude.';
    else { var same = LIST.find(function(n){ return n.id !== skip && plain(n.name) === plain(v.name) && shares(n.zips, v.zips); }); if(same) err = same.name + ' is already in ' + same.zips.join(', ') + '.'; }
    $('nbErr').textContent = err;
    return err ? null : v;
  }

  /* ── edit drawer ── */
  function openEdit(id){
    var n = get(id);
    var hero = $('drawerHero'); hero.style.background = 'linear-gradient(135deg,#dcecdf,#f8f5ee)';
    hero.innerHTML = '<button class="x nb-x" type="button" aria-label="Close" onclick="closeDrawer()"><svg viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8"/></svg></button><div class="nb-hero">'+ART+'</div>';
    $('drawerBody').innerHTML = '<div class="drawer-title">'+esc(n.name)+'</div><div class="drawer-club">'+fam(n.families)+' · Added by '+({'ZIP search':'a ZIP search',Sync:'sync',Admin:'an admin'})[n.by]+' on '+n.on+'</div>'+
      fields(n)+(n.families ? '<div class="nb-help">'+fam(n.families)+' will see the new name in chat, the directory and on profiles.</div>' : '');
    $('drawerFoot').innerHTML = '<button class="btn btn-primary btn-full" type="button" id="nbSave">Save changes</button>'+
      '<button class="btn btn-secondary btn-full" type="button" id="nbMerge">Merge into another neighborhood</button>'+
      (n.families ? '' : '<button class="btn btn-danger btn-full" type="button" id="nbRemove">Remove</button>');
    $('nbSave').onclick = function(){ var v = read(id); if(!v) return; Object.assign(n, v); closeDrawer(); render(); showToast(n.name + ' is saved.'); };
    $('nbMerge').onclick = function(){ openMerge(id); };
    if($('nbRemove')) $('nbRemove').onclick = function(){ openRemove(id); };
    openDrawerUI();
  }

  /* ── modals ── */
  function modal(html){ $('nbModalBox').innerHTML = html; $('nbModal').classList.add('on'); }
  function closeModal(){ $('nbModal').classList.remove('on'); }
  function buttons(id, label, kind){ return '<div class="modal-btns"><button class="btn btn-secondary" type="button" data-nbclose>Cancel</button><button class="btn '+(kind||'btn-primary')+'" type="button" id="'+id+'">'+label+'</button></div>'; }

  function openMerge(id, target){
    var n = get(id), others = LIST.filter(function(x){ return x.id !== id; }).sort(function(a,b){ return (shares(b.zips,n.zips)?1:0)-(shares(a.zips,n.zips)?1:0) || b.families - a.families; });
    var to = target || others[0].id;
    function draw(){
      var t = get(to);
      modal('<h3 id="nbModalTitle">Merge '+esc(n.name)+'?</h3><p class="sub">Pick the one to keep.</p><div class="nb-pick" role="radiogroup" aria-label="Neighborhood to keep">'+others.map(function(o){
        return '<button type="button" role="radio" aria-checked="'+(o.id===to)+'" class="nb-opt'+(o.id===to?' on':'')+'" data-to="'+o.id+'"><i></i><span>'+esc(o.name)+'<small>'+esc(o.zips.join(', '))+' · '+fam(o.families)+'</small></span></button>'; }).join('')+
        '</div><div class="nb-note">'+(n.families ? (n.families===1?'1 family moves':n.families+' families move')+' to '+esc(t.name)+' and its chat. ' : '')+'The '+esc(n.name)+' group closes. This can’t be undone.</div>'+buttons('nbDoMerge','Merge'));
      $('nbModalBox').querySelectorAll('.nb-opt').forEach(function(b){ b.onclick = function(){ var y = $('nbModalBox').querySelector('.nb-pick').scrollTop; to = +b.dataset.to; draw(); $('nbModalBox').querySelector('.nb-pick').scrollTop = y; }; });
      $('nbDoMerge').onclick = function(){ t.families += n.families; USERS.forEach(function(u){ if(u.nb === id) u.nb = t.id; }); LIST = LIST.filter(function(x){ return x.id !== id; }); closeModal(); closeDrawer(); render(); showToast(n.name + ' is now part of ' + t.name + '.'); };
    }
    draw();
  }
  function openRemove(id){
    var n = get(id);
    modal('<h3 id="nbModalTitle">Remove '+esc(n.name)+'?</h3><p class="sub">No families are in it. Parents won’t see it in the list anymore.</p>'+buttons('nbDoRemove','Remove','btn-danger'));
    $('nbDoRemove').onclick = function(){ LIST = LIST.filter(function(x){ return x.id !== id; }); closeModal(); closeDrawer(); render(); showToast(n.name + ' is removed.'); };
  }
  function openAdd(then, name){
    modal('<h3 id="nbModalTitle">Add neighborhood</h3><p class="sub">Parents in these ZIP codes can pick it right away.</p>'+fields({name:name||'',city:'Austin, TX',zips:[],point:''})+buttons('nbDoAdd','Add neighborhood'));
    $('nbDoAdd').onclick = function(){ var v = read(0); if(!v) return; v.id = nextId++; v.families = 0; v.by = 'Admin'; v.on = 'Dec 29, 2026'; LIST.push(v); render(); if(then) return then(v.id); closeModal(); showToast(v.name + ' is added.'); };
    $('nbName').focus();
  }
  function openSync(){
    var fresh = [], have = 0;
    SOURCE.forEach(function(s){
      var like = lookalike(s[0], [s[1]], 0);
      if(like && plain(like.name) === plain(s[0]) && like.name === s[0]) have++;
      else fresh.push({ name:s[0], zip:s[1], like:like, on:!like });
    });
    function draw(){
      var c = fresh.filter(function(f){ return f.on; }).length;
      var same = fresh.filter(function(f){ return f.like; }).length;
      if(!fresh.length) return modal('<h3 id="nbModalTitle">Everything is up to date</h3><p class="sub">Austin, TX · '+have+' found, all already in Sprout.</p><div class="modal-btns"><button class="btn btn-primary" type="button" data-nbclose>Close</button></div>');
      modal('<h3 id="nbModalTitle">Review the sync</h3><p class="sub">Austin, TX · '+(fresh.length-same)+' new, '+(same ? same+' to compare, ' : '')+have+' already in Sprout</p><div class="nb-pick">'+fresh.map(function(f,i){
        return '<button type="button" role="checkbox" aria-checked="'+f.on+'" class="nb-opt box'+(f.on?' on':'')+'" data-i="'+i+'"><i>'+CHECK+'</i><span>'+esc(f.name)+'<small'+(f.like?' class="w"':'')+'>'+f.zip+(f.like?' · Looks like '+esc(f.like.name):'')+'</small></span></button>'; }).join('')+
        '</div><div class="nb-note">A sync only adds. Names you edited stay as they are.</div>'+buttons('nbDoSync', c ? 'Add '+c : 'Add none'));
      $('nbDoSync').disabled = !c;
      $('nbModalBox').querySelectorAll('.nb-opt').forEach(function(b){ b.onclick = function(){ var f = fresh[+b.dataset.i]; f.on = !f.on; draw(); }; });
      $('nbDoSync').onclick = function(){
        fresh.filter(function(f){ return f.on; }).forEach(function(f){ LIST.push({ id:nextId++, name:f.name, city:'Austin, TX', zips:[f.zip], families:0, by:'Sync', on:'Dec 29, 2026', point:'' }); });
        lastSync = 'Dec 29, 2026'; closeModal(); render(); showToast(c === 1 ? '1 neighborhood added.' : c + ' neighborhoods added.');
      };
    }
    draw();
  }

  /* ── users: one neighborhood per parent ── */
  var usTab = 'all', usQuery = '', picked = [];
  var user = function(id){ return USERS.find(function(u){ return u.id === id; }); };
  var canMove = function(u){ return u.status !== 'banned'; };
  var people = function(n){ return n === 1 ? '1 parent' : n + ' parents'; };
  function names(us){
    var a = us.map(function(u){ return u.name; });
    if(a.length > 3) a = a.slice(0,2).concat((a.length - 2) + ' more');
    return a.length === 1 ? a[0] : a.slice(0,-1).join(', ') + ' and ' + a[a.length-1];
  }
  function place(us, to){
    us.forEach(function(u){
      if(u.nb === to) return;
      if(u.nb) get(u.nb).families--;
      if(to) get(to).families++;
      u.nb = to;
    });
    picked = []; renderUsers(); render();
  }
  window.UserNb = {
    visible: function(){
      var q = plain(usQuery);
      return USERS.filter(function(u){ return (usTab === 'all' || (!u.nb && canMove(u))) && (!q || plain(u.name + ' ' + u.email + ' ' + (u.nb ? get(u.nb).name : '')).indexOf(q) > -1); });
    },
    checkCell: function(u){ return '<td class="us-pick" onclick="event.stopPropagation()"><input type="checkbox" class="us-check" data-us="'+u.id+'"'+(picked.indexOf(u.id) > -1 ? ' checked' : '')+(canMove(u) ? '' : ' disabled')+' aria-label="Select '+esc(u.name)+'"></td>'; },
    nameCell: function(u){ return '<td class="td-muted">'+(u.nb ? esc(get(u.nb).name) : 'None')+'</td>'; },
    emptyRow: function(){ return '<tr class="nb-none"><td colspan="8">'+(usQuery ? 'No parent matches “'+esc(usQuery)+'”.' : 'Every parent has a neighborhood.')+'</td></tr>'; },
    section: function(u){
      var n = u.nb && get(u.nb);
      return '<div class="drawer-sec"><div class="drawer-sec-lbl">Neighborhood</div><div class="us-nb">'+(n ? '<div class="ev-thumb nb-thumb">'+ART+'</div>' : '')+
        '<div class="tx">'+(n ? esc(n.name)+'<small>'+esc(n.zips.join(', '))+'</small>' : 'None')+'</div>'+
        (!canMove(u) ? '' : n ? '<div><button class="action-btn" type="button" onclick="UserNb.pick(['+u.id+'])">Change</button><span class="sep">·</span><button class="action-btn danger" type="button" onclick="UserNb.remove('+u.id+')">Remove</button></div>'
          : '<button class="action-btn" type="button" onclick="UserNb.pick(['+u.id+'])">Add</button>')+'</div></div>';
    },
    /* counts, the select-all box and the button follow the list */
    sync: function(){
      picked = picked.filter(function(id){ return canMove(user(id)); });
      var rows = this.visible().filter(canMove), on = rows.filter(function(u){ return picked.indexOf(u.id) > -1; }).length, t = $('usTabs').querySelectorAll('.tab');
      t.forEach(function(x){ x.classList.toggle('active', x.dataset.ustab === usTab); });
      t[0].querySelector('.n').textContent = USERS.length;
      t[1].querySelector('.n').textContent = USERS.filter(function(u){ return !u.nb && canMove(u); }).length;
      $('usAll').checked = rows.length > 0 && on === rows.length; $('usAll').indeterminate = on > 0 && on < rows.length; $('usAll').disabled = !rows.length;
      $('usAddBtn').disabled = !picked.length;
      $('usAddBtn').textContent = picked.length ? 'Add ' + picked.length + ' to neighborhood' : 'Add to neighborhood';
    },
    /* the same picker for one parent and for many */
    pick: function(ids, start){
      var us = ids.map(user), one = us.length === 1 && us[0], from = one && one.nb, find = '', to = start || 0;
      var drawer = $('drawer').classList.contains('on');
      var title = one ? (from ? 'Move ' : 'Add ') + esc(one.name) : 'Add ' + people(us.length);
      function note(){
        if(!to) return one ? (from ? 'Now in ' + esc(get(from).name) + '.' : 'They join its chat and directory.') : 'They join its chat and directory.';
        var t = get(to), moving = us.filter(function(u){ return u.nb && u.nb !== to; }), stay = us.filter(function(u){ return u.nb === to; });
        if(one) return esc(one.name) + (from ? ' leaves the ' + esc(get(from).name) + ' chat and directory and joins ' + esc(t.name) + '.' : ' joins the ' + esc(t.name) + ' chat and directory.');
        return (stay.length ? names(stay.map(function(u){ return { name:esc(u.name) }; })) + (stay.length === 1 ? ' is' : ' are') + ' already in ' + esc(t.name) + '. ' : '') +
          (moving.length ? names(moving.map(function(u){ return { name:esc(u.name) + ' (' + esc(get(u.nb).name) + ')' }; })) + (moving.length === 1 ? ' leaves the current chat and directory.' : ' leave their current chat and directory.') : stay.length ? '' : 'They join the ' + esc(t.name) + ' chat and directory.');
      }
      function list(){
        var q = plain(find), rows = LIST.filter(function(n){ return n.id !== from && (!q || plain(n.name + ' ' + n.zips.join(' ')).indexOf(q) > -1); }).sort(function(a,b){ return b.families - a.families; });
        $('usList').innerHTML = rows.map(function(n){ return '<button type="button" role="radio" aria-checked="'+(n.id===to)+'" class="nb-opt'+(n.id===to?' on':'')+'" data-to="'+n.id+'"><i></i><span>'+esc(n.name)+'<small>'+esc(n.zips.join(', '))+' · '+fam(n.families)+'</small></span></button>'; }).join('') ||
          '<div class="us-none">No neighborhood matches “'+esc(find)+'”.<button class="action-btn" type="button" id="usNew">Add neighborhood</button></div>';
        $('usList').querySelectorAll('.nb-opt').forEach(function(b){ b.onclick = function(){ var y = $('usList').scrollTop; to = +b.dataset.to; list(); $('usList').scrollTop = y; $('usList').querySelector('.on').focus(); }; });
        if($('usNew')) $('usNew').onclick = function(){ openAdd(function(id){ UserNb.pick(ids, id); }, /\d/.test(find) ? '' : find.trim()); };
        $('usNote').innerHTML = note(); $('usDo').disabled = !to || us.every(function(u){ return u.nb === to; });
      }
      modal('<h3 id="nbModalTitle">'+title+(from ? '' : ' to a neighborhood')+'</h3><p class="sub">'+(one ? esc(one.email) : esc(names(us)))+'</p>'+
        '<div class="searchbox us-find"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg><input id="usFind" aria-label="Search neighborhoods" placeholder="Name or ZIP" autocomplete="off"/></div>'+
        '<div class="nb-pick us-list" id="usList" role="radiogroup" aria-label="Neighborhood"></div><div class="nb-note" id="usNote" aria-live="polite"></div>'+buttons('usDo', from ? 'Move' : one ? 'Add' : 'Add ' + us.length));
      $('usFind').oninput = function(e){ find = e.target.value; list(); };
      $('usDo').onclick = function(){
        place(us, to); closeModal(); if(drawer) openUserDrawer(one.id);
        showToast((one ? one.name + ' is' : people(us.length) + ' are') + ' now in ' + get(to).name + '.');
      };
      list(); $('usFind').focus();
    },
    remove: function(id){
      var u = user(id), n = get(u.nb);
      modal('<h3 id="nbModalTitle">Remove from '+esc(n.name)+'?</h3><p class="sub">'+esc(u.name)+' leaves the '+esc(n.name)+' chat and directory. You can add them again any time.</p>'+buttons('usRemove','Remove','btn-danger'));
      $('usRemove').onclick = function(){ place([u], null); closeModal(); openUserDrawer(id); showToast(u.name + ' is not in a neighborhood now.'); };
    }
  };
  $('tbodyUsers').addEventListener('change', function(e){ var id = +e.target.dataset.us; if(!id) return; picked = picked.filter(function(x){ return x !== id; }); if(e.target.checked) picked.push(id); UserNb.sync(); });
  $('usAll').addEventListener('change', function(e){
    var on = e.target.checked;
    UserNb.visible().filter(canMove).forEach(function(u){ picked = picked.filter(function(x){ return x !== u.id; }); if(on) picked.push(u.id); });
    renderUsers();
  });
  $('usTabs').querySelectorAll('.tab').forEach(function(t){
    t.addEventListener('click', function(){ usTab = t.dataset.ustab; renderUsers(); });
    t.addEventListener('keydown', function(e){ if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); t.click(); } });
  });
  $('usSearch').addEventListener('input', function(e){ usQuery = e.target.value; renderUsers(); });
  $('usAddBtn').addEventListener('click', function(){ UserNb.pick(picked.slice()); });

  /* ── wiring ── */
  VIEW_TITLES.neighborhoods = 'Neighborhoods';
  var go = window.switchView;
  window.switchView = function(name){ go(name); if(name === 'neighborhoods') render(); };
  $('nbBody').addEventListener('click', function(e){ var r = e.target.closest('tr[data-nb]'); if(r) openEdit(+r.dataset.nb); });
  $('nbSearch').addEventListener('input', function(e){ query = e.target.value; render(); });
  $('nbAddBtn').addEventListener('click', function(){ openAdd(); }); $('nbSyncBtn').addEventListener('click', openSync);
  $('nbModal').addEventListener('click', function(e){ if(e.target === this || e.target.closest('[data-nbclose]')) closeModal(); });
  document.addEventListener('keydown', function(e){ if(e.key !== 'Escape') return; if($('nbModal').classList.contains('on')) closeModal(); else closeDrawer(); });
  render(); renderUsers();
  /* #neighborhoods, #neighborhoods/edit, /merge, /add, /sync open that state directly for review */
  var h = location.hash.slice(1).split('/');
  if(h[0] === 'neighborhoods'){
    window.switchView('neighborhoods');
    ({ edit:function(){ openEdit(7); }, live:function(){ openEdit(1); }, merge:function(){ openEdit(7); openMerge(7,1); }, add:function(){ openAdd(); }, sync:openSync }[h[1]] || function(){})();
  }
  /* #users, #users/none, /selected, /bulk, /add, /move, /edit, /remove */
  if(h[0] === 'users'){
    window.switchView('users');
    var three = function(){ usTab = 'none'; picked = [2,4,5]; renderUsers(); };
    ({ none:function(){ usTab = 'none'; renderUsers(); }, selected:three, bulk:function(){ three(); UserNb.pick(picked.slice(), 1); }, add:function(){ openUserDrawer(4); UserNb.pick([4], 1); },
       empty:function(){ openUserDrawer(4); }, edit:function(){ openUserDrawer(1); }, move:function(){ openUserDrawer(1); UserNb.pick([1], 3); }, remove:function(){ openUserDrawer(1); UserNb.remove(1); } }[h[1]] || function(){})();
  }
})();
