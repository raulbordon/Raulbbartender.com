import { Container, Row, Col, Button } from 'react-bootstrap'
import { FaEnvelope, FaInstagram, FaPhoneAlt } from 'react-icons/fa'

export default function Contacto() {
  return (
    <section
      className="section-dark"
      style={{
        background: 'linear-gradient(135deg, rgba(0,217,255,0.05), rgba(0,255,170,0.05))',
        padding: '100px 0'
      }}
    >
      <Container>

        {/* Encabezado */}
        <Row className="mb-5">
          <Col md={8}>
            <h2 className="fw-bold mb-3">Hablemos de tu barra</h2>
            <p className="text-muted fs-5">
              Si tienes una idea, una apertura en mente o simplemente quieres mejorar la rentabilidad
              de tu barra, el primer paso es una conversación directa.
            </p>
          </Col>
        </Row>

        {/* Contenido */}
        <Row className="align-items-center gy-5">

          {/* Imagen */}
          <Col
            md={5}
            className="d-flex justify-content-center justify-content-md-start"
          >
            <img
              src="https://media.licdn.com/dms/image/v2/D4D03AQHqSO9yva_88g/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1713177755863?e=1770249600&v=beta&t=mUFmKkGrIEfDliIeMr8yWtob1Z50LUowSPLBZA-ocJ4"
              alt="Raúl Bordón – Bartender & Consultor"
              style={{
                width: '360px',
                maxWidth: '100%',
                height: 'auto',
                objectFit: 'contain',
                borderRadius: '28px',
                boxShadow: '0 14px 50px rgba(0,0,0,0.4)'
              }}
            />
          </Col>

          {/* Texto + CTA */}
          <Col md={7}>
            <div className="ps-md-4">

              <h4 className="fw-bold text-light mb-3">
                Soy Raúl Bordón
              </h4>

              <p className="text-muted mb-3">
                Bartender y consultor especializado en cartas de autor, optimización de costes
                y formación de equipos orientados a resultados reales.
              </p>

              <p className="text-muted mb-4">
                Trabajo de forma cercana y honesta, adaptándome a cada proyecto:
                desde una asesoría puntual hasta el desarrollo completo de una propuesta.
              </p>

              {/* CTA principal */}
              <div
                className="p-4 mb-4"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  borderRadius: '16px',
                  boxShadow: '0 6px 24px rgba(0,0,0,0.25)'
                }}
              >
                <p className="text-light fw-semibold mb-2">
                  ¿Hablamos ahora?
                </p>

                <a
                  href="tel:615959168"
                  className="d-flex align-items-center text-decoration-none text-light mb-2"
                  style={{ fontSize: '1.2rem' }}
                >
                  <FaPhoneAlt className="text-accent me-2" />
                  615 959 168
                </a>

                <p className="text-muted mb-0">
                  Una llamada rápida suele ahorrar semanas de dudas.
                </p>
              </div>

              {/* Otros contactos */}
              <div className="d-flex flex-wrap gap-3">
                <a
                  href="mailto:raulbbartendedr@hotmail.com"
                  className="btn btn-outline-light d-flex align-items-center gap-2"
                >
                  <FaEnvelope />
                  Email
                </a>

                <a
                  href="https://www.instagram.com/raulbbartender"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-light d-flex align-items-center gap-2"
                >
                  <FaInstagram />
                  Instagram
                </a>
              </div>

            </div>
          </Col>

        </Row>
      </Container>
    </section>
  )
}
