import React from 'react';
import PageTransition from '../components/PageTransition';
import { ExternalLink, Code2, Stethoscope, BrainCircuit } from 'lucide-react';

const Projects = () => {
  const projectList = [
    { 
      title: "Hospital Management System", 
      cat: "Full Stack Development", 
      icon: Stethoscope,
      desc: "A robust system featuring role-based access for admins and users, facilitating patient management, appointment scheduling, and secure data handling." 
    },
    { 
      title: "FemWell - AI Women's Health", 
      cat: "AI & Data Science", 
      icon: BrainCircuit,
      desc: "An intelligent health analysis platform leveraging machine learning for personalized PCOS detection and health tracking with data-driven insights." 
    },
    { 
      title: "CNN from Scratch with NumPy", 
      cat: "Deep Learning", 
      icon: Code2,
      desc: "A foundational deep learning project implementing a Convolutional Neural Network from the ground up using only NumPy for MNIST digit classification." 
    }
  ];

  return (
    <PageTransition>
      <section className="section projects" style={{ minHeight: '100vh', paddingTop: '120px', background: 'linear-gradient(135deg, var(--color-bg) 0%, var(--color-primary-light) 100%)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 className="section-title">Selected Works</h2>
            <p className="hero-desc" style={{ margin: '0 auto', maxWidth: '600px' }}>
              Turning complex data and logical challenges into scalable, real-world solutions.
            </p>
          </div>
          
          <div className="projects-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '32px'
          }}>
            {projectList.map((p, idx) => (
              <div key={idx} className="project-card" style={{
                background: 'rgba(255, 255, 255, 0.7)',
                backdropFilter: 'blur(12px)',
                borderRadius: '32px',
                padding: '40px',
                border: '1px solid rgba(255, 255, 255, 0.4)',
                boxShadow: '0 10px 30px -10px rgba(255, 179, 198, 0.3)',
                transition: 'all 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                height: '100%',
                textAlign: 'left'
              }}>
                <div>
                  <div style={{ 
                    width: '64px', 
                    height: '64px', 
                    borderRadius: '20px', 
                    background: 'var(--color-primary-medium)', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    color: 'var(--color-accent)',
                    marginBottom: '28px'
                  }}>
                    <p.icon size={32} />
                  </div>
                  <div className="project-category" style={{ fontSize: '0.85rem', marginBottom: '12px' }}>{p.cat}</div>
                  <h3 className="project-title" style={{ fontSize: '1.75rem', marginBottom: '20px', lineHeight: '1.2' }}>{p.title}</h3>
                  <p className="project-desc" style={{ marginBottom: '32px', fontSize: '1rem', color: 'var(--color-text-light)' }}>{p.desc}</p>
                </div>
                <a href="#" className="project-link" style={{ fontSize: '0.95rem', fontWeight: '600' }}>
                  View Project <ExternalLink size={18} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Projects;
