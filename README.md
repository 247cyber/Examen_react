<!-- notas del proyecto tienda la chinita para el examen final de frontend -->

# Tienda La Chinita — Evidencia Final Frontend

Proyecto final de Frontend desarrollado por **Carlos Eduardo** (ADSO - **Ficha 3223899**) con **React + Vite**.

## Tecnologías utilizadas

- React 19 + Vite
- `react-router-dom` (`HashRouter`, `Outlet`, `NavLink`, `useNavigate`, `useLocation`)
- `zustand` (estado global de la canasta)
- `axios` (cliente HTTP para DummyJSON) + `fetch` nativo (para FakeStoreAPI)
- CSS puro con paleta de colores hexadecimales

## Scripts disponibles

- `npm run dev` — Inicia el servidor de desarrollo local.
- `npm run lint` — Ejecuta ESLint sobre el proyecto.
- `npm run build` — Genera la compilación de producción en `dist/`.
- `npm run preview` — Previsualiza localmente el build de producción.

## Despliegue en GitHub Pages

El proyecto está configurado con `base: './'` en `vite.config.js`, `HashRouter` en `src/App.jsx` y el flujo automático en `.github/workflows/deploy.yml` para publicar la carpeta `dist/` en GitHub Pages al hacer `git push` a la rama `master` o `main`.
