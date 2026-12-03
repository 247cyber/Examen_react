/* vista que trae los productos de fakestoreapi con fetch, buscador y abortcontroller */
import { useEffect, useState } from 'react'
import useCarritoStore from '../store/useCarritoStore'
import { formatearPrecio } from '../utils/formato'

function ProductosFetch() {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [busqueda, setBusqueda] = useState('')
  const [intento, setIntento] = useState(0)

  const agregarProducto = useCarritoStore((state) => state.agregarProducto)
  const items = useCarritoStore((state) => state.items)

  useEffect(() => {
    const controller = new AbortController()

    async function cargarProductos() {
      setCargando(true)
      setError('')

      try {
        const respuesta = await fetch('https://fakestoreapi.com/products', {
          signal: controller.signal,
        })

        if (!respuesta.ok) {
          throw new Error(`Error HTTP ${respuesta.status} al consultar FakeStoreAPI`)
        }

        const datos = await respuesta.json()
        const normalizados = datos.map((item) => ({
          id: `fs-${item.id}`,
          titulo: item.title,
          precio: Number(item.price),
          imagen: item.image,
          categoria: item.category,
        }))

        setProductos(normalizados)
      } catch (err) {
        if (err.name === 'AbortError') return
        setError(err.message || 'No fue posible cargar los productos con fetch.')
      } finally {
        if (!controller.signal.aborted) {
          setCargando(false)
        }
      }
    }

    cargarProductos()

    return () => {
      controller.abort()
    }
  }, [intento])

  const textoBusqueda = busqueda.trim().toLowerCase()
  const productosFiltrados = productos.filter((prod) =>
    prod.titulo.toLowerCase().includes(textoBusqueda),
  )

  return (
    <div className="seccion-layout">
      <div className="barra-filtros">
        <div className="campo-grupo">
          <label htmlFor="buscador-fetch" className="campo-etiqueta">
            Buscar producto:
          </label>
          <input
            id="buscador-fetch"
            type="search"
            className="campo-entrada"
            placeholder="Escribe el nombre del producto..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
        </div>
        <p className="contador-resultados">
          Mostrando {productosFiltrados.length} de {productos.length} productos
        </p>
      </div>

      {cargando && (
        <div className="estado-cargando" role="status" aria-live="polite">
          <div className="spinner" aria-hidden="true"></div>
          <span>Cargando catálogo desde FakeStoreAPI...</span>
        </div>
      )}

      {!cargando && error && (
        <div className="estado-error" role="alert">
          <h3 className="estado-error__titulo">Error al cargar productos</h3>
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

      {!cargando && !error && productosFiltrados.length === 0 && (
        <div className="estado-vacio">
          <h3 className="estado-vacio__titulo">Sin coincidencias</h3>
          <p className="estado-vacio__texto">
            No encontramos productos que coincidan con "{busqueda}".
          </p>
        </div>
      )}

      {!cargando && !error && productosFiltrados.length > 0 && (
        <div className="productos-grid">
          {productosFiltrados.map((producto) => {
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
                  className="btn btn--primario"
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

export default ProductosFetch
