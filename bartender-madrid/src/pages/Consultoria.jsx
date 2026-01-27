import { Container, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

export default function Consultoria() {
  return (
    <>
      {/* ===== BLOQUE 1 · APERTURA ===== */}
      <section className="section">
        <Container>
          <p className="text-muted fs-5">
            Mi trabajo como consultor consiste en construir propuestas de
            coctelería que tengan sentido dentro de un proyecto gastronómico.
            No como un añadido, sino como una parte integrada del negocio,
            del servicio y de la experiencia del cliente.
          </p>
        </Container>
      </section>

      {/* ===== BLOQUE 2 · QUÉ HAGO (SIN DECIRLO) ===== */}
      <section className="section section-alt">
        <Container>
          <p className="text-muted">
            Trabajo desde el producto, la temporada y la operativa real
            del espacio. Desarrollo conceptos líquidos alineados con la
            identidad del local y con su cocina, evitando soluciones
            forzadas o difíciles de ejecutar en el día a día.
          </p>

          <p className="text-muted">
            Las cartas que diseño son claras y reducidas. Cada cóctel
            cumple una función dentro del conjunto, responde a una lógica
            de costes y rotación, y está pensado para que el equipo lo
            entienda y lo ejecute con seguridad.
          </p>
        </Container>
      </section>

      {/* ===== BLOQUE 3 · CÓMO SE CONSTRUYE ===== */}
      <section className="section">
        <Container>
          <p className="text-muted">
            La consultoría no se queda en recetas. Se traduce en una
            estructura de trabajo: definición de concepto, desarrollo
            de carta, organización de procesos y acompañamiento al equipo
            durante la implementación.
          </p>

          <p className="text-muted">
            El objetivo es crear un sistema que funcione en servicio,
            que pueda mantenerse en el tiempo y que permita al proyecto
            evolucionar sin perder coherencia ni identidad.
          </p>
        </Container>
      </section>

      {/* ===== BLOQUE 4 · CRITERIO GASTRONÓMICO ===== */}
      <section className="section section-alt">
        <Container>
          <p className="text-muted">
            Cuando el proyecto lo permite, integro principios de
            <strong> 0-Waste</strong> y <strong>comida líquida</strong>
            desde un enfoque práctico. No como discurso, sino como una
            forma lógica de aprovechar mejor el producto y reforzar la
            conexión entre cocina y barra.
          </p>

          <p className="text-muted">
            Reducir ingredientes, simplificar decisiones y trabajar con
            criterio permite mejorar procesos, reducir mermas y ofrecer
            una experiencia más clara al cliente.
          </p>
        </Container>
      </section>

      {/* ===== BLOQUE 5 · RESULTADO ===== */}
      <section className="section">
        <Container>
          <p className="text-muted">
            El resultado es una propuesta de coctelería integrada en el
            relato gastronómico, más fácil de ejecutar, más sostenible
            y más comprensible para quien se sienta en la barra.
          </p>

          <p className="text-muted">
            La barra deja de ser un punto accesorio y pasa a formar parte
            activa del proyecto, con criterio, coherencia y sentido.
          </p>
        </Container>
      </section>

      {/* ===== BLOQUE 6 · CTA ===== */}
      <section className="section section-alt">
        <Container>
          <p className="mb-3">
            Si tienes un proyecto y quieres trabajar la coctelería desde
            el criterio y la coherencia, podemos hablar.
          </p>

          <Button as={Link} to="/contacto" variant="outline-light">
            Contactar
          </Button>
        </Container>
      </section>
    </>
  )
}