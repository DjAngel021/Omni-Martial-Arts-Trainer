
import { useState } from "react";
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <BrowserRouter>
      <AppRoutes
        isLoggedIn={isLoggedIn}
        onLogin={() => setIsLoggedIn(true)}
      />
    </BrowserRouter>
  );
}
