import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Row, Col } from 'react-bootstrap';
import { products } from '../data/products';
import FilterSidebar from '../components/FilterSidebar/FilterSidebar';
import ProductCard from '../components/ProductCard/ProductCard';

export default function Catalog() {
  const [searchParams] = useSearchParams();
  const queryCategory = searchParams.get('category') || "";

  const [filters, setFilters] = useState({
    category: queryCategory,
    maxPrice: 5000,
    sortBy: "popular"
  });

  useEffect(() => {
    setFilters(prev => ({ ...prev, category: queryCategory }));
  }, [queryCategory]);

  // Фильтрация
  const filtered = products.filter(p => {
    const matchCategory = filters.category === "" || p.category === filters.category;
    const matchPrice = p.pricePerDay <= filters.maxPrice;
    return matchCategory && matchPrice;
  });

  // Сортировка
  const sorted = [...filtered].sort((a, b) => {
    if (filters.sortBy === "priceAsc") return a.pricePerDay - b.pricePerDay;
    if (filters.sortBy === "priceDesc") return b.pricePerDay - a.pricePerDay;
    return b.rating - a.rating; // default: popular
  });

  return (
    <div>
      <h2 className="fw-bold mb-4">Каталог доступного оборудования</h2>
      <Row>
        <Col lg={3}>
          <FilterSidebar filters={filters} setFilters={setFilters} />
        </Col>
        <Col lg={9}>
          {sorted.length === 0 ? (
            <div className="text-center py-5 bg-white shadow-sm rounded">
              <p className="text-muted mb-0">По выбранным фильтрам ничего не найдено.</p>
            </div>
          ) : (
            <Row className="g-4">
              {sorted.map(product => (
                <Col sm={6} md={4} key={product.id}>
                  <ProductCard product={product} />
                </Col>
              ))}
            </Row>
          )}
        </Col>
      </Row>
    </div>
  );
}