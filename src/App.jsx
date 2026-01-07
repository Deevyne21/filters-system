import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import TemplatePage from "./pages/TemplatePage";

export default function App() {
  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/template/:id" element={<TemplatePage />} />
      </Routes>
    </div>
  );
}
