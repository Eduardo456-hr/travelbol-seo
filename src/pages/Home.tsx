import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import travel from '../assets/travel.jpg';

function Home() {
  return (
    <>
      <Helmet>
        <title>TravelBol | Agencia de viajes y turismo en Bolivia</title>
        <meta name="description" content="Descubre destinos nacionales e internacionales, paquetes turísticos, hospedaje y asesoramiento para tus vacaciones con TravelBol." />
        <meta name="keywords" content="viajes, turismo, Bolivia, paquetes turísticos, vacaciones" />
        <meta name="author" content="TravelBol" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={window.location.origin + '/'} />
        <meta property="og:title" content="TravelBol | Agencia de viajes y turismo en Bolivia" />
        <meta property="og:description" content="Descubre destinos nacionales e internacionales, paquetes turísticos, hospedaje y asesoramiento para tus vacaciones con TravelBol." />
        <meta property="og:image" content={new URL(travel, window.location.origin).href} />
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
        <h1>TravelBol</h1>

        <img
          src={travel}
          alt="Señal de madera indicando destinos de viaje frente al mar"
          width={845}
          height={549}
          fetchPriority="high"
        />

        <p>
          Descubre destinos turísticos nacionales e internacionales.
        </p>

        <p>
          Nuestra agencia ofrece paquetes turísticos,
          hospedaje y asesoramiento personalizado para tus vacaciones.
        </p>

        <div className="actions">
          <Link to="/destino" className="btn">
            Ver destino destacado
          </Link>
          <Link to="/promociones" className="btn btn-secondary">
            Ver promociones
          </Link>
        </div>
      </main>
    </>
  );
}

export default Home;