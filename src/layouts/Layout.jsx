/* layout base con header, navbar, outlet para las vistas y footer, mas el titulo dinamico */
import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import Footer from '../components/Footer'
import Header from '../components/Header'
import Navbar from '../components/Navbar'
import useCarritoStore from '../store/useCarritoStore'

function Layout() {
  const items = useCarritoStore((state) => state.items)
  const totalUnidades = items.reduce((acum, item) => acum + item.cantidad, 0)

  useEffect(() => {
    document.title =
      totalUnidades > 0
        ? `(${totalUnidades}) Evidencia final`
        : 'Evidencia final'
  }, [totalUnidades])

  return (
    <div className="layout">
      <Header />
      <Navbar />
      <main className="layout__contenido">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout
