import { Routes, Route, Navigate } from "react-router-dom";
import Splash from "../screens/Splash/Splash";
import Login from "../screens/Login/Login";
import StoreScreen from "../screens/Store/Store";
import MainLayout from "../Components/layouts/MainLayout";
import ProfileScreen from "../screens/Profile/Profile";
import CartScreen from "../screens/Cart/Cart";
import ReelsScreen from "../screens/Reels/Reels";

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
  if (showSplash) {
    return <Splash onFinish={onSplashFinish} />;
  }

  return (
    <Routes>

      {/* Public */}
      <Route
        path="/login"
        element={
          isAuthenticated
            ? <Navigate to="/home" replace />
            : <Login onLoginSuccess={onLoginSuccess} />
        }
      />

      {/* Protected Layout */}
      <Route
        element={
          isAuthenticated
            ? <MainLayout />
            : <Navigate to="/login" replace />
        }
      >
        <Route index element={<StoreScreen />} />
        <Route path="/home" element={<StoreScreen />} />
        <Route path="/reels" element={<ReelsScreen />} />
        <Route path="/cart" element={<CartScreen />} />
        <Route path="/profile" element={<ProfileScreen />} />
      </Route>

      {/* Fallback */}
      <Route
        path="*"
        element={
          <Navigate
            to={isAuthenticated ? "/home" : "/login"}
            replace
          />
        }
      />

    </Routes>
  );
};

export default AppRouter;
