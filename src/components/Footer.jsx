import React from 'react';
import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <motion.footer 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
      // Memberikan jarak yang sangat lega (py-24 dan mt-32) untuk ruang napas
      className="py-16 md:py-24 border-t border-charcoal/10 mt-32 text-center relative overflow-hidden"
    >
      {/* Efek pendaran cahaya (glow) sangat halus dari bawah */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[70vw] h-32 bg-linear-to-t from-rose-gold/10 to-transparent blur-2xl pointer-events-none" />

      <div className="flex flex-col items-center justify-center space-y-8 relative z-10">
        
        {/* Monogram A & M sebagai "Segel" Penutup */}
        <motion.div 
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5 }}
          className="font-serif italic text-2xl md:text-3xl text-charcoal cursor-default"
        >
          A <span className="text-rose-gold">&</span> M
        </motion.div>

        {/* Teks Hak Cipta & Copywriting Eksklusif */}
        <div className="space-y-3">
          <p className="text-[10px] md:text-xs tracking-[0.3em] uppercase text-charcoal/40 font-light">
            © 2026 • Crafted with <span className="text-rose-gold font-medium italic lowercase tracking-widest">endless love</span>
          </p>
          
          <p className="text-[8px] md:text-[9px] tracking-[0.4em] text-charcoal/30 uppercase">
            An Exclusive Digital Exhibition
          </p>
        </div>

      </div>
    </motion.footer>
  );
}