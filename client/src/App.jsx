import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Gallery from "./pages/Gallery";
import Nav from "./components/Nav";
import WebcamCapture from "./WebcamCapture";
import Home from "./pages/Home";
import Taketheselfie from "./pages/Taketheselfie";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-yellow-200">
        <Nav />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/cam" element={<Taketheselfie />} />
        </Routes>
      </div>
    </Router>
  );
}


export default App;

