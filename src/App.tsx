import React, { useState } from "react";
import Splash from "./screens/Splash/Splash";
import Login from "./screens/Login/Login";
import HomeScreen from "./screens/Home/HomeScreen";

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (showSplash) {
    return <Splash onFinish={() => setShowSplash(false)} />;
  }

  if (!isAuthenticated) {
    return <Login />;
  }

  return <HomeScreen />;
};

export default App;
