import React from 'react';
import { Card, Form, Accordion } from 'react-bootstrap';

export default function FilterSidebar({ filters, setFilters }) {
  const handleCategoryChange = (e) => {
    setFilters({ ...filters, category: e.target.value });
  };

  const handlePriceChange = (e) => {
    setFilters({ ...filters, maxPrice: Number(e.target.value) });
  };

  const handleSortChange = (e) => {
    setFilters({ ...filters, sortBy: e.target.value });
  };

  const FilterContent = () => (
    <Form>
      <Form.Group className="mb-3">
        <Form.Label className="fw-bold small">Сортировка</Form.Label>
        <Form.Select value={filters.sortBy} onChange={handleSortChange}>
          <option value="popular">По популярности (рейтингу)</option>
          <option value="priceAsc">Сначала дешевые</option>
          <option value="priceDesc">Сначала дорогие</option>
        </Form.Select>
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label className="fw-bold small">Категория техники</Form.Label>
        <div>
          <Form.Check type="radio" label="Все товары" name="cat" value="" checked={filters.category === ""} onChange={handleCategoryChange}/>
          <Form.Check type="radio" label="Стройинструмент" name="cat" value="build" checked={filters.category === "build"} onChange={handleCategoryChange}/>
          <Form.Check type="radio" label="Фото и видео" name="cat" value="photo" checked={filters.category === "photo"} onChange={handleCategoryChange}/>
          <Form.Check type="radio" label="Клининг" name="cat" value="cleaning" checked={filters.category === "cleaning"} onChange={handleCategoryChange}/>
        </div>
      </Form.Group>

      <Form.Group className="mb-2">
        <Form.Label className="fw-bold small d-flex justify-content-between">
          <span>Макс. стоимость:</span>
          <span className="text-primary-custom">{filters.maxPrice} ₽</span>
        </Form.Label>
        <Form.Range min={0} max={5000} step={100} value={filters.maxPrice} onChange={handlePriceChange} />
      </Form.Group>
    </Form>
  );

  return (
    <>
      {/* Десктопная версия фильтров */}
      <Card className="border-0 shadow-sm p-3 d-none d-lg-block">
        <h5 className="mb-3 fw-bold">Фильтры</h5>
        <FilterContent />
      </Card>

      {/* Мобильная адаптивная версия через Accordion */}
      <div className="d-lg-none mb-3">
        <Accordion>
          <Accordion.Item eventKey="0">
            <Accordion.Header><span className="fw-bold">Параметры фильтрации</span></Accordion.Header>
            <Accordion.Body className="bg-white">
              <FilterContent />
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>
      </div>
    </>
  );
}