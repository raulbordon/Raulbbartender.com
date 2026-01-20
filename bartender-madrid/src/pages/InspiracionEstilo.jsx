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
   <Col
  md={6}
  className="d-flex justify-content-center justify-content-md-start"
>
  <div
    style={{
      width: "100%",
      maxWidth: "520px",
      marginLeft: "auto",
      marginRight: "auto",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <img
      src="https://scontent.fmad20-1.fna.fbcdn.net/v/t39.30808-6/617013170_4293106224312466_8703836753923655397_n.jpg?stp=dst-jpg_p526x296_tt6&_nc_cat=102&ccb=1-7&_nc_sid=127cfc&_nc_ohc=sHuld7NCnxAQ7kNvwE8a-Ut&_nc_oc=AdkpJAhkYs0hSl2F1iXHshxE3J6bss1xslT6wXXXpQCbl2w9oMrVVV07mEiHnyxICY0&_nc_zt=23&_nc_ht=scontent.fmad20-1.fna&_nc_gid=0Zo2XEB8zj--5kNNoCveEg&oh=00_AfopVkEAPviZbW1XPRiuW2mGEj7vQ25T8lss21_xsrAzdA&oe=69758041"
      alt="Cóctel sostenible"
      style={{
        width: "100%",
        height: "auto",
        maxHeight: "440px",
        objectFit: "contain", // no recorta
        borderRadius: "18px", // solo suaviza esquinas
      }}
    />
  </div>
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
