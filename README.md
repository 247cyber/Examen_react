<!-- notas del proyecto tienda la chinita para el examen final de frontend -->

# Tienda La Chinita — Evidencia Final Frontend

Proyecto final de Frontend desarrollado por **Carlos Eduardo** (ADSO - **Ficha 3223899**) con **React + Vite**.

## Tecnologías utilizadas

- React 19 + Vite
- `react-router-dom` (`BrowserRouter`, `Outlet`, `NavLink`, `useNavigate`, `useLocation`)
- `zustand` (estado global de la canasta)
- `axios` (cliente HTTP para DummyJSON) + `fetch` nativo (para FakeStoreAPI)
- CSS puro con paleta de colores hexadecimales

## Scripts disponibles

- `npm run dev` — Inicia el servidor de desarrollo local.
- `npm run lint` — Ejecuta ESLint sobre el proyecto.
- `npm run build` — Genera la compilación de producción en `dist/` y copia `dist/index.html` a `dist/404.html` (`postbuild`).
- `npm run deploy` — Compila y publica la carpeta `dist/` en la rama `gh-pages`.
- `npm run preview` — Previsualiza localmente el build de producción.

## Despliegue en GitHub Pages

El proyecto está configurado con `base: '/Examen_react/'` en `vite.config.js`, `BrowserRouter` con `basename={import.meta.env.BASE_URL}` en `src/main.jsx`, `postbuild` con `dist/404.html` y `gh-pages` para publicar con `npm run deploy` en la rama `gh-pages`.
