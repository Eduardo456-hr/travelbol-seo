import { Helmet } from "react-helmet-async";
import uyuni from '../assets/uyuni.jpg';
import { Link } from "react-router-dom";

function Destino() {
  return (
    <>
      <Helmet>
        <title>Salar de Uyuni | Viajes y destinos turísticos TravelBol</title>
        <meta name="description" content="Conoce el Salar de Uyuni en Bolivia, su efecto espejo y el paquete turístico con transporte, hospedaje y guía." />
        <meta name="keywords" content="Salar de Uyuni, Bolivia, turismo, viajes, efecto espejo" />
        <meta name="author" content="TravelBol" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={window.location.origin + '/destino'} />
        <meta property="og:title" content="Salar de Uyuni | Viajes y destinos turísticos TravelBol" />
        <meta property="og:description" content="Conoce el Salar de Uyuni en Bolivia, su efecto espejo y el paquete turístico con transporte, hospedaje y guía." />
        <meta property="og:image" content={new URL(uyuni, window.location.origin).href} />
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
        <h1>Salar de Uyuni</h1>

        <img
          src={uyuni}
          alt="Paisaje del Salar de Uyuni en Bolivia con reflejo en el agua"
          width={360}
          height={140}
        />

        <p>
          El Salar de Uyuni es el desierto de sal más grande
          del mundo y uno de los principales atractivos
          turísticos de Bolivia.
        </p>

        <p>
          Durante la temporada de lluvias se produce
          un espectacular efecto espejo que atrae
          visitantes de todo el mundo.
        </p>

        <p>
          Incluye transporte, hospedaje y guía turístico.
        </p>

        <div className="actions">
          <Link to="/" className="btn btn-secondary">
            ← Volver al Inicio
          </Link>
          <Link to="/promociones" className="btn">
            Ver promociones
          </Link>
        </div>
      </main>
    </>
  );
}

export default Destino;