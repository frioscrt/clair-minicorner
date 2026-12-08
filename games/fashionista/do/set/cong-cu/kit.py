# Dựng khung (silhouette) theo người Lina để rồi chấm tay chi tiết. In ra hàng chữ để dán vào file set.
BODY = {**{y:33 for y in range(55,59)}, 59:29,60:27,61:28,62:28,63:29,64:29,65:29,
        **{y:30 for y in range(66,71)}, **{y:31 for y in range(71,79)}, 79:30,80:30,81:30,82:28,83:27,
        **{y:26 for y in range(84,100)}}
ARM = {59:(27,28),60:(25,26),61:(25,27),62:(24,27),63:(24,28),64:(24,28),65:(24,28),66:(23,29),67:(23,29),68:(23,29),
       69:(22,28),70:(22,28),71:(22,28),72:(22,27),73:(21,27),74:(21,27),75:(21,27),76:(21,26),77:(21,26),78:(20,26),
       79:(20,25),80:(20,25),81:(20,25),82:(20,25),**{y:(19,24) for y in range(83,89)},**{y:(19,23) for y in range(89,94)}}
def half(x0, y0, y1, left, fill, edge="O", lite=None, x1=35):
    """left(y)->x mép trái (chứa viền); fill(x,y)->ký tự; lite: ký tự cột sáng cạnh viền"""
    rows=[]
    for y in range(y0, y1+1):
        L=left(y); r=[' ']*(x1-x0+1)
        if L is None: rows.append(''); continue
        for x in range(max(L,x0), x1+1):
            c = edge if x==L else (lite if (lite and x==L+1) else fill(x,y))
            if c: r[x-x0]=c
        rows.append(''.join(r).rstrip())
    return rows
def sleeve(x0, y0, y1, grow, fill, edge="O", lite=None, inner="s"):
    """grow(y)->(thêm trái, thêm phải) quanh tay"""
    rows=[]
    for y in range(y0, y1+1):
        a,b = ARM.get(y,(27,28)); gl,gr = grow(y); L,R = a-gl, b+gr
        r=[' ']*(40)
        for x in range(L, R+1):
            c = edge if x in (L,R) else (lite if lite and x==L+1 else (inner if x==R-1 else fill(x,y)))
            r[x-x0]=c
        rows.append(''.join(r).rstrip())
    return rows
def js(rows, ind=8): return '\n'.join(' '*ind+'"%s",'%r for r in rows)
