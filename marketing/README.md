# Video promocional

- `delvis-promo-vertical.mp4`: 1080×1920 (9:16), 28 s, 30 fps, sin audio. Sirve para Reels, TikTok, historias de Instagram/Facebook y estados de WhatsApp.
- `delvis-promo-portada.jpg`: portada (último cuadro).

## Volver a generarlo (por ejemplo, con el número real)

Edita el teléfono y el correo en `fuente/promo.html` (busca `+51 999 999 999`) y ejecuta:

```bash
node marketing/fuente/render.cjs "$PWD/marketing/fuente/promo.html" /tmp/frames 30 28
ffmpeg -y -framerate 30 -i /tmp/frames/%04d.jpg -c:v libx264 -crf 19 -pix_fmt yuv420p -movflags +faststart marketing/delvis-promo-vertical.mp4
```

Requiere Playwright con Chromium y ffmpeg. Las fotos son las mismas de la web (créditos en `web/src/data.js`, `PHOTO_CREDITS`).
