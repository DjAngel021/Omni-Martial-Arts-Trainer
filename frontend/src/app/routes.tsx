import {
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import LoginPage from "../pages/LoginPage";
import PortalLayout from "../layouts/PortalLayout/PortalLayout";

type AppRoutesProps = {
  isLoggedIn: boolean;
  onLogin: () => void;
};

function DashboardPage() {
  return (
    <main style={{ padding: "40px", color: "#f4f0e8" }}>
      <h1>Training Dashboard</h1>
      <p>Welcome to your martial arts training journey.</p>
    </main>
  );
}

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

        {/* Add ProfilePage, TrainingPage, and other portal routes here. */}
      </Route>

      {/* Unknown routes */}
      <Route
        path="*"
        element={<Navigate to="/login" replace />}
      />
    </Routes>
  );
}
