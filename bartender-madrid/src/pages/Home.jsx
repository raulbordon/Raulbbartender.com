import { Container, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <>
      {/* ======================================================
          HERO · Autoridad visual
         ====================================================== */}
      <section className="home-hero section">
        <Container>
          <div className="row align-items-center">

            {/* TEXTO */}
            <div className="col-md-5">
              <span className="text-muted d-block mb-3">
                Raúl Bordón — Bartender & Consultor
              </span>

              <h1 className="mb-4">
                Coctelería con criterio.<br />
                Pensada para funcionar.
              </h1>

              <p className="lead mb-4">
                Consultoría y formación para proyectos que necesitan
                coherencia, técnica y viabilidad real en servicio.
              </p>

              <Button
                as={Link}
                to="/contacto"
                className="btn-bordon mt-3"
              >
                Hablemos
              </Button>
            </div>

            {/* IMAGEN HERO */}
            <div className="col-md-7 mt-5 mt-md-0">
              <img
                src="https://scontent.fmad20-1.fna.fbcdn.net/v/t39.30808-1/616112097_4293101704312918_247835409178741740_n.jpg?stp=c586.426.300.300a_dst-jpg_s200x200_tt6&_nc_cat=102&ccb=1-7&_nc_sid=e99d92&_nc_ohc=asnb7UOtKhkQ7kNvwE_qO3W&_nc_oc=Admf68RwU8t4WGPIj_c5L2vkC0MiSFWP_sasc_3dMYHrdCgs2kOgUgCqeb1ymxo4iAo&_nc_zt=24&_nc_ht=scontent.fmad20-1.fna&_nc_gid=3J20eptIsw2VebCgGzHZ2A&oh=00_AfrH4eeRGrLjpV7csaov4foiewCof0du1BN1JB3jLkRJMQ&oe=697DEAD0"
                alt="Creación de coctelería Bordón"
                className="home-hero-img home-hero-img-large"
              />
            </div>

          </div>
        </Container>
      </section>

      {/* ======================================================
          BLOQUE · Manifiesto
         ====================================================== */}
      <section className="section section-alt">
        <Container>
          <p className="home-manifesto">
            Menos ingredientes.<br />
            Más intención.<br />
            Cartas pensadas para convivir con la cocina,
            el equipo y el negocio.
          </p>
        </Container>
      </section>

      {/* ======================================================
          BLOQUE · Experiencia
         ====================================================== */}
      <section className="section">
        <Container>
          <h2 className="mb-4">Experiencia real</h2>

          <p>
            He trabajado en contextos donde la creatividad solo tiene sentido
            si es sostenible en el día a día del servicio.
          </p>

          <p>
            Proyectos como <strong>Manifesto</strong>,
            <strong> Fat Cats Madrid</strong> o
            <strong> StreetXO</strong> me han enseñado que
            el rigor operativo es tan importante como la idea.
          </p>
        </Container>
      </section>

      {/* ======================================================
          CIERRE · Imagen editorial
         ====================================================== */}
      <section className="section home-closure">
        <Container className="text-center">
          <img
            src="https://res.cloudinary.com/dgjh5d0mq/image/upload/v1768935421/ChatGPT_Image_20_ene_2026_19_56_53_pbzene.png"
            alt="Raúl Bordón · Coctelería"
            className="home-closure-img"
          />

          <p className="home-closure-text">
            Criterio · Técnica · Contexto
          </p>
        </Container>
      </section>
    </>
  )
}