import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./store.css";

interface ProductItem {
  name: string;
  price: string;
  description: string;
  image: string;
  discount?: string;
  category: string;
}

const products: ProductItem[] = [
  {
    name: "COMBONAZO (Los 4 tacos)",
    price: "RD$800",
    description: "Al Pastor, Sudadero, Tinga de pollo, Birria.",
    image: "/product/combonazo.png",
    discount: "-20%",
    category: "🌯 Combos",
  },
  {
    name: "SUDADERO",
    price: "RD$200",
    description:
      "Res Angus cocida en manteca de cerdo, guacamole, salsa roja (no picante), cebolla y cilantro fresco.",
    image: "/product/birria.jpg",
    discount: "-10%",
    category: "🌮 Tacos",
  },
  {
    name: "TINGA DE POLLO",
    price: "RD$200",
    description:
      "Pollo mechado y adobado en chipotle, guacamole, salsa roja (no picante), cebolla y cilantro fresco.",
    image: "/product/birria2.jpg",
    category: "🌮 Tacos",
  },
  {
    name: "AL PASTOR",
    price: "RD$200",
    description:
      "Cerdo adobado y cocinado en un trompo vertical, almíbar de piña con chipotle, guacamole, salsa roja (no picante), cebolla y cilantro fresco.",
    image: "/product/birria.jpg",
    discount: "-15%",
    category: "🔥 Populares",
  },
  {
    name: "BIRRIA",
    price: "RD$250",
    description:
      "Res preparada en adobo por 6 horas a cocción lenta, guacamole, salsa roja (no picante), cebolla y cilantro fresco.",
    image: "/product/birria.jpg",
    category: "🌮 Tacos",
  },
];

const categories = [
  "Todos",
  "🌮 Tacos",
  "🔥 Populares",
  "🥤 Bebidas",
  "🌯 Combos",
];

const StoreScreen: React.FC = () => {
  const notificationCount = 3;
  const navigate = useNavigate();

  const [selectedCategory, setSelectedCategory] =
    useState<string>("Todos");

  const openNotifications = () => {
    navigate("/notifications");
  };

  const goBack = () => {
    navigate(-1);
  };

  const filteredProducts =
    selectedCategory === "Todos"
      ? products
      : products.filter(
          (product) =>
            product.category === selectedCategory
        );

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
              <button
                className="notification-btn"
                onClick={openNotifications}
              >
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
              <button
                key={cat}
                className={`category-pill ${
                  selectedCategory === cat
                    ? "active"
                    : ""
                }`}
                onClick={() =>
                  setSelectedCategory(cat)
                }
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <section className="category-divider">
          <div className="category-line"></div>
          <h2 className="category-title">
            🌮 Productos disponibles
          </h2>
          <div className="category-line"></div>
        </section>

        <section className="product-list">
          {filteredProducts.map((product) => (
            <div
              key={product.name}
              className="product-card"
            >
              <div className="product-image-wrapper">
                {product.discount && (
                  <span className="product-discount">
                    {product.discount}
                  </span>
                )}

                <img
                  src={product.image}
                  alt={product.name}
                />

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

        <div className="subscreen-back-wrapper">
          <button
            className="subscreen-back-btn"
            onClick={goBack}
          >
            Volver
          </button>
        </div>
      </div>
    </div>
  );
};

export default StoreScreen;
