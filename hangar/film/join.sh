#!/bin/sh
# Stacks picture, drawing and mask into one film and blends its end into its start: ./join.sh tejas wide
set -e; cd "$(dirname "$0")"; n=$1-$2; d=frames/$n; out=../../home/dist/film; q=${3:-37}; mkdir -p $out
one(){ echo "[$1:v]split[a$1][b$1];[a$1]trim=start_frame=10:end_frame=82,setpts=PTS-STARTPTS[m$1];[b$1]trim=start_frame=0:end_frame=10,setpts=PTS-STARTPTS[h$1];[m$1][h$1]xfade=transition=fade:duration=0.41666:offset=2.58333[v$1]"; }
f="$(one 0);$(one 1);$(one 2);[v0][v1][v2]vstack=3,format=yuv420p[v]"; i="-framerate 24 -i $d/a%04d.jpg -framerate 24 -i $d/b%04d.jpg -framerate 24 -i $d/c%04d.jpg"
ffmpeg -v error -y $i -filter_complex "$f" -map "[v]" -c:v libvpx-vp9 -crf $((q+8)) -b:v 0 -g 72 -row-mt 1 -tile-columns 2 -cpu-used 4 $out/$n.webm
ffmpeg -v error -y $i -filter_complex "$f" -map "[v]" -c:v libx264 -crf $((q-11)) -preset medium -movflags +faststart $out/$n.mp4
ffmpeg -v error -y -i $d/a0010.jpg -i $d/b0010.jpg -i $d/c0010.jpg -filter_complex vstack=3 -q:v 78 $out/$n.webp
