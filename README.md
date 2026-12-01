# Alba Pool

Estructura base configurada para trabajar con **HTML**, **CSS**, **JavaScript**, **React** (Vite) y **Node.js** (Express).

## Estructura del proyecto

- `index.html` — Documento HTML principal.
- `src/main.jsx` — Punto de entrada de React.
- `src/App.jsx` — Componente principal de React.
- `src/styles/index.css` — Estilos CSS globales.
- `src/utils/api.js` — Utilidades en JavaScript para consultar el backend.
- `server/index.js` — Servidor Node.js con Express (`/api/health`).
- `vite.config.js` — Configuración de Vite y proxy `/api` hacia Node.js.

## Comandos

```bash
# Instalar dependencias
npm install

# Iniciar frontend (React) y backend (Node.js) en desarrollo
npm run dev

# Compilar frontend para producción
npm run build

# Iniciar servidor en producción
npm start
```
