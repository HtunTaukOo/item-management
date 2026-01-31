import { Routes, Route, Navigate } from "react-router-dom";
import ItemPage from "./pages/ItemPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/item" />} />
      <Route path="/item" element={<ItemPage />} />
    </Routes>
  );
}

export default App;
