import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

export default function Footer() {
  return (
    <footer className="bg-dark-custom text-light py-4 mt-5">
      <Container>
        <Row className="align-items-center">
          <Col md={6} className="text-center text-md-start">
            <h5>TechRent — Маркетплейс аренды техники</h5>
            <p className="small text-muted mb-0">© 2026 Все права защищены.</p>
          </Col>
          <Col md={6} className="text-center text-md-end mt-3 mt-md-0">
            <span className="text-muted small">Разработано в рамках учебного портфолио</span>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}