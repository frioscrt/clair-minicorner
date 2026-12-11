#!/bin/sh
# Dựng ảnh soát: node ../thu-lunar-2/ve.mjs, mỗi hàng một bộ đồ ở 10 dáng.  sh anh.sh <tiền tố ra> [chỉ đứng: 1]
P=$1
A='"hair":{"id":"vrTwin"},"hat":"vrCatPhones","top":"vrJacket","bottom":null,"dress":null,"skirt":"vrSkirt","socks":"vrWarmers","shoes":"vrSneakers","bag":"vrCatTV","other":"vrGloves","earrings":"vrCrystals","necklace":"vrChoker","back":"vrWings","headband":null,"bracelet":null'
B='"hat":"vrCatPhones","top":"vrJacket","bottom":null,"dress":null,"skirt":"vrSkirt","socks":"vrWarmers","shoes":"vrSneakers","bag":null,"other":"vrGloves","earrings":"vrCrystals","necklace":"vrChoker","back":"vrWings","headband":null,"bracelet":null'
for k in A B; do
  eval L=\$$k
  if [ -n "$2" ]; then node ../thu-lunar-2/ve.mjs ${P}-$k.png "[{$L}]" 3; continue; fi
  node ../thu-lunar-2/ve.mjs ${P}-$k.png "[{$L},{$L,\"walk\":1},{$L,\"walk\":3},{$L,\"walk\":1,\"run\":true},{$L,\"pose\":\"hip\"},{$L,\"pose\":\"peace\"},{$L,\"pose\":\"wave\"},{$L,\"pose\":\"behind\"},{$L,\"pose\":\"cheek\"},{$L,\"pose\":\"heel\"}]" 3
done
