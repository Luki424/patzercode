# Suche: 9 Zeichen (6 Daten + 3 Pruef) ueber GF(32), das typische Menschenfehler eindeutig reparieren kann
import random, itertools, json, time
EX=[0]*62; LG=[0]*32; x=1
for i in range(31):
    EX[i]=EX[i+31]=x; LG[x]=i; x<<=1
    if x&32: x^=37
M=[[0 if a==0 or b==0 else EX[LG[a]+LG[b]] for b in range(32)] for a in range(32)]
def sc(d,h): return (M[d][h[0]],M[d][h[1]],M[d][h[2]])
def add(a,b): return (a[0]^b[0],a[1]^b[1],a[2]^b[2])
def det(a,b,c): return M[a[0]][M[b[1]][c[2]]^M[b[2]][c[1]]]^M[a[1]][M[b[0]][c[2]]^M[b[2]][c[0]]]^M[a[2]][M[b[0]][c[1]]^M[b[1]][c[0]]]
N=9
def classes(H):
    S={}
    def put(s,t):
        if s==(0,0,0) or s in S: return False
        S[s]=t; return True
    for i in range(N):
        for d in range(1,32):
            if not put(sc(d,H[i]),('sub',i,d)): return None
    for i in range(N-1):
        h=add(H[i],H[i+1])
        for d in range(1,32):
            if not put(sc(d,h),('adj',i,d)): return None
    for i in range(N-2):
        h=add(H[i],H[i+2])
        for d in range(1,32):
            if not put(sc(d,h),('jmp',i,d)): return None
    for i in range(N-1):
        for a in range(3,10):   # dreizehn(13) <-> dreissig(30)
            if not put(add(sc(1^a,H[i]),sc(a,H[i+1])),('zig',i,a)): return None
    return S
def doubles(H,S):
    # Anteil zufaelliger Doppelfehler (Diff-Muster), die faelschlich 'repariert' wuerden (gewichtet mit Plausibilitaet)
    bad=0.0; tot=0
    for i,j in itertools.combinations(range(N),2):
        A=[sc(a,H[i]) for a in range(32)]; B=[sc(b,H[j]) for b in range(32)]
        for a in range(1,32):
            for b in range(1,32):
                tot+=1; t=S.get(add(A[a],B[b]))
                if t is None: continue
                k=t[0]
                if k=='sub': bad+=1; continue
                same=(k=='adj' and i==t[1] and j==i+1) or (k=='jmp' and i==t[1] and j==i+2) or (k=='zig' and i==t[1] and j==i+1)
                if same: continue
                bad+= {'adj':2/32,'jmp':1/32,'zig':2/1024}[k]
    return bad/tot
random.seed(7); best=None; t0=time.time(); n=ok=0
while time.time()-t0<25:
    n+=1
    P=[tuple(random.randrange(1,32) for _ in range(3)) for _ in range(6)]
    H=P+[(1,0,0),(0,1,0),(0,0,1)]
    if any(det(*c)==0 for c in itertools.combinations(H,3)): continue
    S=classes(H)
    if S is None: continue
    ok+=1; r=doubles(H,S)
    if best is None or r<best[0]: best=(r,P); 
print('versuche',n,'gueltig',ok,'beste Fehlreparaturquote bei Doppelfehlern',best)
json.dump(best[1],open('P.json','w'))
