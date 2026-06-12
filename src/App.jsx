import { HashRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import SafetyMap from "./pages/SafetyMap";
import Report from "./pages/Report";
import Emergency from "./pages/Emergency";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/safetymap" element={<SafetyMap />} />
        <Route path="/report" element={<Report />} />
        <Route path="/emergency" element={<Emergency />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </HashRouter>
  );
}

export default App;