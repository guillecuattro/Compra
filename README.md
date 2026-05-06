# La Compra — PWA

## Estructura
```
lacompra-pwa/
├── public/
│   ├── index.html      ← Entrada principal
│   ├── app.jsx         ← Toda la app React
│   ├── sw.js           ← Service Worker (notificaciones + offline)
│   ├── manifest.json   ← Config PWA
│   ├── icon.png        ← Icono 512x512
│   └── icons/
│       ├── icon-192x192.png
│       ├── icon-512x512.png
│       ├── icon-180x180.png
│       └── icon-1024x1024.png
└── vercel.json         ← Config Vercel

## Desplegar en Vercel

1. Ve a https://vercel.com → New Project
2. Sube esta carpeta o conecta tu GitHub
3. En "Root Directory" pon: public
4. Framework: Other
5. Deploy

## Instalar como app en iPhone

1. Abre la URL en Safari
2. Toca el botón compartir (□↑)
3. "Añadir a pantalla de inicio"
4. Ya aparece como app con icono propio

## Notificaciones

La primera vez que abras la app te pedirá permiso para notificaciones.
Los recordatorios que pongas en la app te llegarán aunque esté cerrada.
