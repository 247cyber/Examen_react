/* seccion mis compras con el banner svg, pestanas navlink y outlet */
import { NavLink, Outlet } from 'react-router-dom'
import comprasBannerImg from '../assets/compras-banner.svg'
import useCarritoStore from '../store/useCarritoStore'

function SectionCompras() {
  const items = useCarritoStore((state) => state.items)
  const totalUnidades = items.reduce((acum, item) => acum + item.cantidad, 0)

  return (
    <section className="seccion-layout">
      <div className="portada">
        <img
          src={comprasBannerImg}
          alt="Portada de la sección Mis compras de Tienda La Chinita"
          className="portada__banner-svg"
        />
      </div>

      <div className="pestanas" role="tablist" aria-label="Opciones de compra">
        <NavLink
          to="/compras"
          end
          className={({ isActive }) =>
            `pestana ${isActive ? 'pestana--activa' : ''}`
          }
        >
          Mi canasta ({totalUnidades})
        </NavLink>

        <NavLink
          to="/compras/resumen"
          className={({ isActive }) =>
            `pestana ${isActive ? 'pestana--activa' : ''}`
          }
        >
          Mi pedido
        </NavLink>
      </div>

      <Outlet />
    </section>
  )
}

export default SectionCompras
