/* header fijo arriba con el logo, nombre de la tienda y boton a la canasta */
import { useNavigate } from 'react-router-dom'
import logoImg from '../assets/logo.jpg'
import useCarritoStore from '../store/useCarritoStore'

function Header() {
  const navigate = useNavigate()
  const items = useCarritoStore((state) => state.items)
  const totalUnidades = items.reduce((acum, item) => acum + item.cantidad, 0)

  return (
    <header className="header">
      <div className="header__contenedor">
        <div className="header__marca">
          <img
            src={logoImg}
            alt="Logo de Tienda La Chinita"
            className="header__logo"
          />
          <div className="header__titulos">
            <h1 className="header__nombre">Tienda La Chinita</h1>
            <p className="header__subtitulo">Frutas, abarrotes y variedades a tu alcance</p>
          </div>
        </div>

        <button
          type="button"
          className="header__canasta-btn"
          onClick={() => navigate('/compras')}
          aria-label={`Ir a Mi canasta con ${totalUnidades} unidades`}
        >
          <span>Mi canasta</span>
          <span className="header__canasta-badge">{totalUnidades}</span>
        </button>
      </div>
    </header>
  )
}

export default Header
