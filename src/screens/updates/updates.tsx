import React from "react";
import "./updates.css";

interface UpdateItem {
  id: number;
  type: "banner" | "promo" | "news";
  title: string;
  description?: string;
  image: string;
  badge?: string;
}

const updates: UpdateItem[] = [
  {
    id: 1,
    type: "banner",
    title: "🔥 Nuevos tacos premium disponibles",
    image: "/product/combonazo.png",
    badge: "Nuevo menú",
  },
  {
    id: 2,
    type: "promo",
    title: "Promo 2x1 Sudadero",
    description: "Solo por hoy en pedidos desde la app",
    image: "/product/birria.jpg",
    badge: "Oferta",
  },
  {
    id: 3,
    type: "news",
    title: "🚀 Nueva versión de la app",
    description: "Ahora pedidos más rápidos y seguimiento mejorado",
    image: "/product/birria2.jpg",
  },
  {
    id: 4,
    type: "promo",
    title: "Combo familiar con descuento",
    description: "Ideal para compartir entre panas",
    image: "/product/combonazo.png",
    badge: "Popular",
  },
];

const UpdatesScreen: React.FC = () => {
  return (
    <div className="updates-screen-pro">

      <header className="updates-header-pro">
        <h1>Actualizaciones</h1>
        <p>Promociones, nuevos menús y anuncios de Taconazo</p>
      </header>

      <div className="updates-feed-pro">
        {updates.map((item) => {

          if (item.type === "banner") {
            return (
              <div key={item.id} className="update-banner">
                <img src={item.image} alt={item.title} />
                <div className="banner-overlay">
                  {item.badge && (
                    <span className="badge">{item.badge}</span>
                  )}
                  <h2>{item.title}</h2>
                </div>
              </div>
            );
          }

          if (item.type === "promo") {
            return (
              <div key={item.id} className="update-promo-card">

                <img
                  src={item.image}
                  alt={item.title}
                  className="promo-image"
                />

                <div className="promo-body">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <div className="promo-footer">
                    {item.badge && (
                      <span className="badge small">
                        {item.badge}
                      </span>
                    )}
                    <button>Ver promo</button>
                  </div>
                </div>

              </div>
            );
          }

          return (
            <div key={item.id} className="update-news-row">
              <img src={item.image} alt={item.title} />
              <div>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};

export default UpdatesScreen;
