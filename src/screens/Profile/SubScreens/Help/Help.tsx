import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./help.css";

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "¿Cómo hago un pedido?",
    answer: "Selecciona tus productos, agrégalos al carrito y confirma tu orden."
  },
  {
    question: "¿Cómo agrego una dirección?",
    answer: "Ve a Perfil → Direcciones y agrega una nueva dirección."
  },
  {
    question: "¿Qué hago si mi pedido llega tarde?",
    answer: "Puedes contactar soporte desde esta misma pantalla."
  },
  {
    question: "¿Cómo cancelo un pedido?",
    answer: "Solo puedes cancelar antes de que el restaurante lo prepare."
  }
];

const HelpScreen: React.FC = () => {
  const navigate = useNavigate();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="help-screen">

      <header className="help-header">
        <button
          className="back-btn"
          onClick={() => navigate(-1)}
        >
          ←
        </button>

        <h1>Ayuda</h1>
      </header>

      <section className="help-support">

        <div className="support-card">
          <h3>Soporte en vivo</h3>
          <p>Habla directamente con nuestro equipo de soporte.</p>
          <button className="support-btn">
            Contactar soporte
          </button>
        </div>

        <div className="support-card">
          <h3>Reportar un problema</h3>
          <p>Reporta inconvenientes con pedidos o pagos.</p>
          <button className="support-btn secondary">
            Reportar ahora
          </button>
        </div>

      </section>

      <section className="faq-section">
        <h2>Preguntas frecuentes</h2>

        {faqData.map((item, index) => (
          <div
            key={index}
            className={`faq-item ${openIndex === index ? "open" : ""}`}
          >
            <button
              className="faq-question"
              onClick={() => toggleFAQ(index)}
            >
              <span>{item.question}</span>
              <span className="arrow">
                {openIndex === index ? "−" : "+"}
              </span>
            </button>

            {openIndex === index && (
              <div className="faq-answer">
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </section>

    </div>
  );
};

export default HelpScreen;
