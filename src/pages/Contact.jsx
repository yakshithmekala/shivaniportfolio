import React from 'react';
import PageTransition from '../components/PageTransition';
import { Mail, Linkedin, Github } from 'lucide-react';

const Contact = () => {
  return (
    <PageTransition>
      <section className="section" style={{ minHeight: '100vh', paddingTop: '160px', textAlign: 'center' }}>
        <div className="container">
          <h2 className="section-title">Let's Connect</h2>
          <p className="project-desc" style={{ maxWidth: '600px', margin: '0 auto 48px' }}>
            I am currently open to new opportunities. Whether you have a question, a project idea, or just want to say hello, feel free to reach out.
          </p>
          
          <div className="social-links" style={{ marginBottom: '64px' }}>
            <a href="#" className="social-link" aria-label="Email">
              <Mail size={24} />
            </a>
            <a href="#" className="social-link" aria-label="LinkedIn">
              <Linkedin size={24} />
            </a>
            <a href="#" className="social-link" aria-label="GitHub">
              <Github size={24} />
            </a>
          </div>

          <div style={{ marginTop: 'auto', paddingBottom: '24px' }}>
            <div className="copyright">
              &copy; {new Date().getFullYear()} Shivani. Designed with elegance.
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Contact;
