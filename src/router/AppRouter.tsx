import { Routes, Route, Navigate } from "react-router-dom";
import Splash from "../screens/Splash/Splash";
import Login from "../screens/Login/Login";
import StoreScreen from "../screens/Store/Store";
import MainLayout from "../Components/layouts/MainLayout";
import ProfileScreen from "../screens/Profile/Profile";
import CartScreen from "../screens/Cart/Cart";
import UpdatesScreen from "../screens/updates/updates";
import NotificationsScreen from "../screens/Store/SubScreen/Notifications/Notifications";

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
  // Splash screen flow
  if (showSplash) {
    return <Splash onFinish={onSplashFinish} />;
  }

  return (
    <Routes>
      {/* Public route */}
      <Route
        path="/login"
        element={
          isAuthenticated ? (
            <Navigate to="/home" replace />
          ) : (
            <Login onLoginSuccess={onLoginSuccess} />
          )
        }
      />

      {/* Protected routes inside layout */}
      <Route
        element={
          isAuthenticated ? (
            <MainLayout />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      >
        {/* Store */}
        <Route index element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<StoreScreen />} />

        {/* SubScreens */}
        <Route path="/notifications" element={<NotificationsScreen />} />

        {/* Main sections */}
        <Route path="/updates" element={<UpdatesScreen />} />
        <Route path="/cart" element={<CartScreen />} />
        <Route path="/profile" element={<ProfileScreen />} />
      </Route>

      {/* Fallback route */}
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
