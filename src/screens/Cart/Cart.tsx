import React from "react";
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

const CartScreen: React.FC<CartScreenProps> = ({
  items = [],
}) => {

  const getTotal = () => {
    return items.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
  };

  const total = getTotal();

  if (items.length === 0) {
    return (
      <div className="cart-screen">

        <div className="cart-top">
          <h1>Carrito</h1>
        </div>

        <div className="cart-empty">
          <h2>Tu carrito está vacío</h2>
          <p>Agrega productos desde la tienda</p>
        </div>

      </div>
    );
  }

  return (
    <div className="cart-screen">

      <div className="cart-top">
        <h1>Carrito</h1>
      </div>

      <div className="cart-content">

        <div className="cart-items">
          {items.map((item) => (
            <div key={item.id} className="cart-item">

              <img
                src={item.image}
                alt={item.name}
                className="cart-item-image"
              />

              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <p>${item.price}</p>

                <div className="cart-quantity">
                  <button>-</button>
                  <span>{item.quantity}</span>
                  <button>+</button>
                </div>
              </div>

              <div className="cart-item-total">
                ${(item.price * item.quantity).toFixed(2)}
              </div>

            </div>
          ))}
        </div>

        <div className="cart-summary">

          <div className="cart-row">
            <span>Subtotal</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <div className="cart-row">
            <span>Envío</span>
            <span>$0.00</span>
          </div>

          <div className="cart-total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

        </div>

      </div>

      <div className="cart-checkout">
        <button>Continuar al pago</button>
      </div>

    </div>
  );
};

export default CartScreen;
