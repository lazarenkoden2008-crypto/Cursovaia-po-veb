import React from 'react';
import { Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="text-center py-5 mt-5">
      <h1 className="display-1 fw-bold text-muted font-monospace">404</h1>
      <h3 className="fw-bold mb-3">Страница не найдена</h3>
      <p className="text-muted mb-4">Запрашиваемый вами адрес не существует или был перемещен.</p>
      <Button as={Link} to="/" className="btn-primary-custom border-0 fw-bold px-4">Вернуться на главную</Button>
    </div>
  );
}