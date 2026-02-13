import { Routes, Route, Navigate } from "react-router-dom";

import Splash from "../screens/Splash/Splash";
import Login from "../screens/Login/Login";
import StoreScreen from "../screens/Store/Store";
import MainLayout from "../Components/layouts/MainLayout";
import ProfileScreen from "../screens/Profile/Profile";
import CartScreen from "../screens/Cart/Cart";
import UpdatesScreen from "../screens/updates/updates";
import NotificationsScreen from "../screens/Store/SubScreen/Notifications/Notifications";

/* Profile SubScreens */
import PersonalInfoScreen from "../screens/Profile/SubScreens/PersonalInfo/PersonalInfo";
import AddressScreen from "../screens/Profile/SubScreens/Addresses/Addresses";
import HelpScreen from "../screens/Profile/SubScreens/Help/Help";
import LegalInfoScreen from "../screens/Profile/SubScreens/Legal/LegalInfo";
import CardsScreen from "../screens/Profile/SubScreens/PaymentMethods/PaymentMethods";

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

      {/* PUBLIC */}
      <Route
        path="/login"
        element={
          isAuthenticated
            ? <Navigate to="/home" replace />
            : <Login onLoginSuccess={onLoginSuccess} />
        }
      />

      {/* PROTECTED */}
      <Route
        element={
          isAuthenticated
            ? <MainLayout />
            : <Navigate to="/login" replace />
        }
      >

        {/* HOME */}
        <Route index element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<StoreScreen />} />

        {/* GLOBAL SUBSCREENS */}
        <Route path="/notifications" element={<NotificationsScreen />} />

        {/* MAIN SECTIONS */}
        <Route path="/updates" element={<UpdatesScreen />} />
        <Route path="/cart" element={<CartScreen />} />

        {/* PROFILE */}
        <Route path="/profile" element={<ProfileScreen />} />

        {/* PROFILE SUBSCREENS */}
        <Route path="/profile/personal-info" element={<PersonalInfoScreen />} />
        <Route path="/profile/address" element={<AddressScreen />} />
        <Route path="/profile/help" element={<HelpScreen />} />
        <Route path="/profile/legal" element={<LegalInfoScreen />} />
        <Route path="/profile/payment-method" element={<CardsScreen />} />

      </Route>

      {/* FALLBACK */}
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
