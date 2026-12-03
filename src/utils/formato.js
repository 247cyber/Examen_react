/* funcion para mostrar precios con signo peso y dos decimales */

export function formatearPrecio(valor) {
  const numero = Number(valor) || 0
  return `$${numero.toFixed(2)}`
}
