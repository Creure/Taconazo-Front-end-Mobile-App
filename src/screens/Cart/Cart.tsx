import React, { useState } from "react";
import "./cart.css";

interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface CartScreenProps {
  items?: CartItem[];
}

const exampleCartItems: CartItem[] = [
  {
    id: 1,
    name: "COMBONAZO (Los 4 tacos)",
    price: 800,
    quantity: 1,
    image: "/product/combonazo.png",
  },
  {
    id: 2,
    name: "TINGA DE POLLO",
    price: 200,
    quantity: 2,
    image: "/product/birria.jpg",
  },
];

const CartScreen: React.FC<CartScreenProps> = ({
  items = exampleCartItems,
}) => {
  const [showItems, setShowItems] = useState(true);
  const [addressConfirmed] = useState(
    "Av. Winston Churchill #123, Santo Domingo"
  );

  // Calculate total
  const getTotal = () => {
    return items.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
  };

  const total = getTotal();

  return (
    <div className="cart-screen modern">
      {/* Address confirmation */}
      <div className="address-bar modern-card">
        <div>
          <h3>Dirección de entrega</h3>
          <p>{addressConfirmed}</p>
        </div>

        <button className="change-address-btn">
          Cambiar
        </button>
      </div>

      {/* Header */}
      <div className="cart-header">
        <h1>Carrito</h1>
        <button
          className="toggle-items-btn"
          onClick={() => setShowItems(!showItems)}
        >
          {showItems
            ? "Ocultar artículos"
            : "Mostrar artículos"}
        </button>
      </div>

      <div className="cart-main">
        <div className="modern-card">
          {showItems && (
            <div className="cart-items">
              {items.map((item) => (
                <div key={item.id} className="modern-item">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="modern-image"
                  />

                  <div className="cart-item-center">
                    <h3>{item.name}</h3>
                    <p className="cart-price">
                      RD${item.price}
                    </p>

                    <div className="modern-qty">
                      <button className="qty-btn">
                        -
                      </button>
                      <span className="qty-number">
                        {item.quantity}
                      </span>
                      <button className="qty-btn">
                        +
                      </button>
                    </div>
                  </div>

                  <div className="cart-item-right">
                    RD$
                    {(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Summary */}
        <div className="modern-card cart-summary">
          <h2>Resumen</h2>

          <div className="summary-row">
            <span>Subtotal</span>
            <span>RD${total.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>Envío</span>
            <span>RD$0.00</span>
          </div>

          <div className="summary-total">
            <span>Total</span>
            <span>RD${total.toFixed(2)}</span>
          </div>

          <button className="primary-btn">
            Confirmar pedido
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartScreen;
