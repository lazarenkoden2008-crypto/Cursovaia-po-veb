import React from 'react';
import { Card, Button } from 'react-bootstrap';
import { FaTrashAlt } from 'react-icons/fa';

export default function CartItem({ item, onRemove }) {
  return (
    <Card className="border-0 shadow-sm p-3 mb-3">
      <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
        <div className="d-flex align-items-center gap-3">
          <img src={item.image} alt={item.title} style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: '6px' }} />
          <div>
            <h6 className="mb-1 fw-bold text-dark">{item.title}</h6>
            <span className="small text-muted">Бренд: {item.brand}</span>
          </div>
        </div>
        <div className="d-flex align-items-center gap-4">
          <span className="fs-5 fw-bold text-primary-custom">{item.pricePerDay} ₽<small className="text-muted small font-monospace"> / сут.</small></span>
          <Button variant="outline-danger" size="sm" onClick={() => onRemove(item.id)}>
            <FaTrashAlt />
          </Button>
        </div>
      </div>
    </Card>
  );
}