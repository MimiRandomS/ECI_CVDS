import { Routes, Route, Navigate } from "react-router-dom";
import App from "../pages/App/App";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/App" replace />} />
      <Route path="App" element={<App />} />
    </Routes>
  );
}

export default AppRoutes;
