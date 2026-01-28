import React, { useState } from "react";
import "./splash.css";

interface SplashProps {
  onFinish: () => void;
}

const slides = [
  {
    image: "/images/taconazo_1.jpg",
    title: "Los mejores tacos",
    description: "Descubre tacos increíbles cerca de ti",
  },
  {
    image: "/images/taconazo_2.jpg",
    title: "Entrega rápida",
    description: "Calientes y recién hechos hasta tu puerta",
  },
  {
    image: "/images/taconazo_3.jpg",
    title: "Pide en segundos",
    description: "Ordena fácil, rápido y seguro",
  },
];

const Splash: React.FC<SplashProps> = ({ onFinish }) => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    if (current < slides.length - 1) {
      setCurrent(current + 1);
    } else {
      onFinish();
    }
  };

  return (
    <div className="splash-container">
      <div
        className="splash-slide"
        style={{ backgroundImage: `url(${slides[current].image})` }}
      >
        <div className="splash-overlay">
          <h1>{slides[current].title}</h1>
          <p>{slides[current].description}</p>

          {/* Dots */}
          <div className="splash-dots">
            {slides.map((_, index) => (
              <span
                key={index}
                className={`dot ${index === current ? "active" : ""}`}
              />
            ))}
          </div>

          {/* Button */}
          <button className="splash-button" onClick={nextSlide}>
            {current === slides.length - 1 ? "Empezar" : "Siguiente"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Splash;
