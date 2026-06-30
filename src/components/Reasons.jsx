import React from 'react';
import { motion } from 'framer-motion';
import img1 from '../assets/tingkah-lucu.jpg'; 
import img2 from '../assets/pesona-alami.jpg';
import img3 from '../assets/penyejuk-hati.jpg';
import img4 from '../assets/pendengar.jpg';

const reasons = [
  { 
    id: "I", 
    title: "Tingkah Lucumu", 
    desc: "Setiap tawa kecil yang lepas dari bibir adek, bahkan sampai cemberut manja yang adek tunjukkan, semuanya adalah anugerah bagi mas. Adek punya cara ajaib untuk mengubah hari-hari mas yang biasa saja menjadi petualangan yang jauh lebih seru, hidup, dan penuh warna.",
    img: img1 
  },
  { 
    id: "II", 
    title: "Pesona Alami", 
    desc: "Adek nggak perlu usaha berlebih untuk terlihat cantik di mata mas. Pesona adek itu tulus, alami, dan selalu apa adanya. Bahkan saat adek baru bangun tidur dengan rambut acak-acakan sekalipun, adek tetaplah wanita paling menawan yang pernah mas temui di dunia ini.",
    img: img2 
  },
  { 
    id: "III", 
    title: "Penyejuk Hati", 
    desc: "Dunia ini kadang terasa terlalu berisik dan menuntut bagi mas. Namun, setiap kali mas menatap mata adek, semua lelah itu luruh seketika. Adek adalah rumah buat mas, tempat mas menambatkan hati dan menemukan ketenangan yang selama ini mas cari di tengah hiruk-pikuk kehidupan.",
    img: img3 
  },
  { 
    id: "IV", 
    title: "Wanita Terbaik", 
    desc: "Mas selalu takjub dengan ketulusan adek. Caramu menghargai mas, mendengarkan setiap cerita, hingga keluhan-keluhan kecil mas, adalah bukti bahwa adek adalah wanita terbaik yang pernah mas miliki. Perhatian adek adalah kemewahan yang takkan pernah bisa mas tukar dengan apapun.",
    img: img4 
  }
];

export default function Reasons() {
  return (
    <section className="py-32 px-8 md:px-12 lg:px-16 max-w-6xl mx-auto relative">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-32 gap-8">
        <div className="max-w-xl">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-rose-gold tracking-[0.3em] uppercase text-[10px] md:text-xs font-semibold mb-6 block"
          >
            The Rationale
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-5xl md:text-6xl text-charcoal leading-tight"
          >
            Kenapa Harus <span className="italic text-rose-gold">Adek?</span>
          </motion.h2>
        </div>
      </div>

      <div className="flex flex-col gap-32">
        {reasons.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 1, ease: [0.6, 0.01, -0.05, 0.9] }}
            className={`group flex flex-col md:flex-row items-center gap-16 md:gap-24 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
          >
            {/* Foto dengan Bingkai Offset */}
            <div className="relative w-full md:w-1/2">
              {/* Bingkai Dekoratif (Offset Frame) */}
              <div className="absolute -top-6 -left-6 w-full h-full border border-rose-gold/30 z-0 hidden md:block transition-all duration-700 group-hover:-top-8 group-hover:-left-8"></div>
              
              {/* Image Container */}
              <div className="relative z-10 overflow-hidden shadow-2xl aspect-4/5 rounded-sm">
                <img 
                  src={item.img} 
                  alt={item.title}
                  className="w-full h-full object-cover grayscale-50 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[2s] ease-out"
                />
              </div>
            </div>
            
            {/* Teks */}
            <div className="w-full md:w-1/2 space-y-6">
              <span className="font-serif text-5xl text-rose-gold/30">{item.id}</span>
              <h3 className="text-3xl md:text-4xl font-serif text-charcoal group-hover:text-rose-gold transition-colors duration-500">
                {item.title}
              </h3>
              <p className="text-charcoal/70 leading-relaxed font-light text-base md:text-lg">
                {item.desc}
              </p>
              <div className="w-16 h-px bg-rose-gold"></div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}