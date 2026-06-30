import React from 'react';
import { motion } from 'framer-motion';

// Komponen pembantu untuk animasi teks per huruf yang elegan
const AnimatedTitle = ({ text }) => {
  const transition = { duration: 1.4, ease: [0.6, 0.01, -0.05, 0.9] };
  
  return (
    <motion.h1 
      className="font-serif text-7xl md:text-8xl lg:text-[10rem] font-light text-charcoal leading-none tracking-tight"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 1 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.08, delayChildren: 0.3 },
        },
      }}
    >
      {text.split('').map((char, index) => (
        <motion.span
          key={index}
          variants={{
            hidden: { y: "110%", opacity: 0, rotateY: 15 },
            visible: { y: 0, opacity: 1, rotateY: 0, transition }
          }}
          className="inline-block origin-bottom"
          style={{ transformStyle: "preserve-3d" }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.h1>
  );
};

export default function Hero() {
  const transition = { duration: 1.4, ease: [0.6, 0.01, -0.05, 0.9] };

  return (
    // Menghapus bg-pearl agar gradasi global dari index.css terlihat
    <section className="h-screen flex flex-col justify-between p-8 md:p-12 lg:p-16 relative overflow-hidden">
      
      {/* Latar Belakang Ambient (Vibrant & Breathing) yang sudah digabung */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
          rotate: [0, 90, 0] 
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-rose-gold/20 blur-[100px] pointer-events-none"
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear", delay: 1 }}
        className="absolute bottom-[-10%] right-[-10%] w-[70vw] h-[70vw] rounded-full bg-gold/15 blur-[120px] pointer-events-none"
      />

      {/* Header Eksklusif */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, ...transition }}
        className="flex justify-between items-center text-[10px] md:text-xs tracking-[0.3em] uppercase relative z-10 text-charcoal/70"
      >
        <span className="w-1/3 text-left">Chapter I</span>
        <motion.span 
          whileHover={{ scale: 1.05 }}
          className="w-1/3 text-center font-serif italic text-rose-gold text-xl md:text-2xl cursor-default transition-colors duration-500 hover:text-charcoal"
        >
          A & S
        </motion.span>
        <span className="w-1/3 text-right">Est. 2026</span>
      </motion.header>

      {/* Konten Utama */}
      <div className="flex-1 flex flex-col justify-center items-center text-center relative z-10 w-full">
        {/* Container dengan perspective untuk efek 3D ringan pada teks */}
        <div className="overflow-hidden perspective-[1000px] py-4">
           <AnimatedTitle text="A Love Without Borders" />
        </div>
        
        <div className="overflow-hidden mt-6 md:mt-8">
          <motion.p 
            initial={{ y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.4, ...transition }}
            className="text-sm md:text-lg font-light tracking-widest text-charcoal/60 max-w-lg mx-auto"
          >
            You are the most beautiful woman in my life, the one I will cherish and love continuouslywn.
          </motion.p>
        </div>
      </div>

      {/* Indikator Scroll Dinamis */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1.5 }}
        className="flex justify-center relative z-10"
      >
        <div className="flex flex-col items-center gap-4">
          <span className="text-[9px] md:text-[10px] tracking-[0.25em] uppercase text-charcoal/40">
            Scroll to Discover
          </span>
          <motion.div 
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ delay: 2.4, duration: 1.2, ease: [0.6, 0.01, -0.05, 0.9] }}
            // Penyesuaian Tailwind v4: w-px dan bg-linear-to-b
            className="w-px h-16 md:h-20 bg-linear-to-b from-charcoal/40 to-transparent origin-top"
          />
        </div>
      </motion.div>
      
    </section>
  );
}