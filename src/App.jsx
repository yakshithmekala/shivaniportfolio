import React, { useEffect, useRef, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Education from './pages/Education';
import ContactModal from './components/ContactModal';

const PAGES = ['/', '/about', '/skills', '/projects', '/education'];

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const scrolling = useRef(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    const handleScroll = (e) => {
      if (scrolling.current || isContactOpen) return;
      
      const currentIdx = PAGES.indexOf(location.pathname);
      if (currentIdx === -1) return;

      if (e.deltaY > 50) {
        if (currentIdx < PAGES.length - 1) {
          scrolling.current = true;
          navigate(PAGES[currentIdx + 1]);
          setTimeout(() => { scrolling.current = false; }, 1000);
        }
      } else if (e.deltaY < -50) {
        if (currentIdx > 0) {
          scrolling.current = true;
          navigate(PAGES[currentIdx - 1]);
          setTimeout(() => { scrolling.current = false; }, 1000);
        }
      }
    };

    window.addEventListener('wheel', handleScroll, { passive: false });
    return () => window.removeEventListener('wheel', handleScroll);
  }, [location.pathname, navigate, isContactOpen]);

  return (
    <div className="app-container" style={{ position: 'relative', width: '100%', minHeight: '100vh', overflowX: 'hidden' }}>
      <Navbar onContactClick={() => setIsContactOpen(true)} />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home onContactClick={() => setIsContactOpen(true)} />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/education" element={<Education />} />
        </Routes>
      </AnimatePresence>
    </div>
  );
}

const AppWrapper = () => (
  <Router>
    <App />
  </Router>
);

export default AppWrapper;
