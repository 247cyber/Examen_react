/* seccion vitrina con portada, pestanas navlink para fetch y axios, y outlet */
import { NavLink, Outlet } from 'react-router-dom'
import fruteriaImg from '../assets/fruteria.jpg'

function SectionCatalogo() {
  return (
    <section className="seccion-layout">
      <div className="portada">
        <img
          src={fruteriaImg}
          alt="Portada de la Vitrina de Tienda La Chinita"
          className="portada__img"
        />
        <div className="portada__overlay">
          <h2 className="portada__titulo">Vitrina de Productos</h2>
          <p className="portada__subtitulo">
            Elige el origen de datos para explorar y agregar productos a tu canasta
          </p>
        </div>
      </div>

      <div className="pestanas" role="tablist" aria-label="Fuentes de catálogo">
        <NavLink
          to="/catalogo"
          end
          className={({ isActive }) =>
            `pestana ${isActive ? 'pestana--activa' : ''}`
          }
        >
          Productos con fetch
        </NavLink>

        <NavLink
          to="/catalogo/axios"
          className={({ isActive }) =>
            `pestana ${isActive ? 'pestana--activa' : ''}`
          }
        >
          Productos con Axios
        </NavLink>
      </div>

      <Outlet />
    </section>
  )
}

export default SectionCatalogo
