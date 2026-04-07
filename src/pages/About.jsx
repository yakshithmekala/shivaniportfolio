import React from 'react';
import PageTransition from '../components/PageTransition';

const About = () => {
  return (
    <PageTransition>
      <section className="section about" style={{ minHeight: '100vh', paddingTop: '120px', position: 'relative' }}>
        <div className="floral-pattern" />
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-grid">
            <div className="about-image-container">
              <div style={{
                position: 'relative',
                borderRadius: '40px',
                overflow: 'hidden',
                boxShadow: '0 20px 40px rgba(255, 179, 198, 0.4)',
                border: '8px solid white',
                transform: 'rotate(-2deg)',
                transition: 'transform 0.3s ease'
              }}>
                <img 
                  src="/shivani.jpg" 
                  alt="Shivani" 
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block',
                    objectFit: 'cover'
                  }} 
                />
              </div>
            </div>
            <div className="about-content">
              <h3>A passionate AI & software developer with a creative edge.</h3>
              <p>
                Hello! I'm Shivani, a Computer Science Engineering student at KL University with a strong focus on Artificial Intelligence, Data Science, and full-stack development. I enjoy building intelligent systems that combine data-driven insights with user-friendly design.
              </p>
              <p>
                I have worked on projects like a Hospital Management System with role-based access, an AI-powered PCOS detection system, and machine learning models for real-world predictions. I am experienced in Python, Java, React, Flask, and databases like MongoDB and MySQL.
              </p>
              <p>
                With a CGPA of 9.8 and over 500+ coding problems solved, I continuously strive to improve my problem-solving skills. I have also secured a top rank in competitive coding contests and earned certifications in RPA and MongoDB development.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default About;
