import json,re,sys,numpy as np,onnxruntime as o
from scipy.signal import resample_poly
import os
M=os.environ.get('GOP_MODELS','m')
V=json.load(open(M+'/w2v/vocab.json'));I={v:k for k,v in V.items()}
class G:
    def __init__(s,f=M+'/w2v/q.onnx',th=1):
        a=o.SessionOptions();a.intra_op_num_threads=th;s.S=o.InferenceSession(f,a);s.n=s.S.get_inputs()[0].name
    def lp(s,a):
        a=np.asarray(a,'float32');a=(a-a.mean())/np.sqrt(a.var()+1e-7);x=s.S.run(None,{s.n:a[None]})[0][0];x=x-x.max(-1,keepdims=True);return x-np.log(np.exp(x).sum(-1,keepdims=True))
def free(P):
    r='';p=-1
    for k in P.argmax(-1):
        if k!=p and k!=32:r+=I[k]
        p=k
    return r.replace('|',' ').strip()
def words(P,text):
    """per word: (word, d, worst letter prob). d = how much better the free reading is than the wanted letters"""
    ws=re.sub(r'[^a-zäöüß ]','',text.lower()).split();t=[];own=[]
    for i,w in enumerate(ws):
        if i:t.append(0);own.append(-1)
        for c in w:t.append(V[c]);own.append(i)
    L=[32];O=[-1]
    for c,w in zip(t,own):L+=[c,32];O+=[w,-1]
    T,N=len(P),len(L);D=np.full((T,N),-1e9);B=np.zeros((T,N),int);D[0,0]=P[0,32];D[0,1]=P[0,L[1]]
    for f in range(1,T):
        for n in range(N):
            c=[D[f-1,n],D[f-1,n-1] if n else -1e9,D[f-1,n-2] if n>1 and L[n]!=32 and L[n]!=L[n-2] else -1e9];k=int(np.argmax(c));B[f,n]=k;D[f,n]=c[k]+P[f,L[n]]
    n=N-1 if D[-1,N-1]>D[-1,N-2] else N-2;pa=[0]*T
    for f in range(T-1,-1,-1):pa[f]=n;n-=B[f,n]
    M=P.max(-1);out=[]
    for i,w in enumerate(ws):
        st=[k for k in range(N) if O[k]==i];fr=[f for f in range(T) if pa[f] in st];a,b=max(0,fr[0]-2),min(T,fr[-1]+3)
        d=sum(M[f]-P[f,L[pa[f]]] for f in range(a,b));lo=min(max(P[f,L[k]] for f in range(T) if pa[f]==k) for k in st if any(pa[f]==k for f in range(T)));out.append((w,d,lo))
    return out
