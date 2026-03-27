import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import WasteManagement from "./pages/WasteManagement";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/waste" element={<WasteManagement />} />
      </Routes>
    </Router>
  );
}

export default App;