/* componente principal con las rutas anidadas y la pagina 404 */
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Layout from './layouts/Layout'
import Carrito from './pages/Carrito'
import Inicio from './pages/Inicio'
import NoEncontrado from './pages/NoEncontrado'
import ProductosAxios from './pages/ProductosAxios'
import ProductosFetch from './pages/ProductosFetch'
import Resumen from './pages/Resumen'
import SectionCatalogo from './sections/SectionCatalogo'
import SectionCompras from './sections/SectionCompras'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Inicio />} />

        <Route path="catalogo" element={<SectionCatalogo />}>
          <Route index element={<ProductosFetch />} />
          <Route path="axios" element={<ProductosAxios />} />
        </Route>

        <Route path="compras" element={<SectionCompras />}>
          <Route index element={<Carrito />} />
          <Route path="resumen" element={<Resumen />} />
        </Route>

        <Route path="*" element={<NoEncontrado />} />
      </Route>
    </Routes>
  )
}

export default App
