/* vista de mi pedido con totales, botones disabled si esta vacia y mensaje temporal al confirmar */
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import useCarritoStore from '../store/useCarritoStore'
import { formatearPrecio } from '../utils/formato'

function Resumen() {
  const navigate = useNavigate()
  const items = useCarritoStore((state) => state.items)
  const vaciarCarrito = useCarritoStore((state) => state.vaciarCarrito)
  const [pedidoConfirmado, setPedidoConfirmado] = useState(false)

  const totalUnidades = items.reduce((acum, item) => acum + item.cantidad, 0)
  const totalPagar = items.reduce(
    (acum, item) => acum + item.precio * item.cantidad,
    0,
  )

  useEffect(() => {
    if (!pedidoConfirmado) return

    const temporizador = setTimeout(() => {
      setPedidoConfirmado(false)
    }, 4000)

    return () => {
      clearTimeout(temporizador)
    }
  }, [pedidoConfirmado])

  function manejarConfirmarPedido() {
    if (items.length === 0) return
    vaciarCarrito()
    setPedidoConfirmado(true)
  }

  return (
    <div className="resumen">
      {pedidoConfirmado && (
        <div className="pedido-confirmado" role="status" aria-live="polite">
          Pedido confirmado con éxito en Tienda La Chinita. Gracias por tu compra.
        </div>
      )}

      <div className="resumen__tarjeta">
        <h3 className="resumen__titulo">Resumen de Mi pedido</h3>

        {items.length === 0 ? (
          <div className="estado-vacio">
            <h4 className="estado-vacio__titulo">No hay productos para confirmar</h4>
            <p className="estado-vacio__texto">
              Agrega artículos desde la Vitrina para habilitar la confirmación del pedido.
            </p>
            <button
              type="button"
              className="btn btn--secundario"
              onClick={() => navigate('/catalogo')}
            >
              Volver a la Vitrina
            </button>
          </div>
        ) : (
          <ul className="resumen__lista">
            {items.map((item) => (
              <li key={item.id} className="resumen__fila">
                <span>
                  {item.titulo} &times; {item.cantidad}
                </span>
                <strong>{formatearPrecio(item.precio * item.cantidad)}</strong>
              </li>
            ))}
          </ul>
        )}

        <div className="resumen__totales">
          <div>
            <span className="resumen__dato-etiqueta">Total de unidades</span>
            <span className="resumen__dato-valor">{totalUnidades}</span>
          </div>
          <div>
            <span className="resumen__dato-etiqueta">Total a pagar</span>
            <span className="resumen__dato-valor">{formatearPrecio(totalPagar)}</span>
          </div>
        </div>

        <div className="resumen__acciones">
          <button
            type="button"
            className="btn btn--primario"
            disabled={items.length === 0}
            onClick={manejarConfirmarPedido}
          >
            Confirmar pedido
          </button>

          <button
            type="button"
            className="btn btn--peligro"
            disabled={items.length === 0}
            onClick={vaciarCarrito}
          >
            Vaciar canasta
          </button>
        </div>
      </div>
    </div>
  )
}

export default Resumen
