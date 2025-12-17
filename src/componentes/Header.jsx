import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Container, Nav, Navbar, Button, Badge } from 'react-bootstrap';
import { useAuthContext } from '../context/AuthContext';
import { CarritoContext } from '../context/CarritoContext';
import logo from '../imagenes/logo.svg';
import "bootstrap-icons/font/bootstrap-icons.css";

function Header() {
  // Destructuring context values
  const { estaLogueado, logout, permiso } = useAuthContext();
  const { totalItems, vaciarCarrito } = useContext(CarritoContext);
  const navigate = useNavigate();

  // Handle logout logic
  const cerrarSesion = () => {
    navigate("/");
    vaciarCarrito();
    logout();
  };

  return (
    // 'navbar-dark' adjusts text color for dark backgrounds
    <Navbar expand="lg" className="navbar-dark sticky-top py-3">
      <Container>
        {/* Brand Logo & Name */}
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center gap-2">
          {/* Ensure logo has a transparent background for better look */}
          <img src={logo} alt="Logo" height="40" className="d-inline-block align-top" />

        </Navbar.Brand>

        {/* Mobile Toggle Button */}
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        {/* Navigation Links & Actions */}
        <Navbar.Collapse id="basic-navbar-nav">
          {/* ms-auto pushes content to the right */}
          <Nav className="ms-auto align-items-center gap-3 md:gap-4">
            
            <Nav.Link as={Link} to="/">Inicio</Nav.Link>
            <Nav.Link as={Link} to="/productos">Productos</Nav.Link>
            
            {/* Admin Link: Only visible for specific roles/logic if needed */}
            <Nav.Link as={Link} to="/administracion">Admin</Nav.Link>

            {/* Cart Icon with Badge */}
            {estaLogueado && permiso === "user" && (
              <Nav.Link as={Link} to="/carrito" className="position-relative">
                <i className="bi bi-cart4 fs-5 text-accent"></i>
                {totalItems > 0 && (
                  <Badge 
                    pill 
                    bg="success" 
                    className="position-absolute top-0 start-100 translate-middle"
                    style={{ fontSize: '0.6rem' }}
                  >
                    {totalItems}
                  </Badge>
                )}
              </Nav.Link>
            )}

            {/* Authentication Buttons */}
            {estaLogueado ? (
              <Button 
                variant="outline-light" 
                size="sm" 
                onClick={cerrarSesion}
                className="px-3 rounded-pill"
              >
                Salir <i className="bi bi-box-arrow-right ms-1"></i>
              </Button>
            ) : (
              <Button 
                variant="primary" // Uses our custom green from custom.css
                size="sm" 
                onClick={() => navigate('/ingresa')}
                className="px-4 rounded-pill text-dark fw-bold"
              >
                Ingresar
              </Button>
            )}

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
export default Header;