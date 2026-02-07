import React from "react";
import { Outlet } from "react-router-dom";
import BottomMenuBar from "../BottomMenuBar/BottomMenuBar";

const MainLayout: React.FC = () => {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      {/* Aquí se renderiza la pantalla actual */}
      <div style={{ flex: 1 }}>
        <Outlet />
      </div>

      {/* Menu siempre visible abajo */}
      <BottomMenuBar />
    </div>
  );
};

export default MainLayout;
