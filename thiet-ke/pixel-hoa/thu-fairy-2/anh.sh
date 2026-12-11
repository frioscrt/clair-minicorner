#!/bin/sh
# Dựng ảnh soát: node ../thu-lunar-2/ve.mjs, mỗi hàng một bộ đồ ở 10 dáng.  sh anh.sh <tiền tố ra> [chỉ đứng: 1]
P=$1
A='"hat":"fairyCrown","top":"fairyBlouse","bottom":null,"skirt":"fairyPetal","socks":"fairyBerry","shoes":"fairyFlats","bag":"fairyCan","bracelet":"fairyLadybug","back":"fairyWings"'
B='"hat":"fairyCrown","dress":"fairyTulip","top":null,"bottom":null,"skirt":null,"socks":"fairyBerry","shoes":"fairyFlats","bag":"fairyCan","bracelet":"fairyLadybug","back":"fairyWings"'
for k in A B; do
  eval L=\$$k
  if [ -n "$2" ]; then node ../thu-lunar-2/ve.mjs ${P}-$k.png "[{$L}]" 3; continue; fi
  node ../thu-lunar-2/ve.mjs ${P}-$k.png "[{$L},{$L,\"walk\":1},{$L,\"walk\":3},{$L,\"walk\":1,\"run\":true},{$L,\"pose\":\"hip\"},{$L,\"pose\":\"peace\"},{$L,\"pose\":\"wave\"},{$L,\"pose\":\"behind\"},{$L,\"pose\":\"cheek\"},{$L,\"pose\":\"heel\"}]" 3
done
