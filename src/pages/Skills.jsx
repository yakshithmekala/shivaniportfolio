import React from 'react';
import PageTransition from '../components/PageTransition';
import { Target, Terminal, Layout, Server, Cpu, Layers } from 'lucide-react';

const SkillCard = ({ title, icon: Icon, description, tech }) => (
  <div className="skill-card" style={{
    background: 'rgba(255, 255, 255, 0.6)',
    backdropFilter: 'blur(10px)',
    borderRadius: '24px',
    padding: '32px',
    border: '1px solid rgba(255, 255, 255, 0.3)',
    boxShadow: '0 8px 32px 0 rgba(255, 179, 198, 0.2)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    height: '100%'
  }}>
    <div style={{ 
      width: '56px', 
      height: '56px', 
      borderRadius: '16px', 
      background: 'var(--color-primary-light)', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      color: 'var(--color-accent)',
      marginBottom: '24px'
    }}>
      <Icon size={28} />
    </div>
    <h3 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--color-text)' }}>{title}</h3>
    {description && (
      <p style={{ color: 'var(--color-text-light)', marginBottom: '20px', fontSize: '0.95rem', lineHeight: '1.6' }}>
        {description}
      </p>
    )}
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
      {tech.map((item, index) => (
        <span key={index} style={{
          padding: '6px 14px',
          background: 'var(--color-surface)',
          color: 'var(--color-accent)',
          borderRadius: '99px',
          fontSize: '0.85rem',
          fontWeight: '500',
          border: '1px solid var(--color-primary-medium)'
        }}>
          {item}
        </span>
      ))}
    </div>
  </div>
);

const Skills = () => {
  const skillCategories = [
    {
      title: 'Focus Areas',
      icon: Target,
      description: 'Building intelligent workflows and distributed systems thinking.',
      tech: ['AI Tooling', 'Automation Workflows', 'Product Interfaces', 'Distributed Systems']
    },
    {
      title: 'Languages',
      icon: Terminal,
      tech: ['Python', 'TypeScript', 'JavaScript', 'Rust', 'Java', 'C++']
    },
    {
      title: 'Frontend',
      icon: Layout,
      tech: ['React', 'Next.js', 'Svelte', 'HTML', 'CSS', 'GSAP Animation']
    },
    {
      title: 'Backend & Data',
      icon: Server,
      tech: ['Node.js', 'Express', 'SQL', 'MongoDB', 'REST APIs', 'Data Workflows']
    },
    {
      title: 'Tools & Platforms',
      icon: Cpu,
      tech: ['Git', 'Docker', 'Tauri', 'Vite', 'PyQt5', 'Desktop-to-Web']
    }
  ];

  return (
    <PageTransition>
      <section className="section" style={{ minHeight: '100vh', paddingTop: '120px', background: 'linear-gradient(180deg, var(--color-bg) 0%, var(--color-primary-light) 100%)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '64px' }}>
            <h2 className="section-title">Technical Expertise</h2>
            <p className="hero-desc" style={{ margin: '0 auto', maxWidth: '600px' }}>
              My toolkit is focused on modern engineering practices, blending AI, data science, and sophisticated web development.
            </p>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '32px',
            marginTop: '32px'
          }}>
            {skillCategories.map((cat, idx) => (
              <SkillCard key={idx} {...cat} />
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Skills;
