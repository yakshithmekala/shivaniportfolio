import React from 'react';
import PageTransition from '../components/PageTransition';
import { ChevronRight } from 'lucide-react';
import CreativeGraphic from '../components/CreativeGraphic';

const Home = ({ onContactClick }) => {
  return (
    <PageTransition>
      <section className="hero">
        <div className="hero-blob"></div>
        <div className="floral-pattern" />
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', height: '100%' }}>
          <div className="hero-content">
            <span className="hero-subtitle">AI & Data Science Enthusiast</span>
            <h1 className="hero-title">Building intelligent systems with clean design and real-world impact.</h1>
            <p className="hero-desc">
              I’m Shivani, a Computer Science student specializing in AI & Data Science. I build scalable web applications, machine learning models, and data-driven solutions that solve real-world problems.
            </p>
            <button onClick={onContactClick} className="btn btn-primary">
              Get in Touch <ChevronRight size={18} style={{ marginLeft: 8 }} />
            </button>
          </div>
          <div className="hero-image-wrapper">
             <CreativeGraphic type="hero" />
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Home;
