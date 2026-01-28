import React from "react";
import "./BottomMenuBar.css";

type MenuItem = {
  id: string;
  icon: string;
  label: string;
  onPress: () => void;
};

interface BottomMenuBarProps {
  leftItems: MenuItem[];
  rightItems: MenuItem[];
  onCenterPress: () => void;
}

const BottomMenuBar: React.FC<BottomMenuBarProps> = ({
  leftItems,
  rightItems,
  onCenterPress,
}) => {
  return (
    <div className="bottom-menu-container">
      <div className="bottom-menu">
        <div className="menu-side">
          {leftItems.map((item) => (
            <button key={item.id} className="menu-item" onClick={item.onPress}>
              <img src={item.icon} alt={item.label} />
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="menu-center">
          <button className="center-button" onClick={onCenterPress}>
            +
          </button>
        </div>

        <div className="menu-side">
          {rightItems.map((item) => (
            <button key={item.id} className="menu-item" onClick={item.onPress}>
              <img src={item.icon} alt={item.label} />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BottomMenuBar;
