import React, { useContext, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Row, Col, Alert, Modal, Spinner } from 'react-bootstrap';
import { CartContext } from '../context/CartContext';
import ContactForm from '../components/ContactForm/ContactForm';
import Map from '../components/Map/Map';
import QRCodeComponent from '../components/QRCode/QRCode';

export default function Contacts() {
  const { cart, clearCart } = useContext(CartContext);
  const location = useLocation();
  const navigate = useNavigate();
  
  const [showModal, setShowModal] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Извлекаем финансовые данные из Location State корзины
  const { finalTotal = 0, daysCount = 0 } = location.state || {};

  const formik = useFormik({
    initialValues: { fullName: '', phone: '', pickupPoint: '' },
    validationSchema: Yup.object({
      fullName: Yup.string().min(2, 'Минимум 2 символа').required('Обязательное поле для заполнения'),
      phone: Yup.string().required('Обязательное поле для заполнения'),
      pickupPoint: Yup.string().required('Пожалуйста, выберите точку выдачи')
    }),
    onSubmit: async (values, { setSubmitting }) => {
      setShowModal(true); // открываем лоадер отправки
      
      // Имитация асинхронного POST запроса к API
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      setSubmitting(false);
      setIsSuccess(true);
      clearCart(); // полная очистка корзины при успешной обработке
    }
  });

  const handleSelectPointFromMap = (pointId) => {
    formik.setFieldValue('pickupPoint', pointId);
  };

  if (cart.length === 0 && !isSuccess) {
    return (
      <Alert variant="danger" className="text-center my-4">
        Ошибка доступа. Для оформления заказа ваша корзина должна содержать товары.
      </Alert>
    );
  }

  return (
    <div>
      <h2 className="fw-bold mb-4">Завершение бронирования</h2>
      
      {isSuccess ? (
        <Alert variant="success" className="p-4 text-center">
          <Alert.Heading className="fw-bold">Заказ успешно оформлен!</Alert.Heading>
          <p className="mb-0">Менеджер свяжется с вами в течение 15 минут по номеру {formik.values.phone}.</p>
          <button className="btn btn-success mt-3 fw-bold" onClick={() => navigate('/')}>На главную</button>
        </Alert>
      ) : (
        <Row className="g-4">
          <Col lg={6}>
            <div className="bg-light p-3 border rounded mb-3">
              <span className="small text-muted">Сумма к оплате при получении:</span>
              <h4 className="fw-bold text-primary-custom mb-0">{finalTotal} ₽ <span className="small text-muted fs-6">За {daysCount} дней аренды</span></h4>
            </div>
            <ContactForm formik={formik} />
          </Col>
          <Col lg={6}>
            <div className="mb-4">
              <h5 className="fw-bold mb-3">Пункты выдачи на карте</h5>
              <Map onSelectPoint={handleSelectPointFromMap} />
            </div>
            <QRCodeComponent />
          </Col>
        </Row>
      )}

      {/* Модальное окно загрузки процесса отправки */}
      <Modal show={showModal && !isSuccess} backdrop="static" keyboard={false} centered size="sm">
        <Modal.Body className="text-center p-4">
          <Spinner animation="border" variant="primary" className="mb-3" />
          <h6>Регистрация брони...</h6>
          <p className="small text-muted mb-0">Сохраняем данные в системе</p>
        </Modal.Body>
      </Modal>
    </div>
  );
}