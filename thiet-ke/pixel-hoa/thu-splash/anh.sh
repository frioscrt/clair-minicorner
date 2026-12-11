#!/bin/sh
# Dựng ảnh soát: node ../thu-lunar-2/ve.mjs, mỗi hàng một bộ đồ ở 10 dáng.  sh anh.sh <tiền tố ra> [chỉ đứng: 1]
P=$1
A='"top":"splashSailor","bottom":"splashShorts","skirt":null,"socks":null,"shoes":"splashJelly","hat":"splashHat","glasses":"splashHearts","bag":"splashMelon","other":"splashFloat","bracelet":"splashAnklet"'
B='"dress":"splashSwim","skirt":null,"socks":null,"shoes":"splashJelly","hat":"splashHat","glasses":"splashHearts","bracelet":"splashAnklet"'
for k in A B; do
  eval L=\$$k
  if [ -n "$2" ]; then node ../thu-lunar-2/ve.mjs ${P}-$k.png "[{$L}]" 3; continue; fi
  node ../thu-lunar-2/ve.mjs ${P}-$k.png "[{$L},{$L,\"walk\":1},{$L,\"walk\":3},{$L,\"walk\":1,\"run\":true},{$L,\"pose\":\"hip\"},{$L,\"pose\":\"peace\"},{$L,\"pose\":\"wave\"},{$L,\"pose\":\"behind\"},{$L,\"pose\":\"cheek\"},{$L,\"pose\":\"heel\"}]" 3
done
