import React from "react";
import "./store.css";

interface ProductItem {
  name: string;
  price: string;
  description: string;
  image: string;
  discount?: string;
}

const products: ProductItem[] = [
  {
    name: "COMBONAZO (Los 4 tacos)",
    price: "RD$800",
    description: "Al Pastor, Sudadero, Tinga de pollo,  Birria.",
    image: "/product/combonazo.png",
    discount: "-20%",
  },
    {
    name: "SUDADERO",
    price: "RD$200",
    description:
      "Res Angus cocida en manteca de cerdo, guacamole, salsa roja (no picante), cebolla y cilantro fresco.",
    image: "/product/birria.jpg",
    discount: "-10%",
  },
  {
    name: "TINGA DE POLLO",
    price: "RD$200",
    description:
      "Pollo mechado y adobado en chipotle, guacamole, salsa roja (no picante), cebolla y cilantro fresco.",
    image: "/product/birria2.jpg",
  },
  {
    name: "AL PASTOR",
    price: "RD$200",
    description:
      "Cerdo adobado y cocinado en un trompo vertical, almíbar de piña con chipotle, guacamole, salsa roja (no picante), cebolla y cilantro fresco.",
    image: "/product/birria.jpg",
    discount: "-15%",
  },
  {
    name: "BIRRIA",
    price: "RD$250",
    description:
      "Res preparada en adobo por 6 horas a cocción lenta, guacamole, salsa roja (no picante), cebolla y cilantro fresco.",
    image: "/product/birria.jpg",
  },

];

const categories = ["🌮 Tacos", "🔥 Populares", "🥤 Bebidas", "🌯 Combos"];

const StoreScreen: React.FC = () => {
  const notificationCount = 3;

  return (
    <div className="app-background">
      <div className="app-screen">

        <div className="app-top">

          <div className="top-row">

            <div className="location-block">
              <span className="location-label">
                Entregar en
              </span>
              <span className="location-value">
                📍 Av. Tiradentes #10
              </span>
            </div>

            <div className="notification-wrapper">

              <button className="notification-btn">
                🔔
              </button>

              {notificationCount > 0 && (
                <span className="notification-badge">
                  {notificationCount}
                </span>
              )}

            </div>

          </div>

          <div className="search-box">
            <input
              type="text"
              placeholder="Buscar tacos, combos, bebidas..."
            />
          </div>

          <div className="category-scroll">
            {categories.map((cat) => (
              <button key={cat} className="category-pill">
                {cat}
              </button>
            ))}
          </div>

        </div>

        <section className="category-divider">
          <div className="category-line"></div>
          <h2 className="category-title">
            🌮 Tacos disponibles
          </h2>
          <div className="category-line"></div>
        </section>

        <section className="product-list">
          {products.map((product) => (
            <div key={product.name} className="product-card">

              <div className="product-image-wrapper">

                {product.discount && (
                  <span className="product-discount">
                    {product.discount}
                  </span>
                )}

                <img src={product.image} alt={product.name} />

                <button className="product-add-btn">
                  +
                </button>

              </div>

              <div className="product-body">

                <h2>{product.name}</h2>

                <p className="product-description">
                  {product.description}
                </p>

                <span className="product-price">
                  {product.price}
                </span>

              </div>

            </div>
          ))}
        </section>

      </div>
    </div>
  );
};

export default StoreScreen;
