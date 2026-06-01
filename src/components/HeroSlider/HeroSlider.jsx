import React from 'react';
import SliderComponent from 'react-slick';
import { Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

// Обход бага Vite + react-slick с дефолтными импортами
const Slider = SliderComponent.default || SliderComponent;

export default function HeroSlider() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false
  };

  // Строго по ТЗ пункт 3.1: «Аренда дронов», «Строительный инструмент», «Фото и видео»
  const slides = [
    {
      title: "Строительный инструмент",
      text: "Профессиональное оборудование без лишних затрат. Бери в аренду от 1 дня.",
      bg: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=1200&q=80"
    },
    {
      title: "Аренда дронов",
      text: "Топовые квадрокоптеры для съемки с воздуха под любые творческие задачи.",
      bg: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=1200&q=80"
    },
    {
      title: "Фото и видео",
      text: "Камеры и объективы мировых брендов. Тестируй технику перед покупкой.",
      bg: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&q=80"
    }
  ];

  return (
    <div className="mb-5 rounded overflow-hidden" style={{ maxHeight: '450px', width: '100%' }}>
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div key={index}>
            <div 
              style={{
                backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(${slide.bg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: '400px',
                padding: '0 10%'
              }} 
              className="text-light text-center text-md-start d-flex flex-column justify-content-center align-items-center align-items-md-start"
            >
              <h1 className="fw-bold mb-3 display-5" style={{ color: '#fff' }}>{slide.title}</h1>
              <p className="lead mb-4 col-md-8">{slide.text}</p>
              <div>
                <Button as={Link} to="/catalog" size="lg" className="btn-secondary-custom border-0 fw-bold px-4">
                  Смотреть каталог
                </Button>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}