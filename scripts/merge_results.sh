#!/usr/bin/env bash
# Usage: ./merge_results.sh p1.csv p2.csv ... > all_annotations.csv
set -e
if [ $# -lt 1 ]; then
  echo "usage: $0 csv1 [csv2 ...]" >&2
  exit 1
fi
first=1
for f in "$@"; do
  if [ $first -eq 1 ]; then
    cat "$f"
    first=0
  else
    tail -n +2 "$f"
  fi
done
