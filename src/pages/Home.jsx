import React from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider/HeroSlider';
import ProductCard from '../components/ProductCard/ProductCard';
import { products } from '../data/products';
import { FaTruck, FaClock, FaShieldAlt, FaHeadset, FaHammer, FaLeaf, FaCamera, FaLaptop, FaCar, FaBolt } from 'react-icons/fa';

export default function Home() {
  const navigate = useNavigate();
  const hotOffers = products.filter(p => p.isHot);

  const handleCategoryClick = (categoryCode) => {
    navigate(`/catalog?category=${categoryCode}`);
  };

  return (
    <div>
      <HeroSlider />

      {/* 3.2 Блок преимуществ (Строго 4 карточки по ТЗ) */}
      <h3 className="fw-bold mb-4">Наши преимущества</h3>
      <Row className="mb-5 g-3">
        {[
          { icon: <FaClock size={28} />, title: "Залог под тариф", desc: "Гибкие и прозрачные условия обеспечения для постоянных клиентов." },
          { icon: <FaTruck size={28} />, title: "Доставка курьером", desc: "Привезем исправное оборудование прямо к вам на объект в день заказа." },
          { icon: <FaShieldAlt size={28} />, title: "Страхование техники", desc: "Все оборудование застраховано от непредвиденных поломок на объекте." },
          { icon: <FaHeadset size={28} />, title: "24/7 поддержка", desc: "Выделенная линия технической помощи работает круглосуточно." }
        ].map((item, index) => (
          <Col sm={6} lg={3} key={index}>
            <Card className="border-0 shadow-sm p-2 h-100 text-center text-md-start">
              <Card.Body>
                <div className="text-primary-custom mb-3">{item.icon}</div>
                <Card.Title className="fw-bold fs-5">{item.title}</Card.Title>
                <Card.Text className="small text-muted">{item.desc}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* 3.3 Популярные категории (Строго 6 категорий по ТЗ) */}
      <h3 className="fw-bold mb-4">Популярные категории</h3>
      <Row className="mb-5 g-3">
        {[
          { code: "build", title: "Стройка", icon: <FaHammer size={24} /> },
          { code: "garden", title: "Сад", icon: <FaLeaf size={24} /> },
          { code: "photo", title: "Фото", icon: <FaCamera size={24} /> },
          { code: "it", title: "IT", icon: <FaLaptop size={24} /> },
          { code: "transport", title: "Транспорт", icon: <FaCar size={24} /> },
          { code: "generators", title: "Генераторы", icon: <FaBolt size={24} /> }
        ].map((cat) => (
          <Col xs={6} md={4} lg={2} key={cat.code}>
            <Card 
              className="border-0 shadow-sm text-center py-4 h-100" 
              style={{ cursor: 'pointer', transition: 'all 0.2s' }}
              onClick={() => handleCategoryClick(cat.code)}
              onMouseEnter={(e) => e.currentTarget.classList.add('shadow')}
              onMouseLeave={(e) => e.currentTarget.classList.remove('shadow')}
            >
              <Card.Body className="d-flex flex-column align-items-center justify-content-center">
                <div className="text-primary-custom mb-2">{cat.icon}</div>
                <Card.Title className="fw-bold mb-0 fs-6">{cat.title}</Card.Title>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* 3.4 Горячие предложения */}
      <h3 className="fw-bold mb-4">Горячие предложения</h3>
      <Row className="g-4">
        {hotOffers.map(product => (
          <Col sm={6} md={4} lg={3} key={product.id}>
            <ProductCard product={product} />
          </Col>
        ))}
      </Row>
    </div>
  );
}