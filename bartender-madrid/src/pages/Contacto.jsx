import { Container, Row, Col } from 'react-bootstrap'
import { FaEnvelope, FaInstagram, FaPhoneAlt } from 'react-icons/fa'

export default function Contacto() {
  return (
    <section className="section-contact">
      <Container>

        {/* Encabezado */}
        <Row className="mb-5">
          <Col md={8}>
            <h2 className="mb-3">Hablemos de tu barra</h2>
            <p className="text-muted fs-5">
              Si tienes una idea, una apertura en mente o simplemente quieres mejorar
              la rentabilidad de tu barra, el primer paso es una conversación directa.
            </p>
          </Col>
        </Row>

        {/* Contenido */}
        <Row className="align-items-center gy-5">

          {/* Imagen */}
          <Col md={5} className="d-flex justify-content-center justify-content-md-start">
            <img
              src="https://media.licdn.com/dms/image/v2/D4D03AQHqSO9yva_88g/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1713177755863?e=1770249600&v=beta&t=mUFmKkGrIEfDliIeMr8yWtob1Z50LUowSPLBZA-ocJ4"
              alt="Raúl Bordón – Bartender & Consultor"
              className="contact-img"
            />
          </Col>

          {/* Texto + CTA */}
          <Col md={7}>
            <div className="ps-md-4">

              <h4 className="mb-3">Soy Raúl Bordón</h4>

              <p className="text-muted mb-3">
                Bartender y consultor especializado en cartas de autor,
                optimización de costes y formación de equipos orientados
                a resultados reales.
              </p>

              <p className="text-muted mb-4">
                Trabajo de forma cercana y honesta, adaptándome a cada proyecto:
                desde una asesoría puntual hasta el desarrollo completo de una propuesta.
              </p>

              {/* CTA principal */}
              <div className="contact-box mb-4">
                <p className="mb-2">¿Hablamos ahora?</p>

                <a href="tel:615959168" className="contact-phone d-flex align-items-center mb-2">
                  <FaPhoneAlt className="contact-icon me-2" />
                  615 959 168
                </a>

                <p className="text-muted mb-0">
                  Una llamada rápida suele ahorrar semanas de dudas.
                </p>
              </div>

              {/* Otros contactos */}
<div className="d-flex flex-column gap-2">

  <div className="d-flex align-items-center gap-3">
    <a
      href="mailto:raulbbartender@hotmail.com"
      className="btn btn-outline-bordon d-flex align-items-center gap-2"
    >
      <FaEnvelope />
      Email
    </a>

    <span className="contact-email">
      raulbbartender@hotmail.com
    </span>
  </div>

  <a
    href="https://www.instagram.com/raulbbartender"
    target="_blank"
    rel="noopener noreferrer"
    className="btn btn-outline-bordon d-flex align-items-center gap-2 align-self-start"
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