"use client";
import { motion, Variants } from "framer-motion";
import { MapPin, GraduationCap, Code2, Database, Sparkles } from "lucide-react";
import { FaGithub } from "react-icons/fa";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function About() {
  const techStack = ["PHP", "Python", "JavaScript", "Dart", "Go", "Laravel", "React", "Vue.js", "CodeIgniter 3", "Flutter", "Tailwind CSS"];
  const specialized = ["Docker", "PostgreSQL", "MySQL", "Firebase", "SPK (AHP, TOPSIS, MOORA)"];

  return (
    <section id="about" className="py-28 relative z-10">
      <div className="container mx-auto px-6">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-[1px] w-12 bg-gradient-to-r from-cyan-500 to-transparent" />
            <span className="text-cyan-400 font-mono text-sm tracking-widest uppercase">Who I Am</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-5 tracking-tight">
            About <span className="text-gradient">Me.</span>
          </h2>
          <p className="text-slate-400 max-w-xl text-lg leading-relaxed">
            Kombinasi antara pengembangan perangkat lunak, analisis sistem pendukung keputusan, dan eksplorasi IoT.
          </p>
        </motion.div>

        {/* BENTO GRID LAYOUT */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[minmax(180px,auto)]"
        >
          
          {/* Box 1: Location & Status */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-2 lg:col-span-2 glass-card rounded-3xl p-8 card-hover flex flex-col justify-center relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-500/10 blur-[60px] rounded-full group-hover:bg-cyan-500/20 transition-all duration-700" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-blue-500/5 blur-[40px] rounded-full" />
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 flex items-center justify-center mb-5">
                <MapPin className="text-cyan-400" size={24} />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Bireuen, Aceh</h3>
              <p className="text-slate-400 leading-relaxed">
                Berbasis di Indonesia. Selalu terbuka untuk kolaborasi digital, proyek freelance, maupun pengembangan inovasi baru.
              </p>
            </div>
          </motion.div>

          {/* Box 2: Education */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-1 lg:col-span-2 glass-card rounded-3xl p-8 card-hover flex flex-col justify-center relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/10 blur-[50px] rounded-full group-hover:bg-violet-500/20 transition-all duration-700" />
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-violet-500/10 flex items-center justify-center mb-5">
                <GraduationCap className="text-violet-400" size={24} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Mahasiswa Aktif</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Teknik Informatika — Fokus pada arsitektur perangkat lunak dan sistem pengambilan keputusan.
              </p>
            </div>
          </motion.div>

          {/* Box 3: Main Tech Stack */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-2 lg:col-span-3 glass-card rounded-3xl p-8 card-hover relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/5 blur-[60px] rounded-full" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                  <Code2 className="text-blue-400" size={20} />
                </div>
                <h3 className="text-lg font-bold text-white">Languages & Frameworks</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {techStack.map((tech) => (
                  <span key={tech} className="px-4 py-2 bg-slate-950/60 border border-slate-800/80 rounded-xl text-sm text-slate-300 hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-cyan-500/5 cursor-default transition-all duration-300">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Box 4: Database & Specialized */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-1 lg:col-span-1 glass-card rounded-3xl p-8 card-hover flex flex-col justify-center relative overflow-hidden group"
          >
            <div className="absolute bottom-0 right-0 w-24 h-24 bg-emerald-500/10 blur-[40px] rounded-full group-hover:bg-emerald-500/20 transition-all duration-700" />
            <div className="relative z-10">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-5">
                <Database className="text-emerald-400" size={20} />
              </div>
              <h3 className="text-lg font-bold text-white mb-4">Data & Systems</h3>
              <div className="flex flex-col gap-2.5">
                {specialized.map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm text-slate-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Box 5: GitHub CTA */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-3 lg:col-span-4 glass-card rounded-3xl p-8 card-hover relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-violet-500/5 group-hover:from-cyan-500/10 group-hover:to-violet-500/10 transition-all duration-700" />
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center border border-slate-700">
                  <FaGithub size={28} className="text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">Open Source Contributions</h3>
                  <p className="text-slate-400 text-sm">Repositori SPK, Web Apps, dan eksperimen teknologi lainnya.</p>
                </div>
              </div>
              <a 
                href="https://github.com/ulx-23" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center gap-2 px-8 py-3 bg-white text-slate-950 font-bold rounded-xl hover:bg-cyan-400 transition-all duration-300 hover:-translate-y-0.5 text-sm"
              >
                <Sparkles size={16} />
                Visit GitHub
              </a>
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}