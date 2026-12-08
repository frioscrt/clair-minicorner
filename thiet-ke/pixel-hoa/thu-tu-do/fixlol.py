import json
p='/tmp/td/o/lol.json'; d=json.load(open(p)); K=d['key']
K.update({'m':'red0','N':'red2','O':'red3','P':'red4','R':'gold3','Q':'gold1'})
R=[list(r.ljust(42)) for r in d['rows']]
full={0:"            GHAAAAAAA",1:"          GGIKAEFFFFE",2:"          GILLAEFFFFE",
3:"        GGKLLLIAEmmDm",4:"        GHKLLKIAmPOmO",5:"        GHLLLLIAmOOON",6:"        GHLLLLICEmmmO",
7:"        GLLLLLLIAEmOm",8:"        GLLLLLIIAmNDD",9:"        GLLLLLHIIAEEE"}
for y,s in full.items():
    for x in range(21): R[y][x]=s[x] if x<len(s) else ' '
part={10:"AEED",11:"AEDR",12:"AEED",13:"AEDD",14:"AEDR",15:"AEED",16:"ADDD",17:"AEDD",18:"ADDC"}
for y,s in part.items():
    for i,ch in enumerate(s): R[y][17+i]=ch
d['rows']=[''.join(r).rstrip() for r in R]; d['key']=K; json.dump(d,open(p,'w'))
