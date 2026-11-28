# Nuestro Calendario de Adviento ✨

Calendario de Adviento **Cute & Romantic** construido con **React + Vite + HTML + CSS + JavaScript**, listo para personalizar los 24 días y desplegar como **Static Site** en Render.

## Estructura del proyecto

```text
Calendar/
├── index.html                  # Entrada HTML y tipografías (Cormorant Garamond, Dancing Script, Nunito)
├── package.json                # Dependencias y scripts de Vite
├── vite.config.js              # Configuración de Vite
├── public/
│   └── favicon.svg             # Ícono de sello de lacre con corazón
└── src/
    ├── main.jsx                # Montaje de React
    ├── App.jsx                 # Estado principal, filtros, toast y modal
    ├── config/
    │   └── adventConfig.js     # Título, dedicatoria y toggles de bloqueo de fechas
    ├── data/
    │   └── adventDays.js       # Contenido de los 24 días (cartas, vales, recuerdos, canciones, citas, secretos)
    ├── utils/
    │   └── dateValidation.js   # Lógica de desbloqueo por día calendario local
    ├── components/
    │   ├── AdventDoor.jsx      # Tarjeta/puertita individual del día
    │   ├── CalendarHeader.jsx  # Cabecera con progreso y favoritos
    │   ├── PreviewBar.jsx      # Barra de Modo Diseño para probar fechas y filtros
    │   ├── RomanticMotifs.jsx  # Ilustraciones SVG (lacre, moño, divisores)
    │   ├── SnowfallBackdrop.jsx# Fondo animado de nieve y destellos dorados
    │   └── SurpriseModal.jsx   # Sobre sellado y vista de cada sorpresa
    └── styles/
        └── romantic.css        # Tema visual completo y animaciones
```

## Cómo correrlo en local

```bash
npm install
npm run dev
```

## Cómo personalizar cada día y activar fechas reales para Render

1. **Editar los 24 días:** abre `src/data/adventDays.js`. Cada día soporta `type`:
   - `'letter'` (carta romántica)
   - `'coupon'` (vale canjeable)
   - `'memory'` (polaroid con `imageUrl` opcional)
   - `'playlist'` (canción con frase y link opcional)
   - `'date'` (invitación a cita)
   - `'prompt'` (mensaje secreto revelable)
2. **Personalizar títulos y activar bloqueo por fecha:** abre `src/config/adventConfig.js`:
   - Mientras estés editando y probando: `enforceDateLock: false`, `showPreviewToolbar: true`.
   - Para publicar la versión final en **Render** (Static Site, Build Command: `npm run build`, Publish Directory: `dist`):
     - `enforceDateLock: true`
     - `showPreviewToolbar: false`
