import React, { useState } from "react";
import "./payment.css";
import AddCardSubScreen from "./AddPaymentMethod/AddPaymentMethod"
interface PaymentMethod {
  id: number;
  brand: string;
  last4: string;
  holder: string;
  expiry: string;
  primary?: boolean;
}

const PaymentMethodScreen: React.FC = () => {
  const [methods, setMethods] = useState<PaymentMethod[]>([
    {
      id: 1,
      brand: "VISA",
      last4: "4242",
      holder: "Argenis Cancu",
      expiry: "12/28",
      primary: true,
    },
  ]);

  const [showAddScreen, setShowAddScreen] = useState(false);

  const setPrimary = (id: number) => {
    setMethods(prev =>
      prev.map(m => ({
        ...m,
        primary: m.id === id,
      }))
    );
  };

  const removeMethod = (id: number) => {
    setMethods(prev => prev.filter(m => m.id !== id));
  };

  /* Add new card handler */
  const handleAddCard = (cardData: {
    brand: string;
    number: string;
    holder: string;
    expiry: string;
  }) => {
    const newMethod: PaymentMethod = {
      id: Date.now(),
      brand: cardData.brand.toUpperCase(),
      last4: cardData.number.slice(-4),
      holder: cardData.holder,
      expiry: cardData.expiry,
    };

    setMethods(prev => [...prev, newMethod]);
    setShowAddScreen(false);
  };

  if (showAddScreen) {
    return (
      <AddCardSubScreen
        onCancel={() => setShowAddScreen(false)}
        onSave={handleAddCard}
      />
    );
  }

  return (
    <div className="payment-screen">

      <header className="payment-header">
        <h1>Métodos de pago</h1>
        <p>Administra tus tarjetas y formas de pago</p>
      </header>

      <section className="payment-list">

        {methods.map(method => (
          <div
            key={method.id}
            className={`payment-item ${method.primary ? "selected" : ""}`}
            onClick={() => setPrimary(method.id)}
          >

            <div className="payment-left">
              <div className="brand-icon">💳</div>

              <div className="payment-info">
                <h3>{method.brand} •••• {method.last4}</h3>
                <span>Expira {method.expiry}</span>
              </div>
            </div>

            <div className="payment-right">

              {method.primary && (
                <span className="default-badge">
                  Predeterminado
                </span>
              )}

              <div className="payment-actions">

                <button className="edit-btn">
                  Editar
                </button>

                <button
                  className="delete-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    removeMethod(method.id);
                  }}
                >
                  Eliminar
                </button>

              </div>

            </div>

          </div>
        ))}

        <button
          className="add-payment-btn"
          onClick={() => setShowAddScreen(true)}
        >
          + Agregar nueva tarjeta
        </button>

      </section>

    </div>
  );
};

export default PaymentMethodScreen;
