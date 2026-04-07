import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Linkedin, Github, X } from 'lucide-react';

const ContactModal = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100vw',
              height: '100vh',
              background: 'rgba(255, 255, 255, 0.4)',
              backdropFilter: 'blur(12px)',
              zIndex: 2000,
            }}
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            style={{
              position: 'fixed',
              top: '50%',
              left: '50%',
              translateX: '-50%',
              translateY: '-50%',
              width: '90%',
              maxWidth: '500px',
              backgroundColor: '#FFFFFF',
              borderRadius: '30px',
              padding: '48px',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)',
              zIndex: 2001,
              textAlign: 'center',
            }}
          >
            <button
              onClick={onClose}
              style={{
                position: 'absolute',
                top: '24px',
                right: '24px',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#666',
              }}
            >
              <X size={24} />
            </button>

            <h2 className="section-title" style={{ fontSize: '2.5rem', marginBottom: '24px' }}>Let's Connect</h2>
            <p className="project-desc" style={{ marginBottom: '40px' }}>
              I am currently open to new opportunities. Feel free to reach out via any of the platforms below!
            </p>

            <div className="social-links" style={{ display: 'flex', justifyContent: 'center', gap: '24px' }}>
              <a href="mailto:shivani@example.com" className="social-link">
                <Mail size={24} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <Linkedin size={24} />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-link">
                <Github size={24} />
              </a>
            </div>

            <div style={{ marginTop: '40px' }}>
              <p className="copyright" style={{ fontSize: '0.8rem' }}>
                &copy; {new Date().getFullYear()} Shivani. Designed with elegance.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ContactModal;
