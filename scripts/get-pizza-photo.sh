#!/bin/sh
# TEST ONLY: use the approved pizza photo from the application source.
set -eu
DEST='public/recipe-pizza.jpg'
if [ -s "$DEST" ]; then
  echo "Фото пиццы уже есть: $DEST"
  exit 0
fi

for ROOT in /home/inga-your-guide-test /home/inga-your-guide; do
  SRC="$ROOT/src/assets/recipe_pizza.jpg"
  if [ -s "$SRC" ]; then
    cp "$SRC" "$DEST"
    echo "Фирменное фото пиццы скопировано из приложения: $SRC"
    exit 0
  fi
done

URL='https://raw.githubusercontent.com/ingakhamikoeva/inga-your-guide/main/src/assets/recipe_pizza.jpg'
TMP="${DEST}.part"
rm -f "$TMP"
if ! curl --fail --location --silent --show-error --retry 2 --connect-timeout 12 --max-time 60 "$URL" --output "$TMP"; then
  echo 'ОШИБКА: не удалось получить фото ни локально, ни с GitHub.' >&2
  rm -f "$TMP"
  exit 1
fi
python3 - "$TMP" <<'CHECK'
import sys
with open(sys.argv[1], 'rb') as f:
    header = f.read(3)
if header != b'\xff\xd8\xff':
    raise SystemExit('ОШИБКА: скачанный файл — не JPEG')
CHECK
mv "$TMP" "$DEST"
echo "Фирменное фото пиццы сохранено: $DEST"
