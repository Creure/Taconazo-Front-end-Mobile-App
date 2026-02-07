import React, { useState } from "react";
import "./BottomMenuBar.css";
import {
  HomeIcon,
  CartIcon,
  ProfileIcon,
  ReelsIcon,
  StoreIcon,
} from "../Icons/icons";

type MenuKey = "tienda" | "reels" | "cart" | "profile";

const BottomMenuBar: React.FC = () => {
  const [active, setActive] = useState<MenuKey>("tienda");

  const renderItem = (
    key: MenuKey,
    label: string,
    Icon: React.FC<{ active?: boolean }>
  ) => {
    const isActive = active === key;

    return (
      <button
        className={`menu-item ${isActive ? "active" : ""}`}
        onClick={() => setActive(key)}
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
       {renderItem("tienda", "Tienda", StoreIcon)}
      {renderItem("reels", "Reels", ReelsIcon)}
      {renderItem("cart", "Carrito", CartIcon)}
      {renderItem("profile", "Perfil", ProfileIcon)}
    </nav>
  );
};

export default BottomMenuBar;
