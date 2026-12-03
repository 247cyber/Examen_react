/* barra de navegacion con useNavigate y clase activa usando useLocation */
import { useLocation, useNavigate } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const esInicio = pathname === '/'
  const esVitrina = pathname.startsWith('/catalogo')
  const esCanasta = pathname === '/compras'
  const esPedido = pathname === '/compras/resumen'

  return (
    <nav className="navbar" aria-label="Navegación principal">
      <div className="navbar__contenedor">
        <button
          type="button"
          className={`navbar__btn ${esInicio ? 'navbar__btn--activo' : ''}`}
          aria-current={esInicio ? 'page' : undefined}
          onClick={() => navigate('/')}
        >
          Inicio
        </button>

        <button
          type="button"
          className={`navbar__btn ${esVitrina ? 'navbar__btn--activo' : ''}`}
          aria-current={esVitrina ? 'page' : undefined}
          onClick={() => navigate('/catalogo')}
        >
          Vitrina
        </button>

        <button
          type="button"
          className={`navbar__btn ${esCanasta ? 'navbar__btn--activo' : ''}`}
          aria-current={esCanasta ? 'page' : undefined}
          onClick={() => navigate('/compras')}
        >
          Mi canasta
        </button>

        <button
          type="button"
          className={`navbar__btn ${esPedido ? 'navbar__btn--activo' : ''}`}
          aria-current={esPedido ? 'page' : undefined}
          onClick={() => navigate('/compras/resumen')}
        >
          Mi pedido
        </button>
      </div>
    </nav>
  )
}

export default Navbar
