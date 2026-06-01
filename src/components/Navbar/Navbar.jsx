import React, { useContext } from 'react';
import { Navbar, Nav, Container, Badge } from 'react-bootstrap';
import { Link, NavLink } from 'react-router-dom';
import { FaShoppingCart, FaTools } from 'react-icons/fa';
import { CartContext } from '../../context/CartContext';

export default function NavigationBar() {
  const { cart } = useContext(CartContext);

  return (
    <Navbar expand="lg" variant="dark" className="bg-dark-custom sticky-top py-3">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold d-flex align-items-center">
          <FaTools className="me-2 text-primary-custom" /> TechRent
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto me-4">
            <Nav.Link as={NavLink} to="/">Главная</Nav.Link>
            <Nav.Link as={NavLink} to="/catalog">Каталог</Nav.Link>
            <Nav.Link as={NavLink} to="/contacts">Контакты</Nav.Link>
          </Nav>
          <Nav>
            <Nav.Link as={Link} to="/cart" className="position-relative d-flex align-items-center">
              <FaShoppingCart size={22} className="text-light" />
              {cart.length > 0 && (
                <Badge pill bg="danger" className="position-absolute top-0 start-100 translate-middle" style={{fontSize: '0.7rem'}}>
                  {cart.length}
                </Badge>
              )}
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}