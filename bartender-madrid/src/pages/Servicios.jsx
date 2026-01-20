import { Container, Row, Col, Button } from 'react-bootstrap'
import {
  FaCocktail,
  FaLightbulb,
  FaClipboardList,
  FaUsers,
  FaLeaf,
  FaGlobe,
  FaTools
} from 'react-icons/fa'

export default function Servicios() {
  const servicios = [
    {
      icon: <FaCocktail size={32} className="text-accent service-icon" />,
      titulo: 'Diseño de carta',
      desc: 'Cartas rentables con identidad propia, escandallos y rotación de producto.'
    },
    {
      icon: <FaLightbulb size={32} className="text-accent service-icon" />,
      titulo: 'Consultoría de barra',
      desc: 'Optimización de flujo, equipamiento y velocidad de servicio.'
    },
    {
      icon: <FaClipboardList size={32} className="text-accent service-icon" />,
      titulo: 'Estandarización',
      desc: 'Mise en place, batching y protocolos claros para el equipo.'
    },
    {
      icon: <FaUsers size={32} className="text-accent service-icon" />,
      titulo: 'Formación in-company',
      desc: 'Sesiones prácticas con simulación de servicio real.'
    },
    {
      icon: <FaLeaf size={32} className="text-accent service-icon" />,
      titulo: '0-Waste & comida líquida',
      desc: 'Reducción de residuos y platos icónicos en formato líquido.'
    },
    {
      icon: (
        <div className="d-flex justify-content-center gap-2">
          <FaGlobe size={26} className="text-accent service-icon" />
          <FaTools size={22} className="text-accent service-icon" />
        </div>
      ),
      titulo: 'Web & mantenimiento',
      desc: 'Diseño web profesional y mantenimiento mensual opcional.'
    }
  ]

  return (
    <section
      className="section-dark"
      style={{
        background: 'linear-gradient(135deg, rgba(0,217,255,0.05), rgba(0,255,170,0.05))',
        padding: '60px 0'
      }}
    >
      <Container>
        {/* Encabezado */}
        <Row className="text-center mb-5">
          <Col>
            <h2 className="fw-bold">Servicios</h2>
            <p className="text-muted">
              Desde la idea hasta el servicio. Trabajo real aplicado a negocios reales.
            </p>
          </Col>
        </Row>

        {/* GRID 4 COLUMNAS */}
        <Row className="gy-4 align-items-stretch">

          {/* 3 COLUMNAS DE SERVICIOS */}
          <Col lg={9}>
            <Row className="gy-4">
              {servicios.map((s, i) => (
                <Col md={6} lg={4} key={i}>
                  <div
                    className="service-card h-100 text-center p-3"
                    style={{
                      background: 'rgba(255,255,255,0.03)',
                      borderRadius: '14px',
                      boxShadow: '0 4px 18px rgba(0,0,0,0.12)',
                      transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                    }}
                  >
                    <div className="mb-2">{s.icon}</div>
                    <h6 className="fw-semibold mb-2">{s.titulo}</h6>
                    <p className="text-muted small mb-0">{s.desc}</p>
                  </div>
                </Col>
              ))}
            </Row>
          </Col>

          {/* 4ª COLUMNA – VIDEO */}
          <Col lg={3} className="d-flex align-items-center">
            <div
              style={{
                width: '100%',
                borderRadius: '18px',
                overflow: 'hidden',
                boxShadow: '0 12px 40px rgba(0,0,0,0.35)'
              }}
            >
             <video
  src="https://res.cloudinary.com/dgjh5d0mq/video/upload/b1696fa78bfa4f9e9a6714c83647424a_lmxjjo.mp4"
  autoPlay
  muted
  loop
  playsInline
  style={{
    width: '100%',
    height: '420px',
    objectFit: 'cover',   // 🔥 elimina bordes negros
    borderRadius: '16px'
  }}
/>


            </div>
          </Col>
        </Row>

        {/* CTA */}
        <Row className="text-center mt-5">
          <Col>
            <h4 className="fw-bold mb-3">¿Listo para llevar tu negocio al siguiente nivel?</h4>
            <Button href="/contacto" size="lg" variant="outline-light">
              Pedir propuesta
            </Button>
          </Col>
        </Row>
      </Container>

      {/* HOVERS */}
      <style>{`
        .service-card:hover {
          transform: translateY(-6px);
          box-shadow: 0 10px 26px rgba(0,0,0,0.2);
        }

        .service-card:hover .service-icon {
          animation: shine 1.2s linear forwards;
        }

        @keyframes shine {
          0% { filter: brightness(1); }
          50% { filter: brightness(1.5) drop-shadow(0 0 8px rgba(0,217,255,0.8)); }
          100% { filter: brightness(1); }
        }
      `}</style>
    </section>
  )
}
