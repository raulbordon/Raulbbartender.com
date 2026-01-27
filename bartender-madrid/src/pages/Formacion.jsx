import { Container, Button } from 'react-bootstrap'
import { Link } from 'react-router-dom'

export default function Formacion() {
  return (
    <>
      {/* APERTURA */}
      <section className="section">
        <Container>
          <p className="text-muted fs-5">
            Entiendo la formación como una herramienta para ordenar criterio,
            mejorar técnica y tomar mejores decisiones en barra. No como una
            acumulación de recetas, sino como una base sólida sobre la que
            trabajar con más seguridad y coherencia.
          </p>
        </Container>
      </section>

      {/* FORMACIÓN EN SERVICIO REAL */}
      <section className="section section-alt">
        <Container>
          <p className="text-muted">
            La formación parte siempre del contexto real del servicio. Ritmo,
            presión, volumen y operativa diaria condicionan cómo se trabaja
            detrás de una barra, y la técnica solo tiene sentido cuando se
            adapta a esa realidad.
          </p>

          <p className="text-muted">
            Se trabaja sobre organización, mise en place, estandarización y
            comprensión del producto. El objetivo no es que el equipo “sepa más”,
            sino que ejecute mejor, con consistencia y criterio.
          </p>
        </Container>
      </section>

      {/* DESARROLLO INDIVIDUAL */}
      <section className="section">
        <Container>
          <p className="text-muted">
            A nivel individual, la formación está pensada para bartenders y
            profesionales de hostelería que quieren avanzar sin atajos.
            Personas que ya están en barra y necesitan entender el porqué
            detrás de cada decisión.
          </p>

          <p className="text-muted">
            Se trabajan fundamentos de coctelería clásica y moderna, procesos
            creativos, destilados, licores y vinos de Jerez, siempre desde una
            aplicación práctica y trasladable al día a día.
          </p>
        </Container>
      </section>

      {/* ESCUELAS, MARCAS Y CONTEXTO PROFESIONAL */}
      <section className="section section-alt">
        <Container>
          <p className="text-muted">
            También colaboro con escuelas privadas, programas no reglados y
            marcas que buscan una formación conectada con la realidad actual
            del sector. Contenidos actualizados, casos reales y lenguaje
            profesional.
          </p>

          <p className="text-muted">
            El enfoque es complementario: aportar visión y criterio desde la
            experiencia en activo, sin sustituir ni solapar el trabajo
            estructural de centros o marcas.
          </p>
        </Container>
      </section>

      {/* RESULTADO */}
      <section className="section">
        <Container>
          <p className="text-muted">
            El resultado es una forma distinta de trabajar: decisiones más
            claras, mejor ejecución, mayor comprensión del producto y una
            actitud más profesional en barra.
          </p>

          <p className="text-muted">
            La formación no pretende cerrar procesos, sino abrir una base
            sólida sobre la que seguir creciendo.
          </p>
        </Container>
      </section>

      {/* CTA */}
      <section className="section section-alt">
        <Container>
          <p className="mb-3">
            Si crees que la formación puede aportar valor a tu equipo,
            a tu proyecto o a tu programa educativo, podemos hablar.
          </p>

          <Button as={Link} to="/contacto" variant="outline-light">
            Contactar
          </Button>
        </Container>
      </section>
    </>
  )
}