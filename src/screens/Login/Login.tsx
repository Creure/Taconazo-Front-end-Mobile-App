import React, { useEffect, useState } from "react";
import "./login.css";

const Login: React.FC = () => {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="login-container">
      {/* Theme toggle */}
      <button className="theme-toggle" onClick={toggleTheme}>
        {theme === "dark" ? "Modo claro" : "Modo oscuro"}
      </button>

      {/* Header */}
      <div className="login-header">
        <img src="/logo.png" alt="Taconazo logo" className="login-logo" />
        <h1 className="login-title">Taconazo</h1>
        <p className="login-subtitle">Pide tus tacos favoritos en minutos</p>
      </div>

      {/* Form */}
      <form className="login-form">
        <input
          type="email"
          placeholder="Correo electrónico"
          className="login-input"
        />

        <input
          type="password"
          placeholder="Contraseña"
          className="login-input"
        />

        <button type="submit" className="login-button">
          Iniciar sesión
        </button>
      </form>

      {/* Divider */}
      <div className="login-divider">
        <span>o continúa con</span>
      </div>

      {/* Social login */}
      <div className="login-social">
        <button className="social-button google">
          <span className="icon">{/* Google icon */}</span>
          Continuar con Google
        </button>

        <button className="social-button apple">
          <span className="icon">{/* Apple icon */}</span>
          Continuar con Apple
        </button>
      </div>

      {/* Footer */}
      <div className="login-footer">
        <p>
          ¿No tienes cuenta? <span>Regístrate</span>
        </p>
        <p className="forgot-password">¿Olvidaste tu contraseña?</p>
      </div>
    </div>
  );
};

export default Login;
