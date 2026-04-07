import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Flower2 } from 'lucide-react';

// Broad Color Palette (Pastels + Vibrant + Dark)
const allColors = [
  '#FFB3C6', '#FF0000', '#FF1493', '#8B0000', '#FF69B4', // Pinks/Reds
  '#4B0082', '#9370DB', '#0000FF', '#000080', '#008080', // Purples/Blues/Teals
  '#FFD700', '#D4AF37', '#FFA500', '#008000', '#2F4F4F'  // Golds/Greens/Darks
];

const HeartIcon = () => {
  const [heartColor, setHeartColor] = useState('#FFFFFF');
  const [isFilled, setIsFilled] = useState(false);
  
  const handleClick = (e) => {
    e.stopPropagation();
    const randomColor = allColors[Math.floor(Math.random() * allColors.length)];
    setHeartColor(randomColor);
    setIsFilled(true);
  };

  return (
    <motion.div 
      onClick={handleClick}
      whileHover={{ scale: 1.4, rotate: 10 }}
      whileTap={{ scale: 0.8 }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
      style={{ 
        position: 'absolute', 
        bottom: '12%', 
        left: '12%', 
        color: heartColor,
        cursor: 'pointer',
        filter: isFilled ? `drop-shadow(0 0 15px ${heartColor})` : 'none',
        transition: 'color 0.4s ease, filter 0.4s ease',
        zIndex: 20
      }}
    >
      <Heart size={36} fill={isFilled ? heartColor : 'none'} strokeWidth={isFilled ? 0 : 2} />
    </motion.div>
  );
};

const CreativeGraphic = ({ type }) => {
  if (type === 'hero') {
    return (
      <div style={{ position: 'relative', width: '100%', height: '400px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        {/* Soft Background Glow (Minimal) */}
        <div
          style={{
            position: 'absolute',
            width: '400px',
            height: '400px',
            background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 70%)',
            zIndex: 0,
            opacity: 0.2
          }}
        />

        {/* Central Graphic - The Star ONLY (No Name) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2 }}
          style={{ 
            zIndex: 10, 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center',
            color: '#FFFFFF' // Clean white star
          }}
        >
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0],
              opacity: [0.7, 1, 0.7]
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <Sparkles size={120} strokeWidth={0.8} />
          </motion.div>
        </motion.div>

        {/* Subtle Floating Hearts or Sparks (Minimal) */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={i}
            animate={{ 
              y: [0, -120], 
              opacity: [0, 0.3, 0],
              scale: [0, 0.8, 0]
            }}
            transition={{ 
              duration: 5 + i, 
              repeat: Infinity, 
              delay: i * 2 
            }}
            style={{ 
              position: 'absolute', 
              color: '#FFFFFF',
              zIndex: 1
            }}
          >
            <Sparkles size={16} />
          </motion.div>
        ))}

        {/* The Little Love Symbol - Interactive with ALL colors */}
        <HeartIcon />
      </div>
    );
  }

  if (type === 'about') {
    return (
      <div style={{ position: 'relative', width: '100%', height: '400px', padding: '20px' }}>
        <div style={{ width: '100%', height: '100%', border: '2px solid #F7E7CE', borderRadius: '40px 10px', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', background: '#FAF9F6' }}>
          <div style={{ textAlign: 'center', color: '#1A1A1A' }}>
            <Flower2 size={80} style={{ color: '#F8C8DC', marginBottom: '20px' }} />
            <div style={{ width: '40px', height: '2px', background: '#D4AF37', margin: '0 auto 15px' }} />
            <p style={{ fontStyle: 'italic', opacity: 0.8 }}>Professional & Creative</p>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default CreativeGraphic;
