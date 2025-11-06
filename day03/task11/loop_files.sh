#!/bin/bash

for f in *.md; do
    echo "This is a new line." >> "$f"
done