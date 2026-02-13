import React, { useState } from "react";
import "./legal.css";

interface LegalItem {
  id: number;
  title: string;
  content: string;
}

const legalItems: LegalItem[] = [
  {
    id: 1,
    title: "Términos y condiciones",
    content:
      "Al utilizar Taconazo aceptas nuestras condiciones de uso, políticas de servicio y normas de la plataforma.",
  },
  {
    id: 2,
    title: "Política de privacidad",
    content:
      "Protegemos tu información personal y la usamos únicamente para mejorar tu experiencia dentro de la aplicación.",
  },
  {
    id: 3,
    title: "Política de pagos",
    content:
      "Todos los pagos se procesan de forma segura mediante proveedores certificados y cifrado avanzado.",
  },
  {
    id: 4,
    title: "Política de cancelaciones",
    content:
      "Los pedidos pueden cancelarse antes de su preparación. Una vez iniciada la preparación aplican restricciones.",
  },
];

const LegalInfoScreen: React.FC = () => {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleItem = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="legal-screen">

      <header className="legal-header">
        <h1>Información legal</h1>
        <p>Documentos importantes sobre el uso de la aplicación</p>
      </header>

      <div className="legal-list">
        {legalItems.map((item) => (
          <div
            key={item.id}
            className={`legal-card ${
              openId === item.id ? "open" : ""
            }`}
            onClick={() => toggleItem(item.id)}
          >
            <div className="legal-card-header">
              <span>{item.title}</span>
              <span className="legal-arrow">
                {openId === item.id ? "−" : "+"}
              </span>
            </div>

            {openId === item.id && (
              <div className="legal-content">
                {item.content}
              </div>
            )}
          </div>
        ))}
      </div>

    </div>
  );
};

export default LegalInfoScreen;
