import { Container, Row, Col, Button } from "react-bootstrap";
import { FaCocktail, FaLeaf, FaLightbulb } from "react-icons/fa";

export default function InspiracionEstilo() {
  return (
    <section className="section-dark" style={{ padding: "60px 0" }}>
      <Container>
        {/* Encabezado */}
        <Row className="text-center mb-5">
          <Col>
            <h2 className="fw-bold">Inspiración y Estilo</h2>
            <p className="text-muted fs-5">
              Mi filosofía se basa en <strong>0-Waste</strong> y{" "}
              <strong>Comida Líquida</strong>: aprovechar cada ingrediente al
              máximo y convertirlo en experiencias líquidas memorables.
            </p>
          </Col>
        </Row>

        {/* Bloque principal con imagen y texto */}
        <Row className="align-items-center mb-5 gy-4">
          <Col md={6}>
            <img
              src="https://lasmanosenlamesa.es/wp-content/uploads/2025/02/Fresas-con-Nata.png" // tu imagen original
              alt="Cóctel sostenible"
              className="img-fluid rounded shadow-lg"
              style={{ objectFit: "cover", maxHeight: "400px" }}
            />
          </Col>
          <Col md={6}>
            <h4 className="mb-3 text-light">Cero desperdicio con sabor</h4>
            <p className="text-muted">
              Desde cáscaras hasta pulpas y huesos, cada parte de un ingrediente
              tiene un papel en mi barra: siropes, fermentados, cordiales y
              garnishes únicos que reducen residuos y potencian sabores.
            </p>
            <h4 className="mt-4 mb-3 text-light">Comida líquida</h4>
            <p className="text-muted">
              Llevo la gastronomía al vaso: tiramisú bebible, ceviche líquido o
              reinterpretaciones de postres y platos clásicos en formato
              coctelería.
            </p>
          </Col>
        </Row>

        {/* Segunda fila con iconos */}
        <Row className="gy-4">
          {[
            {
              icon: <FaCocktail size={48} className="text-accent" />,
              titulo: "Sabores intensos",
              desc: "Menos es más: sabores más concentrados con menos elementos en el vaso.",
            },
            {
              icon: <FaLeaf size={48} className="text-success" />,
              titulo: "Creatividad sostenible",
              desc: "Recetas que respetan el planeta y mejoran la rentabilidad.",
            },
            {
              icon: <FaLightbulb size={48} className="text-warning" />,
              titulo: "Innovación constante",
              desc: "Técnicas modernas para sorprender a cada cliente.",
            },
          ].map((item, i) => (
            <Col md={4} key={i}>
              <div
                className="rounded overflow-hidden shadow-lg h-100 text-center p-4"
                style={{
                  background: "rgba(255,255,255,0.02)",
                  transition: "transform 0.3s ease",
                }}
              >
                <div className="mb-3">{item.icon}</div>
                <h5 className="text-light">{item.titulo}</h5>
                <p className="text-muted mb-0">{item.desc}</p>
              </div>
            </Col>
          ))}
        </Row>

        {/* CTA final */}
        <Row className="text-center mt-5">
          <Col>
            <h4 className="fw-bold mb-3">
              ¿Quieres llevar tu barra a otro nivel?
            </h4>
            <p className="text-muted mb-4">
              Diseñemos juntos una carta innovadora, rentable y sostenible.
            </p>
            <Button href="/contacto" size="lg" variant="outline-light">
              Contactar
            </Button>
          </Col>
        </Row>
      </Container>

      {/* Hover suave */}
      <style>{`
        .rounded:hover {
          transform: translateY(-6px);
          box-shadow: 0 8px 25px rgba(0,0,0,0.15);
        }
      `}</style>
    </section>
  );
}
