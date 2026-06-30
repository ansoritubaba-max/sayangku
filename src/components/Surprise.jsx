import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Surprise() {
  const [isOpen, setIsOpen] = useState(false);
  const transition = { duration: 1.2, ease: [0.6, 0.01, -0.05, 0.9] };

  return (
    // Menghapus bg-pearl agar gradasi global terlihat
    <section className="min-h-[80vh] flex flex-col items-center justify-center text-center px-8 relative overflow-hidden">
      
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="closed-state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -50 }}
            transition={transition}
            className="flex flex-col items-center"
          >
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, ...transition }}
              className="text-rose-gold tracking-[0.4em] uppercase text-[10px] font-semibold mb-6 block"
            >
              Epilogue
            </motion.span>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, ...transition }}
              className="text-3xl md:text-4xl font-serif text-charcoal mb-12"
            >
              Satu Rahasia Terakhir...
            </motion.h2>
            
            <motion.button
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              whileHover="hover"
              whileTap={{ scale: 0.95 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              onClick={() => setIsOpen(true)}
              className="relative w-32 h-32 rounded-full border border-charcoal/30 flex items-center justify-center group overflow-hidden"
            >
              <span className="relative z-10 text-[10px] uppercase tracking-[0.2em] text-charcoal group-hover:text-white transition-colors duration-700">
                Reveal
              </span>
              {/* Efek hover menggunakan gradasi baru */}
              <motion.div 
                variants={{ hover: { scale: 1 } }}
                initial={{ scale: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute inset-0 bg-gradient-to-tr from-rose-gold to-gold rounded-full origin-center" 
              />
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="open-state"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={transition}
            className="w-full max-w-4xl mx-auto flex flex-col items-center"
          >
            <motion.h3 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, ...transition }}
              className="text-5xl md:text-7xl lg:text-8xl font-serif font-light text-charcoal mb-8 leading-tight italic"
            >
              I Love You <br />
              <span className="text-rose-gold not-italic">More Than Yesterday.</span>
            </motion.h3>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="text-charcoal/60 font-sans text-sm md:text-base tracking-wide max-w-md mx-auto leading-relaxed mb-16"
            >
              Sekarang, bolehkah aku meminta senyuman termanis adek setelah membaca ini semua?
            </motion.p>
            
            <motion.button 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 1 }}
              onClick={() => setIsOpen(false)}
              className="text-[10px] tracking-[0.3em] uppercase text-charcoal/40 hover:text-rose-gold transition-colors duration-500 pb-1 border-b border-transparent hover:border-rose-gold"
            >
              Tutup Rapat
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}