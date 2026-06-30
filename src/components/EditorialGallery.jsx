import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import imgu from '../assets/utama.png'; 
import imgl2 from '../assets/dua.png';

export default function EditorialGallery() {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const yText = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const yMainImage = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const ySecondaryImage = useTransform(scrollYProgress, [0, 1], [100, -150]);

  return (
    <section 
      ref={sectionRef} 
      className="py-32 px-8 md:px-12 lg:px-16 max-w-360 mx-auto relative"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
        
        {/* Kolom Teks (Kiri) */}
        <motion.div 
          style={{ y: yText }}
          className="lg:col-span-5 space-y-10 z-10"
        >
          <div className="overflow-hidden">
            <motion.h2 
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1.2, ease: [0.6, 0.01, -0.05, 0.9] }}
              className="font-serif text-5xl md:text-6xl lg:text-7xl leading-[1.1] text-charcoal tracking-tight"
            >
              The Art of <br/>
              <span className="text-rose-gold italic">Loving You</span>
            </motion.h2>
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 1.5 }}
          >
<p className="text-charcoal/70 font-sans font-light leading-relaxed text-base md:text-lg max-w-lg">
  Di tengah riuh rendah dunia yang tak pernah berhenti melaju, di mana waktu seringkali terasa seperti deru angin yang terburu-buru, adek adalah bait paling syahdu—satu-satunya puisi yang tak pernah bosan mas baca berulang kali. Setiap kata di dalamnya memiliki rima yang menenangkan, dan setiap tanda bacanya adalah jeda bagi mas untuk bernapas. 
  <br/><br/>
  Kehadiran adek bukanlah sekadar pelengkap dalam lembar hidup mas yang sederhana; adek adalah mahakarya, sebuah karya agung yang ditulis semesta dengan ketelitian yang luar biasa. Bersamamu, setiap inci hari-hari mas yang tadinya kelabu perlahan berubah menjadi palet warna paling cerah. Adek membuat segalanya menjadi jauh lebih berarti, lebih dalam, dan lebih utuh dari yang pernah mas bayangkan sebelumnya.
</p>
            
            <div className="w-12 h-px bg-rose-gold mt-8"></div>
          </motion.div>
        </motion.div>

        {/* Kolom Gambar (Kanan) */}
        <div className="lg:col-span-7 relative flex justify-end mt-16 lg:mt-0">
          
          {/* Gambar Utama (Besar) - Menggunakan imgu */}
          <motion.div 
            style={{ y: yMainImage }}
            className="w-full md:w-4/5 aspect-3/4 overflow-hidden group relative rounded-sm shadow-lg"
          >
            <div className="absolute inset-0 bg-linear-to-tr from-rose-gold/20 to-transparent mix-blend-overlay z-10 pointer-events-none transition-opacity duration-1000 group-hover:opacity-0"></div>
            
            <img 
              src={imgu} 
              alt="Elegance" 
              className="w-full h-full object-cover grayscale-50 opacity-90 group-hover:grayscale-0 group-hover:scale-105 group-hover:opacity-100 transition-all duration-[1.5s] ease-out"
            />
            <div className="absolute inset-0 bg-charcoal/10 group-hover:bg-transparent transition-colors duration-1000 pointer-events-none"></div>
          </motion.div>
          
          {/* Gambar Sekunder (Kecil) - Menggunakan imgl2 */}
          <motion.div 
            style={{ y: ySecondaryImage }}
            className="absolute -bottom-10 lg:-bottom-24 left-0 md:left-[-10%] w-3/5 md:w-1/2 aspect-4/5 border-12 border-pearl overflow-hidden shadow-2xl z-20 group rounded-sm"
          >
            <div className="absolute inset-0 bg-linear-to-tr from-gold/20 to-transparent mix-blend-overlay z-10 pointer-events-none transition-opacity duration-1000 group-hover:opacity-0"></div>
            
            <img 
              src={imgl2} 
              alt="Detail" 
              className="w-full h-full object-cover grayscale-50 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-[2s] ease-out"
            />
          </motion.div>

          <motion.div 
            style={{ y: yText }}
            className="absolute top-10 -right-6 md:-right-12 origin-top-right rotate-90 text-[10px] tracking-[0.4em] uppercase text-charcoal/40"
          >
            Volume 01 — The Masterpiece
          </motion.div>
        </div>

      </div>
    </section>
  );
}