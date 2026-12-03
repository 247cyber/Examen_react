/* store de zustand para manejar los productos de la canasta */
import { create } from 'zustand'

const useCarritoStore = create((set) => ({
  items: [],
  /* agrega el producto a la canasta o le suma 1 si ya estaba */
  agregarProducto: (producto) =>
    set((state) => {
      const existente = state.items.find((item) => item.id === producto.id)
      if (existente) {
        return {
          items: state.items.map((item) =>
            item.id === producto.id
              ? { ...item, cantidad: item.cantidad + 1 }
              : item,
          ),
        }
      }
      return {
        items: [...state.items, { ...producto, cantidad: 1 }],
      }
    }),

  /* sube en 1 la cantidad del producto segun el id */
  sumarCantidad: (id) =>
    set((state) => ({
      items: state.items.map((item) =>
        item.id === id ? { ...item, cantidad: item.cantidad + 1 } : item,
      ),
    })),

  /* baja en 1 la cantidad y si queda en 0 lo saca de la canasta */
  restarCantidad: (id) =>
    set((state) => ({
      items: state.items
        .map((item) =>
          item.id === id ? { ...item, cantidad: item.cantidad - 1 } : item,
        )
        .filter((item) => item.cantidad > 0),
    })),

  /* borra el producto completo de la canasta */
  eliminarProducto: (id) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    })),

  /* deja la canasta vacia */
  vaciarCarrito: () => set({ items: [] }),
}))

export default useCarritoStore
