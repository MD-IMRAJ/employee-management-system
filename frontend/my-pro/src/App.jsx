import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Alldata from "./pages/Alldata";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Navbar from "./component/Navbar";
import Admin from './component/Admin';
import Footer from "./component/Footer";

function App() {
  return (
    <Router>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/alldata" element={<Alldata />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin/*"  element={<Admin />} />
      </Routes>
       <Footer/>
    </Router>
  );
}

export default App;
