/* pagina 404 para cuando la ruta no existe */
import { useNavigate } from 'react-router-dom'

function NoEncontrado() {
  const navigate = useNavigate()

  return (
    <section className="no-encontrado" aria-labelledby="titulo-404">
      <p className="no-encontrado__codigo">404</p>
      <h2 id="titulo-404" className="no-encontrado__titulo">
        Página no encontrada
      </h2>
      <p className="no-encontrado__texto">
        La ruta que intentaste visitar no existe en Tienda La Chinita.
        Usa los accesos de abajo para continuar navegando.
      </p>
      <div className="no-encontrado__acciones">
        <button
          type="button"
          className="btn btn--primario"
          onClick={() => navigate('/')}
        >
          Ir al Inicio
        </button>
        <button
          type="button"
          className="btn btn--acento"
          onClick={() => navigate('/catalogo')}
        >
          Ir a la Vitrina
        </button>
      </div>
    </section>
  )
}

export default NoEncontrado
