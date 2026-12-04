#!/usr/bin/env bash
# Render episodes one after another (4 parallel browsers each), then mux each with its mix.
# usage: scripts/render_queue.sh ep2 ep3 ...    (composition id = upper-case ep id, frames from its timeline.json)
set -uo pipefail
for ep in "$@"; do
  id=$(echo "$ep" | tr a-z A-Z)
  total=$(python3 -c "import json;print(json.load(open('episodes/$ep/voice/timeline.json'))['frames'])")
  echo "=== $id ($total frames) $(date +%T)"
  mkdir -p "out/$ep"
  COMP=$id TOTAL=$total scripts/render_parallel.sh "out/$ep" 1 4 > "out/$ep/render.log" 2>&1
  tail -1 "out/$ep/render.log"
  if [ -s "out/$ep/video_silent.mp4" ]; then
    ffmpeg -y -loglevel error -i "out/$ep/video_silent.mp4" -i "episodes/$ep/audio/mix.wav" -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 320k -movflags +faststart -shortest "out/${ep}_1080.mp4"
    ffmpeg -y -loglevel error -i "out/$ep/video_silent.mp4" -i "episodes/$ep/audio/mix_novoice.wav" -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 320k -movflags +faststart -shortest "out/${ep}_1080_novoice.mp4"
    echo "muxed out/${ep}_1080.mp4 $(date +%T)"
  fi
done
echo "QUEUE DONE"
