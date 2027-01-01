"""Length, pitch, speed and heard words of the version 3 takes."""
import sys,re,json,subprocess as sp,numpy as np,soundfile as sf
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
H=Path(__file__).resolve().parent;MODEL=str(Path.home()/'Data Trainning/astra-film/.models/ggml-base.en.bin')
WANT={1:"i read every school email eventually",2:"early dismissal today",3:"now sprout turns them into one list",4:"what to sign what to wear pickup at noon",5:"i was on time it felt weird"}
def f0(x,r):
    o=[];n=int(.04*r)
    for i in range(0,len(x)-n,int(.02*r)):
        w=x[i:i+n]*np.hanning(n)
        if (w**2).mean()<2e-5:continue
        a=np.correlate(w,w,'full')[n-1:];lo,hi=int(r/300),int(r/70);k=lo+int(a[lo:hi].argmax())
        if a[k]>.45*a[0]:o.append(r/k)
    return np.array(o or [0])
def one(f):
    x,r=sf.read(f);e=np.sqrt(np.convolve(x**2,np.ones(480)/480,'same'));v=np.where(e>.08*np.percentile(e,97))[0];d=(v[-1]-v[0])/r;w=f'/tmp/v3{f.stem}'
    sp.run(['ffmpeg','-nostdin','-v','error','-y','-i',str(f),'-ar','16000','-ac','1',w+'.wav'],check=True)
    s=sp.run(['whisper-cli','-ng','-np','-nt','-t','2','-m',MODEL,'-f',w+'.wav'],capture_output=True,text=True).stdout.strip()
    got=re.sub(r'[^a-z ]','',s.lower().replace('pick up','pickup')).split();q=f0(x,r);i=int(f.stem[-1])
    return i,f"{f.stem:9} {d:5.2f}s pitch {np.median(q):4.0f} range {np.percentile(q,90)-np.percentile(q,10):4.0f} {'ok ' if got==WANT[i].split() else 'BAD'} {s[:90]}"
if __name__=='__main__':
    for i,l in sorted(ThreadPoolExecutor(2).map(one,sorted((H/'takes').glob(sys.argv[1])))):print(l)
