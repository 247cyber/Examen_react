/* footer fijo abajo con mis datos, ficha, año y links a las apis */
function Footer() {
  const anioActual = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__contenedor">
        <p className="footer__info">
          Aprendiz: <strong>Carlos Eduardo Tunubala</strong> | Ficha: <strong>3223899</strong> | Tienda La Chinita &copy; {anioActual}
        </p>

        <div className="footer__enlaces">
          <a
            href="https://fakestoreapi.com"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__enlace"
          >
            FakeStoreAPI
          </a>
          <a
            href="https://dummyjson.com"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__enlace"
          >
            DummyJSON
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
