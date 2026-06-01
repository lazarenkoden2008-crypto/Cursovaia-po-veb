import React, { useContext, useState } from 'react';
import { Row, Col, Alert, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import CartItem from '../components/CartItem/CartItem';
import DateRangePicker from '../components/DateRangePicker/DateRangePicker';

export default function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);
  const [dates, setDates] = useState([null, null]);
  const [startDate, endDate] = dates;

  // Динамический расчет дней аренды
  const calculateDays = () => {
    if (!startDate || !endDate) return 0;
    const diffTime = Math.abs(endDate - startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays === 0 ? 1 : diffDays; // минимум 1 день аренды
  };

  const daysCount = calculateDays();
  const sumPerDay = cart.reduce((total, item) => total + item.pricePerDay, 0);
  const finalTotal = sumPerDay * daysCount;

  if (cart.length === 0) {
    return (
      <div className="text-center py-5 bg-white rounded shadow-sm">
        <h4 className="text-muted">Ваша корзина пуста</h4>
        <p className="small text-muted mb-4">Выберите необходимую технику в нашем каталоге.</p>
        <Button as={Link} to="/catalog" className="btn-primary-custom border-0 fw-bold">Перейти в каталог</Button>
      </div>
    );
  }

  return (
    <div>
      <h2 className="fw-bold mb-4">Оформление аренды</h2>
      <Row className="g-4">
        <Col lg={8}>
          <h5 className="fw-bold mb-3">Выбранное оборудование:</h5>
          {cart.map(item => (
            <CartItem key={item.id} item={item} onRemove={removeFromCart} />
          ))}
        </Col>
        <Col lg={4}>
          <DateRangePicker startDate={startDate} endDate={endDate} onChange={setDates} />

          <Card className="border-0 shadow-sm p-3">
            <Card.Body>
              <h5 className="fw-bold mb-3">Детализация расчета</h5>
              <div className="d-flex justify-content-between mb-2 small">
                <span>Техники выбрано:</span> <span className="fw-bold">{cart.length} шт.</span>
              </div>
              <div className="d-flex justify-content-between mb-2 small">
                <span>За сутки:</span> <span className="fw-bold">{sumPerDay} ₽</span>
              </div>
              <div className="d-flex justify-content-between mb-3 small">
                <span>Срок аренды:</span> <span className="fw-bold">{daysCount} дн.</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-4 align-items-center">
                <span className="fw-bold fs-5">Итого:</span>
                <span className="fw-bold fs-3 text-primary-custom">{finalTotal} ₽</span>
              </div>

              {(!startDate || !endDate) ? (
                <Alert variant="warning" className="small py-2 mb-0">
                  Пожалуйста, укажите даты начала и окончания аренды для перехода к оформлению.
                </Alert>
              ) : (
                <Button 
                  as={Link} 
                  to="/contacts" 
                  state={{ daysCount, finalTotal }} // передаем финансовые стейты через Location State
                  className="w-100 btn-secondary-custom border-0 py-2 fw-bold"
                >
                  Перейти к контактам
                </Button>
              )}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}