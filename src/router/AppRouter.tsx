import { Routes, Route, Navigate } from "react-router-dom";
import Splash from "../screens/Splash/Splash";
import Login from "../screens/Login/Login";
import StoreScreen from "../screens/Store/Store";
import MainLayout from "../Components/layouts/MainLayout";

interface AppRouterProps {
  isAuthenticated: boolean;
  onLoginSuccess: () => void;
  onSplashFinish: () => void;
  showSplash: boolean;
}

const AppRouter: React.FC<AppRouterProps> = ({
  isAuthenticated,
  onLoginSuccess,
  onSplashFinish,
  showSplash,
}) => {
  if (showSplash) return <Splash onFinish={onSplashFinish} />;

  return (
    <Routes>
      <Route path="/login" element={<Login onLoginSuccess={onLoginSuccess} />} />

      {/* Rutas protegidas con layout */}
      <Route element={<MainLayout />}>
        {isAuthenticated && (
          <>
            <Route path="/store" element={<StoreScreen />} />
            <Route path="/home" element={<StoreScreen />} /> 
          </>
        )}
      </Route>

      {/* default */}
      <Route
        path="*"
        element={<Navigate to={isAuthenticated ? "/home" : "/login"} replace />}
      />
    </Routes>
  );
};

export default AppRouter;
