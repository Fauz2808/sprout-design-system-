"""Extra layers for version 3, same parts as make.py: more school emails, the ticked row, "Done (1)". python3 -B film/ui/make3.py
All senders and subjects are made up."""
from pathlib import Path
O=Path(__file__).resolve().parent;src=(O/'make.py').read_text();i=src.index("C=O/'clip'");j=src.index("P=G['phone']");k=src.index("    snap('screen'")
G=dict(__file__=str(O/'make.py'),__name__='m');NEW=dict(bake=('Lincoln PTA','Tue','Bake sale sign-up','We still need three more volunteers.'),book=('School Library','Tue','One book is overdue','Please send it back this week.'),pic=('School Office','Wed','Picture day is next week','Order forms are in the backpack.'),room=('Ms. Taylor','Fri','This week in Room 12','Math, music and one lost mitten.'),lunch=('Lunch Office','Thu','Lunch balance is low','Please add money by Friday.'),gym=('Coach Reed','Thu','Sneakers on Tuesday','Gym class moves outside.'),choir=('Music Room','Fri','Choir now ends at 3:30 PM','Same room, same songs.'),eyes=('School Nurse','Wed','Eye checks on Monday','Nothing to do. Just so you know.'))
body="""    G['MAIL'].update(NEW)
    for k in NEW:snap('mail-'+k,G['mail'](k,300,300,0,1),'.em','.em{box-shadow:none!important;background:none!important}')
    snap('row-pick-done',f'<div class="card" style="left:0;top:0;background:none">{G["row"]("pick",1)}</div>','.row')
    snap('foot1',G['phone']('',1).replace('<div class="wall"></div>',''),'.ft')
    shutil.rmtree(G['W']);print('done',flush=True);sys.stdout.flush();os._exit(0)
"""
G['NEW']=NEW;exec(compile(src[:i]+src[j:k]+body,str(O/'make.py'),'exec'),G)
