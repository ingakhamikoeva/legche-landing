#!/bin/sh
# TEST ONLY: use the exact approved butterfly icons already in the legche app.
# Run from the landing repository root, not from the application root.
set -eu
if [ ! -f package.json ] || [ ! -d public ] || [ ! -f index.html ]; then
  echo 'ОШИБКА: сначала перейдите в корень исходников лендинга TEST.' >&2
  exit 1
fi

APP_DIR=${1:-/home/inga-your-guide-test}
if [ ! -f "$APP_DIR/public/favicon.ico" ] && [ -f /home/inga-your-guide/public/favicon.ico ]; then
  APP_DIR=/home/inga-your-guide
fi

for name in favicon.ico favicon-32.png favicon.png apple-touch-icon.png; do
  if [ ! -s "$APP_DIR/public/$name" ]; then
    echo "ОШИБКА: отсутствует оригинальная иконка приложения: $APP_DIR/public/$name" >&2
    exit 1
  fi
done

for name in favicon.ico favicon-32.png favicon.png apple-touch-icon.png; do
  cp "$APP_DIR/public/$name" "public/$name"
done
printf '%s\n' 'Готово: фавикон лендинга полностью совпадает с исходниками приложения.'
printf '%s\n' "Источник: $APP_DIR/public"
sha256sum public/favicon.ico public/favicon-32.png public/favicon.png public/apple-touch-icon.png
