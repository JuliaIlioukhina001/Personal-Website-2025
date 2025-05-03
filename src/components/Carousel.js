import React, { useState } from 'react';
import './Carousel.css';

const Carousel = ({ items }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === items.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? items.length - 1 : prevIndex - 1
    );
  };

  return (
    <div className="carousel">
      <button className="carousel-button prev" onClick={prevSlide}>←</button>
      <div className="carousel-item">
        <img src={items[currentIndex].image} alt={items[currentIndex].title} />
        <div className="carousel-content">
          <h3>{items[currentIndex].title}</h3>
          <p>{items[currentIndex].description}</p>
        </div>
      </div>
      <button className="carousel-button next" onClick={nextSlide}>→</button>
    </div>
  );
};

export default Carousel; 