import React, { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import AppRouter from "./router/AppRouter";

const App = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <BrowserRouter>
      <AppRouter
        showSplash={showSplash}
        isAuthenticated={isAuthenticated}
        onSplashFinish={() => setShowSplash(false)}
        onLoginSuccess={() => setIsAuthenticated(true)}
      />
    </BrowserRouter>
  );
};

export default App;
