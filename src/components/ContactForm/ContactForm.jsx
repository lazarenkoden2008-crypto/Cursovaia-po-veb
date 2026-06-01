import React from 'react';
import { Form, Button, Row, Col } from 'react-bootstrap';

export default function ContactForm({ formik }) {
  return (
    <Form onSubmit={formik.handleSubmit} className="bg-white p-4 shadow-sm rounded">
      <h5 className="fw-bold mb-4">Данные получателя</h5>
      
      <Form.Group className="mb-3">
        <Form.Label className="small fw-bold">ФИО клиента</Form.Label>
        <Form.Control
          type="text"
          name="fullName"
          placeholder="Иванов Иван Иванович"
          value={formik.values.fullName}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          isInvalid={formik.touched.fullName && !!formik.errors.fullName}
        />
        <Form.Control.Feedback type="invalid">{formik.errors.fullName}</Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label className="small fw-bold">Контактный телефон</Form.Label>
        <Form.Control
          type="text"
          name="phone"
          placeholder="+7 (999) 123-4567"
          value={formik.values.phone}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          isInvalid={formik.touched.phone && !!formik.errors.phone}
        />
        <Form.Control.Feedback type="invalid">{formik.errors.phone}</Form.Control.Feedback>
      </Form.Group>

      <Form.Group className="mb-4">
        <Form.Label className="small fw-bold">Пункт выдачи заказа</Form.Label>
        <Form.Select
          name="pickupPoint"
          value={formik.values.pickupPoint}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          isInvalid={formik.touched.pickupPoint && !!formik.errors.pickupPoint}
        >
          <option value="">-- Выберите точку выдачи --</option>
          <option value="point_center">Центральный склад (ул. Ленина, д. 10)</option>
          <option value="point_north">Северный филиал (пр. Мира, д. 45)</option>
          <option value="point_south">Южный пункт (ул. Гагарина, д. 89)</option>
        </Form.Select>
        <Form.Control.Feedback type="invalid">{formik.errors.pickupPoint}</Form.Control.Feedback>
        <Form.Text className="text-muted">Можно кликнуть на маркер на карте справа для автовыбора.</Form.Text>
      </Form.Group>

      <Button type="submit" disabled={formik.isSubmitting} className="w-100 btn-secondary-custom border-0 py-2 fw-bold">
        {formik.isSubmitting ? 'Отправка заказа...' : 'Подтвердить аренду'}
      </Button>
    </Form>
  );
}