import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { Row, Col, Form } from 'react-bootstrap';

export default function DateRangePicker({ startDate, endDate, onChange }) {
  return (
    <Form className="bg-white shadow-sm rounded p-3 mb-4">
      <h6 className="fw-bold mb-3">Укажите период аренды:</h6>
      <Row className="g-2">
        <Col sm={6}>
          <Form.Label className="small text-muted mb-1">Дата начала</Form.Label>
          <DatePicker
            selected={startDate}
            onChange={(date) => onChange([date, endDate])}
            selectsStart
            startDate={startDate}
            endDate={endDate}
            minDate={new Date()}
            className="form-control"
            dateFormat="dd.MM.yyyy"
            placeholderText="Выберите дату"
          />
        </Col>
        <Col sm={6}>
          <Form.Label className="small text-muted mb-1">Дата окончания</Form.Label>
          <DatePicker
            selected={endDate}
            onChange={(date) => onChange([startDate, date])}
            selectsEnd
            startDate={startDate}
            endDate={endDate}
            minDate={startDate || new Date()}
            className="form-control"
            dateFormat="dd.MM.yyyy"
            placeholderText="Выберите дату"
          />
        </Col>
      </Row>
    </Form>
  );
}