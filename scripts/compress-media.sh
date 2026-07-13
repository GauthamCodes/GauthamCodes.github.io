#!/usr/bin/env bash
# compress-media.sh — manifest-driven media pipeline (PORTFOLIO_SPEC §8 Phase 3).
#
#   READS  from media/  (and, for repo-sourced assets, public/)  — never writes,
#          moves, renames, or deletes a source. The archive is sacred.
#   WRITES to public/media/<project>/ only.
#
# Idempotent: an output that exists and is newer than its source is skipped,
# so re-running after new drops only processes the new manifest lines.
#
# Budgets (R15): VP9 webm, muted (-an), ≤3MB, 1280w cap (720h cap for vertical
# clips), poster per video. Enforcement lives in scripts/assert-media.mjs,
# which `npm run build` runs first.

set -euo pipefail
cd "$(dirname "$0")/.."

MANIFEST="scripts/media-manifest.txt"

# Tool resolution: PATH first, then known winget/Program Files locations.
FFMPEG="$(command -v ffmpeg || true)"
[ -z "$FFMPEG" ] && FFMPEG="/c/Users/gauth/AppData/Local/Microsoft/WinGet/Packages/Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe/ffmpeg-8.1.2-full_build/bin/ffmpeg.exe"
MAGICK="$(command -v magick || true)"
[ -z "$MAGICK" ] && MAGICK="/c/Program Files/ImageMagick-7.1.2-Q16-HDRI/magick.exe"

"$FFMPEG" -version >/dev/null || { echo "FATAL: ffmpeg not found"; exit 1; }
"$MAGICK" -version >/dev/null || { echo "FATAL: imagemagick not found"; exit 1; }

fresh() { # fresh <src> <out> → 0 if out exists and is newer than src
  [ -f "$2" ] && [ "$2" -nt "$1" ]
}

processed=0 skipped=0

while IFS='|' read -r kind src out a b; do
  case "$kind" in ''|'#'*) continue ;; esac
  [ -f "$src" ] || { echo "FATAL: missing source: $src"; exit 1; }

  if fresh "$src" "$out"; then
    echo "skip (fresh)  $out"
    skipped=$((skipped + 1))
    continue
  fi
  mkdir -p "$(dirname "$out")"

  case "$kind" in
    video)
      # a=ss b=t (empty = whole clip). Vertical clips cap height at 720,
      # landscape caps width at 1280; never upscale.
      ss_args=(); [ -n "$a" ] && ss_args+=(-ss "$a")
      t_args=();  [ -n "$b" ] && t_args+=(-t "$b")
      "$FFMPEG" -y -loglevel error "${ss_args[@]}" -i "$src" "${t_args[@]}" \
        -c:v libvpx-vp9 -crf 34 -b:v 0 -an \
        -vf "scale='if(gt(ih,iw),-2,min(1280,iw))':'if(gt(ih,iw),min(720,ih),-2)':flags=lanczos" \
        -row-mt 1 -deadline good -cpu-used 2 \
        "$out"
      ;;
    image)
      # a=max width b=quality|png. Screenshots keep PNG for text legibility;
      # photos become q80-88 JPEG. Archive CSS treatment is NOT baked in.
      if [ "$b" = "png" ]; then
        "$MAGICK" "$src" -auto-orient -strip -resize "${a}x${a}>" "$out"
      else
        "$MAGICK" "$src" -auto-orient -strip -resize "${a}x${a}>" -quality "$b" "$out"
      fi
      ;;
    poster)
      # a=max width — poster/thumb from a still image
      "$MAGICK" "$src" -auto-orient -strip -resize "${a}x${a}>" -quality 80 "$out"
      ;;
    postercrop)
      # a=WxH — fill-and-center-crop a still to a video's aspect so the
      # poster isn't stretched inside the <video> box
      "$MAGICK" "$src" -auto-orient -strip -resize "${a}^" -gravity center -extent "$a" -quality 80 "$out"
      ;;
    frameposter)
      # a=ss — poster from a video frame
      "$FFMPEG" -y -loglevel error -ss "${a:-0}" -i "$src" -frames:v 1 \
        -vf "scale='min(1280,iw)':-2" -q:v 3 "$out"
      ;;
    framecrop)
      # a=ss  b=W:H:x:y — poster from a video frame, tightly cropped
      # (used for the hero: robot-focused, bystander/room framing removed)
      "$FFMPEG" -y -loglevel error -ss "${a:-0}" -i "$src" -frames:v 1 \
        -vf "crop=${b}" -q:v 3 "$out"
      ;;
    *)
      echo "FATAL: unknown manifest kind: $kind"; exit 1 ;;
  esac
  echo "made          $out"
  processed=$((processed + 1))
done < "$MANIFEST"

echo "---"
echo "processed: $processed  skipped: $skipped"
echo "sources in media/ untouched — this script never writes there."
