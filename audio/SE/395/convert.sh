find . -type f -iname '*.wav' -print0 |
while IFS= read -r -d '' f; do
  out="${f%.*}.mp3"
  ffmpeg -nostdin -hide_banner -loglevel error -y -i "$f" -codec:a libmp3lame -q:a 2 "$out" \
    && rm -- "$f" \
    && echo "✓ $out" \
    || echo "✗ FAILED: $f"
done
