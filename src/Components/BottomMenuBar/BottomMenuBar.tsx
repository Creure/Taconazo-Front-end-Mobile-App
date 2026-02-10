import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./BottomMenuBar.css";
import {
  CartIcon,
  ProfileIcon,
  NewsIcon,
  StoreIcon,
} from "../Icons/icons";

const BottomMenuBar: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const renderItem = (
    path: string,
    label: string,
    Icon: React.FC<{ active?: boolean }>
  ) => {
    const isActive = location.pathname === path;

    return (
      <button
        className={`menu-item ${isActive ? "active" : ""}`}
        onClick={() => navigate(path)}
      >
        {isActive ? (
          <div className="floating-icon">
            <Icon active />
          </div>
        ) : (
          <>
            <Icon />
            <span>{label}</span>
          </>
        )}
      </button>
    );
  };

  return (
    <nav className="bottom-menu-bar">
      {renderItem("/home", "Tienda", StoreIcon)}
      {renderItem("/cart", "Carrito", CartIcon)}
      {renderItem("/updates", "Novedades", NewsIcon)}
      {renderItem("/profile", "Perfil", ProfileIcon)}
    </nav>

  );
};

export default BottomMenuBar;
