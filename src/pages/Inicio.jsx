/* pagina de inicio con las tarjetas y botones para ir a la vitrina y a mis compras */
import { useNavigate } from 'react-router-dom'
import comprasBannerImg from '../assets/compras-banner.svg'
import fruteriaImg from '../assets/fruteria.jpg'

function Inicio() {
  const navigate = useNavigate()

  return (
    <section className="inicio">
      <div className="inicio__hero">
        <span className="inicio__etiqueta">ADSO - Ficha 3223899</span>
        <h2 className="inicio__titulo">Bienvenido a Tienda La Chinita</h2>
        <p className="inicio__descripcion">
          Explora nuestra vitrina digital conectada a catálogos reales con Fetch y Axios,
          agrega tus productos favoritos a la canasta y confirma tu pedido de forma sencilla.
        </p>
      </div>

      <div className="inicio__tarjetas">
        <article className="seccion-card">
          <img
            src={fruteriaImg}
            alt="Vitrina de productos de Tienda La Chinita"
            className="seccion-card__img"
          />
          <div className="seccion-card__cuerpo">
            <h3 className="seccion-card__titulo">Vitrina</h3>
            <p className="seccion-card__texto">
              Consulta los productos disponibles desde FakeStoreAPI con Fetch y desde
              DummyJSON con Axios, busca por nombre o filtra por categoría.
            </p>
            <button
              type="button"
              className="btn btn--primario"
              onClick={() => navigate('/catalogo')}
            >
              Ir a la Vitrina
            </button>
          </div>
        </article>

        <article className="seccion-card">
          <img
            src={comprasBannerImg}
            alt="Sección Mis compras y pedido"
            className="seccion-card__img seccion-card__img--banner"
          />
          <div className="seccion-card__cuerpo">
            <h3 className="seccion-card__titulo">Mis compras</h3>
            <p className="seccion-card__texto">
              Administra las unidades de tu canasta, revisa el subtotal por producto y
              confirma el resumen final de tu pedido.
            </p>
            <button
              type="button"
              className="btn btn--acento"
              onClick={() => navigate('/compras')}
            >
              Ir a Mis compras
            </button>
          </div>
        </article>
      </div>
    </section>
  )
}

export default Inicio
