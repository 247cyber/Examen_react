/* vista de la canasta con botones para sumar, restar, eliminar y ver subtotal */
import { useNavigate } from 'react-router-dom'
import useCarritoStore from '../store/useCarritoStore'
import { formatearPrecio } from '../utils/formato'

function Carrito() {
  const navigate = useNavigate()
  const items = useCarritoStore((state) => state.items)
  const sumarCantidad = useCarritoStore((state) => state.sumarCantidad)
  const restarCantidad = useCarritoStore((state) => state.restarCantidad)
  const eliminarProducto = useCarritoStore((state) => state.eliminarProducto)
  const vaciarCarrito = useCarritoStore((state) => state.vaciarCarrito)

  const totalUnidades = items.reduce((acum, item) => acum + item.cantidad, 0)
  const totalGeneral = items.reduce(
    (acum, item) => acum + item.precio * item.cantidad,
    0,
  )

  if (items.length === 0) {
    return (
      <div className="estado-vacio">
        <h3 className="estado-vacio__titulo">Tu canasta está vacía</h3>
        <p className="estado-vacio__texto">
          Aún no has agregado productos de Tienda La Chinita. Visita la vitrina para comenzar.
        </p>
        <button
          type="button"
          className="btn btn--primario"
          onClick={() => navigate('/catalogo')}
        >
          Explorar Vitrina
        </button>
      </div>
    )
  }

  return (
    <div className="carrito">
      <div className="carrito__lista">
        {items.map((item) => {
          const subtotal = item.precio * item.cantidad

          return (
            <article key={item.id} className="carrito-item">
              <div className="carrito-item__info">
                <img
                  src={item.imagen}
                  alt={item.titulo}
                  className="carrito-item__img"
                />
                <div>
                  <h3 className="carrito-item__titulo">{item.titulo}</h3>
                  <p className="carrito-item__precio-unitario">
                    Precio unitario: {formatearPrecio(item.precio)} | Categoría: {item.categoria}
                  </p>
                </div>
              </div>

              <div className="carrito-item__controles">
                <div className="cantidad-control" aria-label={`Cantidad de ${item.titulo}`}>
                  <button
                    type="button"
                    className="cantidad-control__btn"
                    onClick={() => restarCantidad(item.id)}
                    aria-label={`Restar una unidad de ${item.titulo}`}
                  >
                    -
                  </button>
                  <span className="cantidad-control__valor">{item.cantidad}</span>
                  <button
                    type="button"
                    className="cantidad-control__btn"
                    onClick={() => sumarCantidad(item.id)}
                    aria-label={`Sumar una unidad de ${item.titulo}`}
                  >
                    +
                  </button>
                </div>

                <div className="carrito-item__subtotal">
                  Subtotal: {formatearPrecio(subtotal)}
                </div>

                <button
                  type="button"
                  className="btn btn--peligro"
                  onClick={() => eliminarProducto(item.id)}
                >
                  Eliminar
                </button>
              </div>
            </article>
          )
        })}
      </div>

      <div className="carrito__pie">
        <div className="carrito__totales">
          <p className="carrito__total-texto">
            Total ({totalUnidades} {totalUnidades === 1 ? 'unidad' : 'unidades'}): {formatearPrecio(totalGeneral)}
          </p>
        </div>

        <div className="carrito__acciones">
          <button
            type="button"
            className="btn btn--peligro"
            onClick={vaciarCarrito}
          >
            Vaciar canasta
          </button>
          <button
            type="button"
            className="btn btn--acento"
            onClick={() => navigate('/compras/resumen')}
          >
            Ir a Mi pedido
          </button>
        </div>
      </div>
    </div>
  )
}

export default Carrito
