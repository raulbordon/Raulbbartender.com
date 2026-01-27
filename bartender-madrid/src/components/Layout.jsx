import { Outlet, NavLink } from 'react-router-dom'
import { Navbar, Nav, Container } from 'react-bootstrap'
import { FaEnvelope, FaInstagram } from 'react-icons/fa'

const me = {
  name: 'Raúl Bordón',
  brand: 'Raúl Bordón · Bordón®',
  email: 'raulbbartendedr@hotmail.com',
  instagram: 'raulbbartender',
}

export default function Layout() {
  const links = [
    ['Consultoría', '/consultoria'],
    ['Formación', '/formacion'],
    ['Inspiración', '/inspiracion-estilo'],
    ['Contacto', '/contacto'],
  ]

  return (
    <div className="site-dark">
      <Navbar expand="lg" sticky="top" variant="dark" className="custom-navbar">
        <Container>
         <Navbar.Brand
  as={NavLink}
  to="/"
  className="navbar-brand-minimal d-flex align-items-center gap-2"
>
  <img
    src="https://res.cloudinary.com/dgjh5d0mq/image/upload/v1769477703/bordonR_ngxrv8.png"
    alt="Bordón"
    className="navbar-logo"
  />
</Navbar.Brand>

          <Navbar.Toggle aria-controls="main-nav" />
          <Navbar.Collapse id="main-nav">
            <Nav className="ms-auto align-items-lg-center">
              {links.map(([label, to]) => (
                <Nav.Link
                  as={NavLink}
                  to={to}
                  key={to}
                  className={`nav-link-dark ${
                    label === 'Contacto' ? 'nav-link-cta' : ''
                  }`}
                >
                  {label}
                </Nav.Link>
              ))}

              <Nav.Link
                href={`mailto:${me.email}`}
                className="nav-icon-link ms-lg-3"
                aria-label="Email"
              >
                <FaEnvelope />
              </Nav.Link>

              <Nav.Link
                href={`https://instagram.com/${me.instagram}`}
                target="_blank"
                rel="noreferrer"
                className="nav-icon-link"
                aria-label="Instagram"
              >
                <FaInstagram />
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <main>
        <Outlet />
      </main>

      <footer className="custom-footer">
        <Container className="d-flex justify-content-between small">
          <span>© {new Date().getFullYear()} {me.brand}</span>
          <span>España</span>
        </Container>
      </footer>
    </div>
  )
}