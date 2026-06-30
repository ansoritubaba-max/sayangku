import React from 'react';
import { motion } from 'framer-motion';

export default function Letter() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 1.2, ease: [0.6, 0.01, -0.05, 0.9] } 
    }
  };

  return (
    // Menghapus bg-pearl agar transparan dan menyatu dengan gradasi global
    <section className="py-32 px-8 md:px-12 lg:px-16 max-w-5xl mx-auto relative overflow-hidden">
      
      {/* Ornamen Tanda Kutip Raksasa di Latar Belakang */}
      <span className="absolute top-10 left-4 md:left-20 text-[15rem] md:text-[20rem] font-serif text-rose-gold/5 leading-none select-none pointer-events-none">
        "
      </span>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-15%" }}
        className="relative z-10 text-center flex flex-col items-center"
      >
        {/* Label Atas */}
        <motion.span 
          variants={itemVariants} 
          className="text-rose-gold tracking-[0.4em] uppercase text-[10px] md:text-xs font-semibold mb-10 block"
        >
          A Note of Gratitude
        </motion.span>
        
        {/* Pesan Utama - leading-[1.5] diubah menjadi leading-normal */}
        <motion.h3 
          variants={itemVariants} 
          className="font-serif text-3xl md:text-4xl lg:text-5xl text-charcoal leading-normal mb-16 max-w-3xl"
        >
          "Terima kasih karena telah hadir. Memilihku untuk menemanimu adalah sebuah kehormatan yang akan selalu aku syukuri."
        </motion.h3>
        
        {/* Garis Pemisah Vertikal - w-[1px] menjadi w-px, bg-gradient-to-b menjadi bg-linear-to-b */}
        <motion.div 
          variants={itemVariants} 
          className="w-px h-16 bg-linear-to-b from-rose-gold/50 to-transparent mb-16"
        />

        {/* Paragraf Surat dengan efek Drop Cap */}
        <motion.p 
          variants={itemVariants} 
          className="text-charcoal/70 font-sans font-light leading-[2.2] md:leading-[2.5] max-w-2xl text-left md:text-center text-sm md:text-base"
        >
          {/* mt-[-8px] diubah menjadi -mt-2 */}
          <span className="text-5xl font-serif text-rose-gold float-left mr-3 -mt-2 leading-none">D</span>
          unia ini mungkin bergerak terlalu cepat, namun bersamamu, waktu seolah mengerti cara melambat agar aku bisa meresapi setiap detik kebersamaan kita. Aku berjanji untuk selalu menghadirkan senyum di wajahmu, menjagamu, dan merayakan keberadaanmu setiap hari.
        </motion.p>
        
        {/* Penutup dan Tanda Tangan */}
        <motion.div 
          variants={itemVariants} 
          className="mt-24 flex flex-col items-center relative"
        >
          <p className="font-serif italic text-lg text-charcoal/50 mb-6">
            Yours Truly,
          </p>
          
          <div className="relative flex flex-col items-center justify-center">
            <p className="font-serif text-4xl md:text-5xl text-charcoal tracking-wide">
              Ansori
            </p>
            
            {/* Animasi Garis Tanda Tangan (Flourish) */}
            <motion.svg 
              width="120" 
              height="30" 
              viewBox="0 0 120 30" 
              fill="none" 
              className="absolute -bottom-4 opacity-70 pointer-events-none"
            >
              <motion.path 
                d="M5 20 Q 30 5, 60 20 T 115 15" 
                stroke="#B76E79" 
                strokeWidth="1.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1.5, duration: 1.5, ease: "easeInOut" }}
              />
            </motion.svg>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}