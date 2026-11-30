import { Helmet } from "react-helmet-async";
import promocion from '../assets/promocion.jpg';
import { Link } from "react-router-dom";

function Promociones() {
  return (
    <>
      <Helmet>
        <title>Promociones de viajes | Paquetes turísticos TravelBol</title>
        <meta name="description" content="Consulta las promociones de temporada para viajar a Uyuni, Cusco, Machu Picchu, Río de Janeiro y Cartagena de Indias." />
        <meta name="keywords" content="promociones, viajes, Uyuni, Cusco, Cartagena, Río de Janeiro" />
        <meta name="author" content="TravelBol" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={window.location.origin + '/promociones'} />
        <meta property="og:title" content="Promociones de viajes | Paquetes turísticos TravelBol" />
        <meta property="og:description" content="Consulta las promociones de temporada para viajar a Uyuni, Cusco, Machu Picchu, Río de Janeiro y Cartagena de Indias." />
        <meta property="og:image" content={new URL(promocion, window.location.origin).href} />
        <meta property="og:type" content="website" />
      </Helmet>

      <header className="navbar">
        <Link to="/" className="brand">TravelBol</Link>
        <nav className="nav-links" aria-label="Navegación principal">
          <Link to="/">Inicio</Link>
          <Link to="/destino">Destino</Link>
          <Link to="/promociones">Promociones</Link>
        </nav>
      </header>

      <main>
        <h1>Promociones de Temporada</h1>

        <img
          src={promocion}
          alt="Promociones de paquetes turísticos de temporada"
          width={1108}
          height={980}
        />

        <ul className="promo-list">
          <li>Uyuni 3 días y 2 noches</li>
          <li>Cusco y Machu Picchu</li>
          <li>Río de Janeiro</li>
          <li>Cartagena de Indias</li>
        </ul>

        <p>
          Promociones válidas hasta fin de mes.
        </p>

        <div className="actions">
          <Link to="/" className="btn btn-secondary">
            ← Volver al Inicio
          </Link>
        </div>
      </main>
    </>
  );
}

export default Promociones;