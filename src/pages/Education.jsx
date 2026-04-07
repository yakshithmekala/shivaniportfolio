import React from 'react';
import PageTransition from '../components/PageTransition';
import { motion } from 'framer-motion';
import { GraduationCap, School, BookOpen } from 'lucide-react';

const EducationItem = ({ date, title, subtitle, desc, icon: Icon, index, isLast }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.1 * index, duration: 0.8, ease: "easeOut" }}
    className="education-box" 
    style={{
      background: 'rgba(255, 255, 255, 0.6)',
      backdropFilter: 'blur(24px)',
      borderRadius: '28px',
      padding: '36px',
      border: '1px solid rgba(255, 255, 255, 0.5)',
      boxShadow: '0 12px 40px rgba(255, 179, 198, 0.15)',
      marginBottom: isLast ? 0 : '24px',
      display: 'flex',
      gap: '28px',
      alignItems: 'flex-start',
      transition: 'transform 0.3s ease, box-shadow 0.3s ease'
    }}
  >
    <div style={{
      width: '60px',
      height: '60px',
      borderRadius: '20px',
      background: 'white',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--color-accent)',
      flexShrink: 0,
      boxShadow: '0 8px 16px rgba(0,0,0,0.04)'
    }}>
      <Icon size={28} />
    </div>
    <div style={{ flex: 1 }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'baseline', 
        marginBottom: '6px',
        flexWrap: 'wrap',
        gap: '12px'
      }}>
        <h3 style={{ fontSize: '1.5rem', color: 'var(--color-text)', fontWeight: '700', letterSpacing: '-0.02em' }}>{title}</h3>
        <span style={{ fontSize: '0.9rem', color: 'var(--color-accent)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px' }}>{date}</span>
      </div>
      <div style={{ 
        fontSize: '1.05rem', 
        color: 'var(--color-accent)', 
        fontWeight: '600',
        marginBottom: '14px',
        opacity: 0.9
      }}>
        {subtitle}
      </div>
      <p style={{ 
        color: 'var(--color-text-light)', 
        lineHeight: '1.7', 
        fontSize: '1rem', 
        margin: 0,
        maxWidth: '750px'
      }}>
        {desc}
      </p>
    </div>
  </motion.div>
);

const Education = () => {
  const educationList = [
    {
      date: "2023 - 2027",
      title: "B.Tech in Computer Science",
      subtitle: "KL University, Hyderabad — CGPA: 9.8",
      icon: GraduationCap,
      desc: "Specialized in Data Engineering with a focus on Artificial Intelligence and Large Language Models. Actively participating in research-oriented projects and advanced software architectures."
    },
    {
      date: "2021 - 2023",
      title: "Intermediate Education",
      subtitle: "TSBIE — Percentage: 95%",
      icon: School,
      desc: "Completed secondary education with a focus on MPC (Mathematics, Physics, Chemistry), building a solid technical and analytical foundation from foundational theory to practical application."
    },
    {
      date: "2020 - 2021",
      title: "High School",
      subtitle: "ICSE — GPA: 87%",
      icon: BookOpen,
      desc: "Developed a strong academic discipline, time management skills, and a core understanding of fundamental mathematical and scientific principles during primary schooling years."
    }
  ];

  return (
    <PageTransition>
      <section className="section" style={{ 
        minHeight: '100vh', 
        paddingTop: '120px', 
        paddingBottom: '80px',
        background: 'linear-gradient(180deg, #FFF5F7 0%, #FFE5EC 100%)',
        display: 'flex',
        alignItems: 'center',
        overflowY: 'auto'
      }}>
        <div className="container" style={{ width: '100%' }}>
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 className="section-title" style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '16px' }}>Academic Journey</h2>
            <p className="hero-desc" style={{ margin: '0 auto', maxWidth: '600px', fontSize: '1.1rem', opacity: 0.8 }}>
              Foundational knowledge and academic excellence that drive my technical curiosity.
            </p>
          </div>
          
          <div style={{ 
            maxWidth: '900px', 
            margin: '0 auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            padding: '0 20px'
          }}>
            {educationList.map((edu, idx) => (
              <EducationItem key={idx} {...edu} index={idx} isLast={idx === educationList.length - 1} />
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Education;
