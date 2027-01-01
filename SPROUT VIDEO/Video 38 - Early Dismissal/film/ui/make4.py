"""One extra layer for V4: the field trip row, ticked. Same parts as make3.py. python3 -B film/ui/make4.py"""
from pathlib import Path
O=Path(__file__).resolve().parent;src=(O/'make.py').read_text();i=src.index("C=O/'clip'");j=src.index("P=G['phone']");k=src.index("    snap('screen'")
G=dict(__file__=str(O/'make.py'),__name__='m')
body="""    snap('row-trip-done',f'<div class="card" style="left:0;top:0;background:none">{G["row"]("trip",1)}</div>','.row')
    shutil.rmtree(G['W']);print('done',flush=True);sys.stdout.flush();os._exit(0)
"""
exec(compile(src[:i]+src[j:k]+body,str(O/'make.py'),'exec'),G)
