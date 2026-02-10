import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./notifications.css";

interface NotificationItem {
  id: number;
  title: string;
  description: string;
  time: string;
  dateGroup: "Hoy" | "Ayer" | "Anteriores";
  type: "promo" | "order" | "system";
}

const initialNotifications: NotificationItem[] = [
  {
    id: 1,
    title: "Nueva promoción disponible",
    description: "Obtén envío gratis en pedidos mayores a RD$500.",
    time: "Hace 5 min",
    dateGroup: "Hoy",
    type: "promo",
  },
  {
    id: 2,
    title: "Pedido en camino",
    description: "Tu pedido está llegando.",
    time: "Hace 30 min",
    dateGroup: "Hoy",
    type: "order",
  },
  {
    id: 3,
    title: "Nuevo menú agregado",
    description: "Descubre nuevos tacos disponibles.",
    time: "Ayer",
    dateGroup: "Ayer",
    type: "system",
  },
];

const getIcon = (type: string) => {
  switch (type) {
    case "promo":
      return "🔥";
    case "order":
      return "🛵";
    default:
      return "🔔";
  }
};

const NotificationsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] =
    useState(initialNotifications);

  const handleBack = () => {
    navigate(-1);
  };

  const deleteNotification = (id: number) => {
    setNotifications(prev =>
      prev.filter(n => n.id !== id)
    );
  };

  const groupedNotifications = ["Hoy", "Ayer", "Anteriores"].map(group => ({
    group,
    items: notifications.filter(n => n.dateGroup === group),
  }));

  return (
    <div className="notifications-container">

      <header className="notifications-header">
        <button
          className="back-button"
          onClick={handleBack}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            strokeWidth="2"
            stroke="var(--logo-color)"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path stroke="none" d="M0 0h24v24H0z" />
            <path d="M9 13l-4 -4l4 -4m-4 4h11a4 4 0 0 1 0 8h-1" />
          </svg>
        </button>

        <h1>Notificaciones</h1>
      </header>

      {notifications.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">🔕</div>
          <h2>No tienes notificaciones</h2>
          <p>Cuando ocurra algo importante aparecerá aquí.</p>
        </div>
      )}

      {groupedNotifications.map(section =>
        section.items.length > 0 && (
          <div key={section.group}>

            <h2 className="notification-section-title">
              {section.group}
            </h2>

            <div className="notifications-list">
              {section.items.map(item => {

                let startX = 0;
                let currentX = 0;

                const onTouchStart = (
                  e: React.TouchEvent<HTMLDivElement>
                ) => {
                  startX = e.touches[0].clientX;
                };

                const onTouchMove = (
                  e: React.TouchEvent<HTMLDivElement>
                ) => {
                  currentX = e.touches[0].clientX;
                };

                const onTouchEnd = () => {
                  const diff = currentX - startX;

                  // Swipe right deletes notification
                  if (diff > 80) {
                    deleteNotification(item.id);
                  }
                };

                return (
                  <div
                    key={item.id}
                    onTouchStart={onTouchStart}
                    onTouchMove={onTouchMove}
                    onTouchEnd={onTouchEnd}
                    className="notification-card swipe-delete"
                  >
                    <div className="notification-left">
                      {getIcon(item.type)}
                    </div>

                    <div className="notification-center">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>

                    <div className="notification-right">
                      <span>{item.time}</span>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        )
      )}

    </div>
  );
};

export default NotificationsScreen;
