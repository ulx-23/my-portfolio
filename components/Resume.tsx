"use client";
import { motion } from "framer-motion";
import { GraduationCap, Briefcase, Calendar } from "lucide-react";

export default function Resume() {
  const education = [
    {
      title: "Mahasiswa Teknik Informatika",
      institution: "Universitas / Perguruan Tinggi",
      period: "2023 - Sekarang",
      description: "Fokus mendalami Arsitektur Perangkat Lunak, Algoritma Pemrograman, dan merancang Sistem Pendukung Keputusan (SPK) menggunakan metode AHP, TOPSIS, MOORA, dan lainnya.",
    },
    {
      title: "Pendidikan Menengah",
      institution: "Bireuen, Aceh",
      period: "Lulus 2023",
      description: "Membangun fondasi logika matematika dan ketertarikan awal pada dunia teknologi informasi dan komputer.",
    }
  ];

  const experience = [
    {
      title: "Fullstack Web & Mobile Developer",
      institution: "Freelance & Personal Projects",
      period: "2024 - Sekarang",
      description: "Mengembangkan berbagai sistem kompleks seperti Web Absensi terintegrasi, pendaftaran Hak Cipta (E-HakCipta) untuk kekayaan intelektual perangkat lunak, hingga merancang ekosistem pembayaran menggunakan Midtrans payment gateway.",
    },
    {
      title: "Game Developer (Phaser 3)",
      institution: "Indie Development",
      period: "Awal 2026",
      description: "Merancang dan membangun 'Arena Survival', sebuah game petualangan 2D berbasis web dengan mekanik iteratif menggunakan framework Phaser 3 dan JavaScript.",
    }
  ];

  return (
    <section id="resume" className="py-24 relative overflow-hidden z-10">
      <div className="container mx-auto px-6">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-500">Journey.</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Kombinasi antara pendidikan akademis dan eksplorasi nyata dalam memecahkan masalah melalui barisan kode.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          
          {/* KOLOM KIRI: PENDIDIKAN */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400">
                <GraduationCap size={28} />
              </div>
              <h3 className="text-2xl font-bold text-white">Education</h3>
            </div>

            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-purple-500 before:via-slate-800 before:to-transparent">
              {education.map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 }}
                  className="relative pl-8 md:pl-0"
                >
                  <div className="md:w-1/2 md:pr-12 md:text-right relative">
                    <div className="absolute left-0 md:left-auto md:right-[-29px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)] z-10" />
                    <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800 hover:border-purple-500/30 transition-colors group">
                      <h4 className="text-lg font-bold text-white group-hover:text-purple-400 transition-colors">{item.title}</h4>
                      <div className="text-cyan-400 text-sm font-medium mb-2 flex items-center md:justify-end gap-2 mt-1">
                        <Calendar size={14} /> {item.period}
                      </div>
                      <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* KOLOM KANAN: PENGALAMAN & PROYEK */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-cyan-500/10 rounded-xl text-cyan-400">
                <Briefcase size={28} />
              </div>
              <h3 className="text-2xl font-bold text-white">Experience</h3>
            </div>

            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-2 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-cyan-500 before:via-slate-800 before:to-transparent">
              {experience.map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 }}
                  className="relative pl-8 md:pl-0"
                >
                  <div className="md:w-1/2 md:pl-12 md:ml-auto relative">
                    <div className="absolute left-0 md:left-[-29px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)] z-10" />
                    <div className="bg-slate-900/40 p-6 rounded-2xl border border-slate-800 hover:border-cyan-500/30 transition-colors group">
                      <h4 className="text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">{item.title}</h4>
                      <div className="text-purple-400 text-sm font-medium mb-2 flex items-center gap-2 mt-1">
                        <Calendar size={14} /> {item.period}
                      </div>
                      <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}