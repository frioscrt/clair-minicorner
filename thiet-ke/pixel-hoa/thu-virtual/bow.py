L=["NN     ","NWNN   ","NwWWNN ","NwRRSWN","NRSSqoN","NSqqoNN","NNqoN  "," NNN   "]
R=[r[::-1] for r in L]
C=["P   P","PP PP","PQQQP","POQOP","PQqQP"," PPP "]
H=20; g=[[' ']*19 for _ in range(H)]
def put(rows,x0,y0):
    for y,r in enumerate(rows):
        for x,c in enumerate(r):
            if c!=' ': g[y0+y][x0+x]=c
put(L,0,0); put(R,12,0); put(C,7,1)
# hai dải ruy băng rủ xuống
for i in range(12):
    y=7+i
    xl=7-i//3; xr=11+i//3
    for x,cc in ((xl-1,'T'),(xl,'s' if i%4 else 'q'),(xl+1,'T')):
        if g[y][x]==' ': g[y][x]=cc
    for x,cc in ((xr-1,'T'),(xr,'R' if i%4 else 'o'),(xr+1,'T')):
        if 0<=x<19 and g[y][x]==' ': g[y][x]=cc
g[19][xl]='T'; g[19][xr]='T'
print('\n'.join('    "%s",'%''.join(r).rstrip() for r in g))
