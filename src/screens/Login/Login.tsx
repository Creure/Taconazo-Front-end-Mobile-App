import React from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";
type LoginProps = {
  onLoginSuccess: () => void;
};

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const navigate = useNavigate();

  const handleLogin = () => {
    onLoginSuccess();
    navigate("/home", { replace: true });
  };
  return (
    <div className="login-container">
      {/* Top image */}
      <div className="login-image-wrapper">
        <img
          src="/images/login-food.jpg"
          alt="Tacos Taconazo"
          className="login-image"
        />

        {/* Logo overlay */}
        <div className="login-logo-overlay">
          <img src="/logo.png" alt="Taconazo logo" className="login-logo" />
        </div>
      </div>

      {/* Content */}
      <div className="login-content">
        <h1 className="login-title">Bienvenido a Taconazo</h1>
        <p className="login-subtitle">
          Inicia sesión para pedir tus tacos favoritos
        </p>

        {/* Social buttons */}
        <div className="login-social">
          <button className="social-button google" onClick={handleLogin}>
            <svg width="20" height="20" viewBox="0 0 48 48">
              <path
                fill="#EA4335"
                d="M24 9.5c3.54 0 6.73 1.23 9.23 3.25l6.9-6.9C35.87 2.34 30.3 0 24 0 14.62 0 6.51 5.38 2.56 13.22l8.02 6.23C12.36 13.15 17.7 9.5 24 9.5z"
              />
              <path
                fill="#4285F4"
                d="M46.5 24c0-1.64-.15-3.22-.43-4.75H24v9h12.7c-.55 2.96-2.2 5.46-4.7 7.13l7.18 5.58C43.43 36.9 46.5 30.96 46.5 24z"
              />
              <path
                fill="#FBBC05"
                d="M10.58 28.45c-.48-1.45-.76-2.99-.76-4.45s.27-3 .76-4.45l-8.02-6.23C.92 16.46 0 20.12 0 24s.92 7.54 2.56 10.68l8.02-6.23z"
              />
              <path
                fill="#34A853"
                d="M24 48c6.3 0 11.57-2.08 15.43-5.64l-7.18-5.58c-2 1.34-4.56 2.13-8.25 2.13-6.3 0-11.64-3.65-13.42-8.95l-8.02 6.23C6.51 42.62 14.62 48 24 48z"
              />
            </svg>
            Continuar con Google
          </button>

          <button className="social-button facebook">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
              <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.326v21.348C0 23.403.597 24 1.326 24h11.495v-9.294H9.691v-3.622h3.13V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.31h3.587l-.467 3.622h-3.12V24h6.116C23.403 24 24 23.403 24 22.674V1.326C24 .597 23.403 0 22.675 0z" />
            </svg>
            Continuar con Facebook
          </button>
        </div>
      </div>

      {/* ✅ Footer */}
      <footer className="login-footer">
        © {new Date().getFullYear()} Taconazo
      </footer>
    </div>
  );
};

export default Login;
