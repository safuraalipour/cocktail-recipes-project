import { Routes, Route, Navigate } from "react-router-dom";
import CocktailsScreen from "./screens/CocktailsScreen";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/cocktails" replace />} />
      <Route path="/cocktails" element={<CocktailsScreen />} />
    </Routes>
  );
}
