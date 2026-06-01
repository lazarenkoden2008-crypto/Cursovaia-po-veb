import React, { useContext, useState } from 'react';
import { Card, Button, Badge } from 'react-bootstrap';
import { FaStar } from 'react-icons/fa';
import { CartContext } from '../../context/CartContext';

export default function ProductCard({ product }) {
  const { cart, addToCart } = useContext(CartContext);
  const [isHovered, setIsHovered] = useState(false);
  const isInCart = cart.some(item => item.id === product.id);

  return (
    <Card 
      className="h-100 border-0 shadow-sm position-relative overflow-hidden transition-all"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ transform: isHovered ? 'translateY(-5px)' : 'none', transition: 'all 0.3s ease' }}
    >
      <div className="position-relative">
        <Card.Img variant="top" src={product.image} style={{ height: '200px', objectFit: 'cover' }} />
        <div className="position-absolute top-0 end-0 m-2 d-flex flex-column gap-1">
          <Badge bg="light" className="text-dark d-flex align-items-center gap-1 shadow-sm">
            <FaStar className="text-warning" /> {product.rating}
          </Badge>
          {product.isHot && <Badge bg="danger" className="shadow-sm">Hot</Badge>}
        </div>

        {/* Слой с характеристиками при наведении */}
        <div className="position-absolute w-100 h-100 top-0 start-0 bg-dark bg-opacity-75 p-3 text-light d-flex flex-column justify-content-center transition-all"
             style={{ opacity: isHovered ? 1 : 0, transition: 'opacity 0.3s ease', pointerEvents: 'none' }}>
          <h6 className="border-bottom pb-1 mb-2">Характеристики:</h6>
          {Object.entries(product.specs).map(([key, value]) => (
            <div key={key} className="small d-flex justify-content-between">
              <span className="text-muted">{key}:</span> <span>{value}</span>
            </div>
          ))}
        </div>
      </div>

      <Card.Body className="d-flex flex-column">
        <Card.Title className="fs-5 fw-bold text-dark mb-1">{product.title}</Card.Title>
        <Card.Text className="text-muted small mb-3">{product.brand}</Card.Text>
        <div className="mt-auto d-flex align-items-center justify-content-between">
          <div>
            <span className="fs-5 fw-bold text-primary-custom">{product.pricePerDay} ₽</span>
            <span className="text-muted small"> / сутки</span>
          </div>
          <Button 
            onClick={() => addToCart(product)} 
            disabled={isInCart}
            variant={isInCart ? "success" : "primary"}
            className={!isInCart ? "btn-primary-custom border-0" : "border-0"}
            size="sm"
          >
            {isInCart ? "В корзине" : "Арендовать"}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}