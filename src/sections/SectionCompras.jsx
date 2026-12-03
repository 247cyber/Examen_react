/* seccion mis compras con portada, pestanas navlink y outlet */
import { NavLink, Outlet } from 'react-router-dom'
import frutaImg from '../assets/fruta.jpg'
import useCarritoStore from '../store/useCarritoStore'

function SectionCompras() {
  const items = useCarritoStore((state) => state.items)
  const totalUnidades = items.reduce((acum, item) => acum + item.cantidad, 0)

  return (
    <section className="seccion-layout">
      <div className="portada">
        <img
          src={frutaImg}
          alt="Portada de la sección Mis compras de Tienda La Chinita"
          className="portada__img"
        />
        <div className="portada__overlay">
          <h2 className="portada__titulo">Mis Compras y Pedido</h2>
          <p className="portada__subtitulo">
            Revisa tu canasta, ajusta las cantidades y confirma tu orden
          </p>
        </div>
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
