import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Education from "./pages/Education";
import Contact from "./pages/Contact";
import Leftsidebar from "./layout/Leftsidebar";
import Rightsidebar from "./layout/Rightsidebar";


export default function App() {
  const location = useLocation();

  return (
    <div className="flex">
      <Leftsidebar />
      <div id="content" className="left-sidebar flex justify-center p-6">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/education" element={<Education />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </AnimatePresence>
      </div>
      <Rightsidebar/>
    </div>
  );
}