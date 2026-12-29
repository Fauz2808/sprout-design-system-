/* Neighborhoods: the list parents pick from in onboarding, profile and Discovery.
   Added 29 Dec 2026 from the call with Mohit (list lives in Sprout, synced or added by hand).
   Example data only. Rules this screen shows:
   - A parent can add a missing neighborhood in the app. Its group opens right away and lands in "To check".
   - A sync only offers new names. It never renames or removes one.
   - A neighborhood with families in it cannot be removed, only merged. */
(function(){
  var $ = function(id){ return document.getElementById(id); };
  var esc = function(s){ return String(s).replace(/[&<>"']/g, function(c){ return '&#'+c.charCodeAt(0)+';'; }); };
  var ART = '<img src="assets/illustrations/neighborhood.webp" alt=""/>';
  var WARN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 9v4M12 17h.01M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/></svg>';
  var CHECK = '<svg viewBox="0 0 24 24"><path d="M5 12l5 5L20 7"/></svg>';

  var LIST = [
    { id:1, name:'Circle C Ranch', city:'Austin, TX', zips:['78739'], families:214, by:'Sync', on:'Dec 18, 2026', point:'30.1866, -97.8848' },
    { id:2, name:'Avana', city:'Austin, TX', zips:['78739'], families:52, by:'Sync', on:'Dec 18, 2026', point:'' },
    { id:3, name:'Meridian', city:'Austin, TX', zips:['78739'], families:38, by:'Sync', on:'Dec 18, 2026', point:'' },
    { id:4, name:'Legend Oaks', city:'Austin, TX', zips:['78749'], families:27, by:'Sync', on:'Dec 18, 2026', point:'' },
    { id:5, name:'Shady Hollow', city:'Austin, TX', zips:['78739','78748'], families:9, by:'Admin', on:'Dec 21, 2026', point:'' },
    { id:6, name:'Shady Hollow West', city:'Austin, TX', zips:['78748'], families:0, by:'Admin', on:'Dec 21, 2026', point:'' },
    { id:7, name:'Circle C', city:'Austin, TX', zips:['78739'], families:3, by:'Parent', on:'Dec 27, 2026', point:'', check:true },
    { id:8, name:'Greyrock Ridge', city:'Austin, TX', zips:['78739'], families:1, by:'Parent', on:'Dec 28, 2026', point:'', check:true }
  ];
  /* What a sync brings back. The source is still open (see HANDOFF note in the meeting file). */
  var SOURCE = [
    ['Circle C Ranch','78739'],['Avaña','78739'],['Meridian','78739'],['Legend Oaks','78749'],['Shady Hollow','78748'],
    ['Belterra','78737'],['Maple Run','78749'],['Sendera','78749'],['Travis Country','78735']
  ];
  var nextId = 9, tab = 'all', query = '', lastSync = 'Dec 18, 2026';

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
  function pill(n){ return n.check ? '<span class="badge badge-pending">To check</span>' : '<span class="badge badge-active">Live</span>'; }

  /* ── list ── */
  function render(){
    var q = plain(query), toCheck = LIST.filter(function(n){ return n.check; });
    var rows = LIST.filter(function(n){ return (tab === 'all' || n.check) && (!q || plain(n.name + ' ' + n.city + ' ' + n.zips.join(' ')).indexOf(q) > -1); })
      .sort(function(a,b){ return (b.check?1:0) - (a.check?1:0) || b.families - a.families; });
    $('nbBody').innerHTML = rows.map(function(n){
      var like = n.check && lookalike(n.name, n.zips, n.id);
      return '<tr data-nb="'+n.id+'"><td><div class="ev-cell"><div class="ev-thumb nb-thumb">'+ART+'</div><div class="event-name-cell">'+esc(n.name)+'<div class="sub">'+esc(n.city)+'</div>'+
        (like ? '<div class="flagreason">Looks like '+esc(like.name)+'</div>' : '')+'</div></div></td>'+
        '<td class="td-muted">'+esc(n.zips.join(', '))+'</td><td class="td-muted">'+n.families+'</td><td class="td-muted">'+n.by+'</td><td>'+pill(n)+'</td>'+
        '<td><button class="action-btn" type="button" aria-label="Edit '+esc(n.name)+'">Edit</button></td></tr>';
    }).join('') || '<tr class="nb-none"><td colspan="6">'+(q ? 'No neighborhood matches “'+esc(query)+'”.' : 'Nothing to check. New neighborhoods from parents show up here.')+'</td></tr>';
    document.querySelectorAll('.nbtab').forEach(function(t){ t.classList.toggle('active', t.dataset.nbtab === tab); });
    $('nbAllN').textContent = LIST.length; $('nbCheckN').textContent = toCheck.length;
    $('nbSync').textContent = 'Last sync ' + lastSync;
    var b = $('sbNbCount'); b.textContent = toCheck.length; b.style.display = toCheck.length ? '' : 'none';
    var a = $('attnNb'); a.style.display = toCheck.length ? '' : 'none';
    a.querySelector('.attn-tx').innerHTML = (toCheck.length === 1 ? '1 neighborhood' : toCheck.length + ' neighborhoods') + ' to check<span>Added by parents</span>';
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
    var n = get(id), like = n.check && lookalike(n.name, n.zips, n.id);
    var hero = $('drawerHero'); hero.style.background = 'linear-gradient(135deg,#dcecdf,#f8f5ee)';
    hero.innerHTML = '<button class="x nb-x" type="button" aria-label="Close" onclick="closeDrawer()"><svg viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8"/></svg></button><div class="nb-hero">'+ART+'</div>';
    $('drawerBody').innerHTML = '<div class="drawer-status">'+pill(n)+'</div><div class="drawer-title">'+esc(n.name)+'</div><div class="drawer-club">'+fam(n.families)+' · Added by '+({Sync:'sync',Admin:'an admin',Parent:'a parent'})[n.by]+' on '+n.on+'</div>'+
      (n.check ? '<div class="flagcallout">'+WARN+'<div class="tx">'+(like ? '<b>Looks like '+esc(like.name)+'.</b> Same ZIP, '+fam(like.families)+'. If it’s the same place, merge them.' : '<b>New from a parent.</b> The group is already open. Check the name and ZIP.')+'</div></div>' : '')+
      fields(n)+(n.families ? '<div class="nb-help">'+fam(n.families)+' will see the new name in chat, the directory and on profiles.</div>' : '');
    $('drawerFoot').innerHTML = '<button class="btn '+(like?'btn-secondary':'btn-primary')+' btn-full" type="button" id="nbSave">'+(n.check ? 'Save and mark as checked' : 'Save changes')+'</button>'+
      '<button class="btn '+(like?'btn-primary':'btn-secondary')+' btn-full" type="button" id="nbMerge">'+(like ? 'Merge into '+esc(like.name) : 'Merge into another neighborhood')+'</button>'+
      (n.families ? '' : '<button class="btn btn-danger btn-full" type="button" id="nbRemove">Remove</button>');
    if(like) $('drawerFoot').prepend($('nbMerge'));
    $('nbSave').onclick = function(){ var v = read(id); if(!v) return; Object.assign(n, v); delete n.check; closeDrawer(); render(); showToast(n.name + ' is saved.'); };
    $('nbMerge').onclick = function(){ openMerge(id, like && like.id); };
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
      $('nbDoMerge').onclick = function(){ t.families += n.families; LIST = LIST.filter(function(x){ return x.id !== id; }); closeModal(); closeDrawer(); render(); showToast(n.name + ' is now part of ' + t.name + '.'); };
    }
    draw();
  }
  function openRemove(id){
    var n = get(id);
    modal('<h3 id="nbModalTitle">Remove '+esc(n.name)+'?</h3><p class="sub">No families are in it. Parents won’t see it in the list anymore.</p>'+buttons('nbDoRemove','Remove','btn-danger'));
    $('nbDoRemove').onclick = function(){ LIST = LIST.filter(function(x){ return x.id !== id; }); closeModal(); closeDrawer(); render(); showToast(n.name + ' is removed.'); };
  }
  function openAdd(){
    modal('<h3 id="nbModalTitle">Add neighborhood</h3><p class="sub">Parents in these ZIP codes can pick it right away.</p>'+fields({name:'',city:'Austin, TX',zips:[],point:''})+buttons('nbDoAdd','Add neighborhood'));
    $('nbDoAdd').onclick = function(){ var v = read(0); if(!v) return; v.id = nextId++; v.families = 0; v.by = 'Admin'; v.on = 'Dec 29, 2026'; LIST.push(v); tab = 'all'; closeModal(); render(); showToast(v.name + ' is added.'); };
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
        lastSync = 'Dec 29, 2026'; tab = 'all'; closeModal(); render(); showToast(c === 1 ? '1 neighborhood added.' : c + ' neighborhoods added.');
      };
    }
    draw();
  }

  /* ── wiring ── */
  VIEW_TITLES.neighborhoods = 'Neighborhoods';
  var go = window.switchView;
  window.switchView = function(name){ go(name); if(name === 'neighborhoods') render(); };
  window.openNeighborhoodsToCheck = function(){ tab = 'check'; window.switchView('neighborhoods'); };
  $('nbBody').addEventListener('click', function(e){ var r = e.target.closest('tr[data-nb]'); if(r) openEdit(+r.dataset.nb); });
  document.querySelectorAll('.nbtab').forEach(function(t){ t.addEventListener('click', function(){ tab = t.dataset.nbtab; render(); }); });
  $('nbSearch').addEventListener('input', function(e){ query = e.target.value; render(); });
  $('nbAddBtn').addEventListener('click', openAdd); $('nbSyncBtn').addEventListener('click', openSync);
  $('nbModal').addEventListener('click', function(e){ if(e.target === this || e.target.closest('[data-nbclose]')) closeModal(); });
  document.addEventListener('keydown', function(e){ if(e.key !== 'Escape') return; if($('nbModal').classList.contains('on')) closeModal(); else closeDrawer(); });
  render();
  /* #neighborhoods, #neighborhoods/check, /edit, /merge, /add, /sync open that state directly for review */
  var h = location.hash.slice(1).split('/');
  if(h[0] === 'neighborhoods'){
    window.switchView('neighborhoods');
    ({ check:function(){ tab='check'; render(); }, edit:function(){ openEdit(7); }, live:function(){ openEdit(1); }, merge:function(){ openEdit(7); openMerge(7,1); }, add:openAdd, sync:openSync }[h[1]] || function(){})();
  }
})();
