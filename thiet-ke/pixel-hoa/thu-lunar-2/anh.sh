#!/bin/sh
# Dựng ảnh soát: mỗi hàng một bộ đồ ở 10 dáng.  sh anh.sh <tiền tố ra>
P=$1
A='"top":"lunarJacket","skirt":"lunarSkirt","socks":"lunarSocks","shoes":"lunarFlats","bag":"lunarPouch","earrings":"lunarCoins","clip":"lunarPin","other":"lunarFan"'
B='"dress":"lunarQipao","socks":"lunarSocks","shoes":"lunarFlats","bag":"lunarPouch","earrings":"lunarCoins","clip":"lunarPin","other":"lunarFan"'
for k in A B; do
  eval L=\$$k
  node ve.mjs ${P}-$k.png "[{$L},{$L,\"walk\":1},{$L,\"walk\":3},{$L,\"walk\":1,\"run\":true},{$L,\"pose\":\"hip\"},{$L,\"pose\":\"peace\"},{$L,\"pose\":\"wave\"},{$L,\"pose\":\"behind\"},{$L,\"pose\":\"cheek\"},{$L,\"pose\":\"heel\"}]" 3
done
