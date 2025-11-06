#!/bin/bash

for ((i=1; i<=$1; i++)) do
    mkdir -p "day$(printf "%02d" "$2")"/"task$(printf "%02d" "$i")"
done