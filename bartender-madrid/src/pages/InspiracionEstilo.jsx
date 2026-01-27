import { Container } from 'react-bootstrap'

export default function InspiracionEstilo() {
  return (
    <>
      {/* APERTURA */}
      <section className="section">
        <Container>
          <p className="text-muted fs-5">
            Bordón® parte de una idea sencilla: la coctelería puede y debe
            hablar el mismo lenguaje que la cocina. El producto, la reducción
            consciente y la coherencia operativa no son un resultado, sino
            el punto de partida de cada propuesta.
          </p>
        </Container>
      </section>

      {/* EL PRODUCTO COMO ORIGEN */}
      <section className="section section-alt">
        <Container>
          <p className="text-muted">
            Toda propuesta líquida nace del ingrediente. No de la técnica,
            ni del efecto visual. Trabajar desde el producto permite tomar
            decisiones más precisas, construir sabores más claros y mantener
            una coherencia real entre cocina y barra.
          </p>

          <p className="text-muted">
            Reducir ingredientes no es limitar la creatividad, sino afinarla.
            <strong> Menos elementos implican más control, más profundidad y
            más identidad</strong>. El sabor se vuelve reconocible y la
            experiencia más honesta.
          </p>
        </Container>
      </section>

      {/* DEL PLATO AL VASO */}
      <section className="section">
        <Container>
          <p className="text-muted">
            La coctelería gastronómica no se construye de forma aislada.
            Parte de la cocina, de sus técnicas, de su temporalidad y de
            su manera de entender el producto. Adaptar platos, guarniciones
            o elaboraciones al formato líquido permite extender el discurso
            culinario más allá del pase.
          </p>

          <p className="text-muted">
            La <strong>comida líquida</strong> no busca sorprender por sí
            misma. Busca continuidad. El cóctel se convierte en una extensión
            natural del menú, acompañando al comensal con coherencia y sentido.
          </p>
        </Container>
      </section>

      {/* 0-WASTE COMO HERRAMIENTA */}
      <section className="section section-alt">
        <Container>
          <p className="text-muted">
            El enfoque <strong>0-Waste</strong> nace del respeto al producto
            y de la lógica gastronómica. Aprovechar el ingrediente completo —
            pieles, pulpas, huesos o descartes— no solo reduce mermas, sino
            que amplía el campo creativo.
          </p>

          <p className="text-muted">
            Entendido así, la sostenibilidad deja de ser un mensaje y se
            convierte en una herramienta real: mejora procesos, reduce
            costes y aporta coherencia a la propuesta. No se trata de
            añadir complejidad, sino de trabajar mejor.
          </p>
        </Container>
      </section>

      {/* IDENTIDAD */}
      <section className="section">
        <Container>
          <p className="text-muted">
            Bordón® se construye desde la reducción consciente. Cartas más
            cortas, decisiones claras y procesos definidos permiten al
            equipo ejecutar con precisión y al cliente entender la propuesta
            sin esfuerzo.
          </p>

          <p className="text-muted">
            No se venden recetas aisladas, sino <strong>criterio, producto
            y experiencia</strong>. La coctelería deja de ser un complemento
            y pasa a formar parte del relato culinario global del proyecto.
          </p>
        </Container>
      </section>
    </>
  )
}