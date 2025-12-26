// src/components/DNAStrand.tsx
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function DNAStrand() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleResize = () => {
      setIsVisible(window.innerWidth > 768);
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
      {/* Main DNA Helix */}
      <motion.div
        className="relative w-[600px] h-[600px] md:w-[800px] md:h-[800px]"
        animate={{ rotate: 360 }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "linear"
        }}
      >
        {/* Central Axis */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-0.5 h-full bg-gradient-to-b from-transparent via-corporate-sky/50 to-transparent" />
        </div>

        {/* DNA Strands */}
        {[...Array(36)].map((_, i) => {
          const angle = (i * 10) * (Math.PI / 180);
          const radius = 280;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          
          return (
            <React.Fragment key={i}>
              {/* Left Strand */}
              <motion.div
                className="absolute w-2 h-2 rounded-full bg-gradient-to-br from-corporate-sky to-corporate-teal shadow-glow-blue"
                style={{
                  left: `calc(50% - ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                }}
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.05,
                }}
              />
              
              {/* Right Strand */}
              <motion.div
                className="absolute w-2 h-2 rounded-full bg-gradient-to-br from-corporate-teal to-corporate-blue shadow-glow-blue"
                style={{
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                }}
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.05 + 0.5,
                }}
              />
              
              {/* Connecting Lines */}
              {i % 6 === 0 && (
                <motion.div
                  className="absolute h-0.5 bg-gradient-to-r from-corporate-sky/30 to-corporate-teal/30"
                  style={{
                    left: `calc(50% - ${x}px)`,
                    top: `calc(50% + ${y}px + 1px)`,
                    width: `${x * 2}px`,
                  }}
                  animate={{
                    opacity: [0.3, 0.6, 0.3],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 0.1,
                  }}
                />
              )}
            </React.Fragment>
          );
        })}

        {/* Outer Ring */}
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border border-corporate-sky/20 rounded-full"
          style={{ width: '580px', height: '580px' }}
          animate={{
            rotate: -360,
            scale: [1, 1.02, 1],
          }}
          transition={{
            rotate: {
              duration: 60,
              repeat: Infinity,
              ease: "linear",
            },
            scale: {
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
        />

        {/* Inner Ring */}
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 border border-corporate-teal/10 rounded-full"
          style={{ width: '500px', height: '500px' }}
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 80,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={`particle-${i}`}
            className="absolute w-1 h-1 bg-corporate-sky rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              x: [0, 10, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeInOut",
            }}
          />
        ))}
      </motion.div>

      {/* Glow Effects */}
      <div className="absolute w-[800px] h-[800px] rounded-full bg-gradient-to-r from-corporate-sky/5 via-corporate-teal/3 to-corporate-blue/5 blur-3xl" />
      <div className="absolute w-[400px] h-[400px] rounded-full bg-gradient-to-r from-corporate-sky/10 to-corporate-teal/10 blur-2xl" />
    </div>
  );
}