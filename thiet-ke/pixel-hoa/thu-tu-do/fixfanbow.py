import json
p='/tmp/td/o/fan.json'; d=json.load(open(p)); K=d['key']; rev={v:k for k,v in K.items()}
SYM={'T':'ink0','X':'ink1','0':'ink2','1':'ink3','2':'ink4','s':'gold0','v':'gold3','P':'blue4'}
pool=iter([c for c in 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ' if c not in K])
def ch(s):
    n=SYM[s]
    if n not in rev: c=next(pool); K[c]=n; rev[n]=c
    return rev[n]
BOW={7:"TTTT",8:"T12XTT",9:"T221XXTTsv",10:"T2211XXTvP",11:"T1111XXTsv",12:"TX11XTTT",13:"TTTT XT",14:"     X1T",15:"    TX1T",16:"    T11T",17:"   TX1T",18:"   T11T",19:"   TTT"}
R=[list(r.ljust(48)) for r in d['rows']]
for y,s in BOW.items():
    for i,c in enumerate(s):
        if c!=' ': R[y][14+i]=ch(c)
d['rows']=[''.join(r).rstrip() for r in R]; d['key']=K; json.dump(d,open(p,'w'))
