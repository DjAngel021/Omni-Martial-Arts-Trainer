
import {
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import LoginPage from "../pages/LoginPage";
import PortalLayout from "../layouts/PortalLayout/PortalLayout";
import DashboardPage from "../features/dashboard/DashboardPage";

import MartialArtsPage from "../features/martial-arts/pages/MartialArtsPage";
import MartialArtPage from "../features/martial-arts/pages/MartialArtPage";
import TrainingPage from "../features/dashboard/TrainingPage";

type AppRoutesProps = {
  isLoggedIn: boolean;
  onLogin: () => void;
};

export default function AppRoutes({
  isLoggedIn,
  onLogin,
}: AppRoutesProps) {
  return (
    <Routes>
      {/* Public routes */}
      <Route
        path="/login"
        element={
          isLoggedIn ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <LoginPage onLogin={onLogin} />
          )
        }
      />

      {/* Protected portal routes */}
      <Route
        element={
          isLoggedIn ? (
            <PortalLayout />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      >
        <Route
          path="/dashboard"
          element={<DashboardPage />}
        />

        <Route
            path="/training"
            element={<TrainingPage />}
            />

        {/* Martial Arts Catalogue */}
        <Route
          path="/martial-arts"
          element={<MartialArtsPage />}
        />

        {/* Reusable individual Martial Art page */}
        <Route
          path="/martial-arts/:slug"
          element={<MartialArtPage />}
        />

        {/* Other portal routes will be added here */}
      </Route>

      {/* Unknown routes */}
      <Route
        path="*"
        element={<Navigate to="/login" replace />}
      />
    </Routes>
  );
}
