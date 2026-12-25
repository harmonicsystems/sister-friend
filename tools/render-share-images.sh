#!/bin/bash
# Renders the link-preview images and the home-screen icon from their SVG sources
# with headless Chrome, so the type matches the site (Big Caslon, Avenir Next).
# Run it again after changing anything in assets/share/*.svg.
set -euo pipefail
cd "$(dirname "$0")/.."

CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
PROFILE="$(mktemp -d)"   # a throwaway profile, so the everyday Chrome profile is untouched
trap 'rm -rf "$PROFILE"' EXIT

render() {  # source.svg  output.png  width  height
  "$CHROME" --headless=new --user-data-dir="$PROFILE" --hide-scrollbars \
    --force-device-scale-factor=1 --window-size="$3,$4" \
    --screenshot="$PWD/$2" "file://$PWD/$1" >/dev/null 2>&1
  echo "$2  $(sips -g pixelWidth -g pixelHeight "$2" | awk '/pixel/ {printf "%s ", $2}')"
}

render assets/share/home.svg               assets/share/home.png               1200 630
render assets/share/the-sound-of-music.svg assets/share/the-sound-of-music.png 1200 630
render assets/share/the-recipe.svg         assets/share/the-recipe.png         1200 630
render assets/share/icon.svg               assets/apple-touch-icon.png         180 180
