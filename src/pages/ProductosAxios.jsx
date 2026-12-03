/* vista que consulta dummyjson con axios, filtro por categoria y cancelacion con abortcontroller */
import axios from 'axios'
import { useEffect, useState } from 'react'
import dummyApi from '../services/dummyApi'
import useCarritoStore from '../store/useCarritoStore'
import { formatearPrecio } from '../utils/formato'

const CATEGORIAS_DUMMY = [
  { valor: 'todas', etiqueta: 'Todas las categorías (24 productos)' },
  { valor: 'groceries', etiqueta: 'Víveres y mercado (groceries)' },
  { valor: 'kitchen-accessories', etiqueta: 'Accesorios de cocina (kitchen-accessories)' },
  { valor: 'home-decoration', etiqueta: 'Decoración del hogar (home-decoration)' },
  { valor: 'beauty', etiqueta: 'Belleza y cuidado (beauty)' },
  { valor: 'fragrances', etiqueta: 'Fragancias (fragrances)' },
  { valor: 'furniture', etiqueta: 'Muebles (furniture)' },
  { valor: 'smartphones', etiqueta: 'Celulares (smartphones)' },
]

function ProductosAxios() {
  const [productos, setProductos] = useState([])
  const [categoria, setCategoria] = useState('todas')
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [intento, setIntento] = useState(0)

  const agregarProducto = useCarritoStore((state) => state.agregarProducto)
  const items = useCarritoStore((state) => state.items)

  useEffect(() => {
    const controller = new AbortController()

    async function cargarProductosAxios() {
      setCargando(true)
      setError('')

      try {
        const ruta =
          categoria === 'todas'
            ? '/products?limit=24'
            : `/products/category/${categoria}`

        const { data } = await dummyApi.get(ruta, {
          signal: controller.signal,
        })

        const normalizados = (data.products || []).map((item) => ({
          id: `dj-${item.id}`,
          titulo: item.title,
          precio: Number(item.price),
          imagen: item.thumbnail,
          categoria: item.category,
        }))

        setProductos(normalizados)
      } catch (err) {
        if (axios.isCancel(err)) return
        setError(
          err.message || 'No fue posible consultar DummyJSON mediante Axios.',
        )
      } finally {
        if (!controller.signal.aborted) {
          setCargando(false)
        }
      }
    }

    cargarProductosAxios()

    return () => {
      controller.abort()
    }
  }, [categoria, intento])

  return (
    <div className="seccion-layout">
      <div className="barra-filtros">
        <div className="campo-grupo">
          <label htmlFor="selector-categoria" className="campo-etiqueta">
            Categoría DummyJSON:
          </label>
          <select
            id="selector-categoria"
            className="campo-entrada"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
          >
            {CATEGORIAS_DUMMY.map((cat) => (
              <option key={cat.valor} value={cat.valor}>
                {cat.etiqueta}
              </option>
            ))}
          </select>
        </div>
        <p className="contador-resultados">
          Mostrando {productos.length} productos
        </p>
      </div>

      {cargando && (
        <div className="estado-cargando" role="status" aria-live="polite">
          <div className="spinner" aria-hidden="true"></div>
          <span>Cargando catálogo desde DummyJSON con Axios...</span>
        </div>
      )}

      {!cargando && error && (
        <div className="estado-error" role="alert">
          <h3 className="estado-error__titulo">Error al cargar con Axios</h3>
          <p className="estado-error__mensaje">{error}</p>
          <button
            type="button"
            className="btn btn--primario"
            onClick={() => setIntento((prev) => prev + 1)}
          >
            Reintentar
          </button>
        </div>
      )}

      {!cargando && !error && productos.length === 0 && (
        <div className="estado-vacio">
          <h3 className="estado-vacio__titulo">Categoría sin productos</h3>
          <p className="estado-vacio__texto">
            No se encontraron productos disponibles en la categoría seleccionada.
          </p>
        </div>
      )}

      {!cargando && !error && productos.length > 0 && (
        <div className="productos-grid">
          {productos.map((producto) => {
            const enCanasta = items.find((item) => item.id === producto.id)

            return (
              <article key={producto.id} className="producto-card">
                <div className="producto-card__img-caja">
                  <img
                    src={producto.imagen}
                    alt={producto.titulo}
                    className="producto-card__img"
                    loading="lazy"
                  />
                </div>
                <span className="producto-card__categoria">{producto.categoria}</span>
                <h3 className="producto-card__titulo">{producto.titulo}</h3>
                <div className="producto-card__pie">
                  <span className="producto-card__precio">
                    {formatearPrecio(producto.precio)}
                  </span>
                  <span className="producto-card__id">{producto.id}</span>
                </div>
                <button
                  type="button"
                  className="btn btn--acento"
                  onClick={() => agregarProducto(producto)}
                >
                  {enCanasta
                    ? `Agregar otro (${enCanasta.cantidad} en canasta)`
                    : 'Agregar a la canasta'}
                </button>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default ProductosAxios
