#!/bin/sh
# ảnh cũ | mới (đứng) để so: sh so.sh <ra.png>   (bản cũ lấy từ git origin/main)
F=../../../games/fashionista/do/set/mermaid-lagoon.js
cp $F /tmp/new-mermaid.js && git show origin/main:games/fashionista/do/set/mermaid-lagoon.js > $F && sh anh.sh /tmp/old 1; cp /tmp/new-mermaid.js $F && sh anh.sh /tmp/new 1
python3 -c "
from PIL import Image
ims=[Image.open(f) for f in ['/tmp/old-A.png','/tmp/new-A.png','/tmp/old-B.png','/tmp/new-B.png']]
W=Image.new('RGB',(sum(i.width for i in ims)+30,ims[0].height),'white');x=0
for i in ims: W.paste(i,(x,0)); x+=i.width+10
W.save('$1')"
