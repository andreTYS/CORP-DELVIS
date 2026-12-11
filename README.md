# CORP-DELVIS

Sitio web corporativo de **Corporación Delvis** — transporte de personal (corporativo, minero e industrial).

Hecho con **React + Vite** y animaciones con **Framer Motion**.

## Ejecutar

```bash
cd web
npm install
npm run dev      # desarrollo en http://localhost:5173
npm run build    # genera la carpeta web/dist para subir al hosting
```

## Editar contenido

Todos los textos, cifras, teléfono, WhatsApp, correo, flota, servicios y ciudades están en
`web/src/data.js`. Los colores de marca están al inicio de `web/src/index.css` (`--navy`, `--orange`, `--yellow`).

## Secciones

Preloader animado · Hero con bus animado y palabras rotativas · Cotizador (envía a WhatsApp) ·
Contadores · Servicios (tarjetas 3D) · Flota con pestañas · Seguridad con mapa GPS animado ·
Sectores (marquesina) · Proceso · Cobertura · CTA · Formulario de contacto · Botón flotante de WhatsApp.

## Fotos

Coloca fotos reales (JPG, horizontales, ~1600 px de ancho) en `web/public/img/` con estos nombres.
Ya incluye fotos de stock libres de Wikimedia Commons (créditos en `web/src/data.js` → `PHOTO_CREDITS`, visibles en el pie de página).
Para usar fotos propias, reemplaza los archivos manteniendo el nombre; si falta alguno se muestra una escena ilustrada.

| Archivo | Dónde aparece |
|---|---|
| `hero-1.jpg`, `hero-2.jpg`, `hero-3.jpg` | Slider principal (corporativo, minería, turnos) |
| `nosotros.jpg` | Sección Nosotros |
| `servicio-corporativo.jpg`, `servicio-minero.jpg`, `servicio-industrial.jpg`, `servicio-aeropuerto.jpg`, `servicio-eventos.jpg`, `servicio-rutas.jpg` | Tarjetas de servicios |

## Íconos

Íconos de [Phosphor Icons](https://phosphoricons.com) (licencia MIT), paquete `@phosphor-icons/react`.

## Logo

Logo oficial de la empresa, en `web/public/brand/` (webp para la web) y `brand-assets/` (PNG y original):

- `delvis-logo-original.jpg`: archivo original entregado por la empresa.
- `delvis-logo.png` / `.webp`: logo completo con fondo transparente, para fondos claros.
- `delvis-logo-blanco.png` / `.webp`: versión blanca para fondos oscuros.
- `delvis-icono.png` y `delvis-icono-blanco.png`: solo el símbolo (edificios), para favicon y avatar.
- `anterior/`: propuesta de logo anterior, ya no se usa en la web.

Para la mejor calidad, conviene reemplazarlos por el logo en vector (SVG, AI o PDF) cuando la empresa lo tenga.

Los íconos de redes sociales y WhatsApp vienen de `react-icons` (Font Awesome, licencia CC BY 4.0).
