#!/bin/sh
# Dựng ảnh soát: node ../thu-lunar-2/ve.mjs, mỗi hàng một bộ đồ ở 10 dáng.  sh anh.sh <tiền tố ra>
P=$1
A='"top":"candyBlouse","skirt":"candyTutu","back":"candyCape","socks":"candyStripes","shoes":"candyPlatform","headband":"candyBat","bag":"candyGhost","other":"candyWand"'
B='"top":"candyBlouse","dress":"candyPinafore","socks":"candyStripes","shoes":"candyPlatform","headband":"candyBat"'
for k in A B; do
  eval L=\$$k
  node ../thu-lunar-2/ve.mjs ${P}-$k.png "[{$L},{$L,\"walk\":1},{$L,\"walk\":3},{$L,\"walk\":1,\"run\":true},{$L,\"pose\":\"hip\"},{$L,\"pose\":\"peace\"},{$L,\"pose\":\"wave\"},{$L,\"pose\":\"behind\"},{$L,\"pose\":\"cheek\"},{$L,\"pose\":\"heel\"}]" 3
done
