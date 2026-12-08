import json
p='/tmp/td/o/lol.json'; d=json.load(open(p)); K=d['key']; rev={v:k for k,v in K.items()}
SYM={'G':'plum0','H':'plum1','I':'plum2','J':'plum3','K':'plum4','L':'plum5','A':'cream0','B':'cream1','C':'cream2','D':'cream3','E':'cream4','F':'cream5','m':'red0','N':'red2','O':'red3','P':'red4','R':'gold3'}
pool=iter([c for c in 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ' if c not in K])
def ch(s):
    if s==' ': return ' '
    n=SYM[s]
    if n not in rev: c=next(pool); K[c]=n; rev[n]=c
    return rev[n]
R=[list(r.ljust(60)) for r in d['rows']]
full=["            GHAAAAAAA","          GGIKAEFFFFE","        GGKLLLIAEmmDm","        GHKLLKIAmPOmO","        GHLLLLIAmOOON","        GHLLLLICEmmmO","        GLLLLLLIAEmOm"]
for y,s in enumerate(full):
    OFF=5
    for x in range(21): R[y][x+OFF]=ch(s[x]) if x<len(s) else ' '
part={7:"AmND",8:"AEDR",9:"AEED",10:"AEDR",11:"ADDD"}
for y,s in part.items():
    for i,c in enumerate(s): R[y][22+i]=ch(c)
d['rows']=[''.join(r).rstrip() for r in R]; d['key']=K; json.dump(d,open(p,'w'))
