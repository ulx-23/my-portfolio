"use client";
import { motion } from "framer-motion";
import Projects from "@/components/Projects";
import About from "@/components/About"; 
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="relative w-full bg-slate-950 selection:bg-cyan-500/30 overflow-x-hidden">
      
      {/* Animated Background Mesh */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-[0.04]" 
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}>
        </div>
        {/* Floating orbs */}
        <div className="absolute top-[20%] left-[15%] w-[400px] h-[400px] bg-cyan-500/[0.07] rounded-full blur-[100px] animate-glow-pulse" />
        <div className="absolute top-[60%] right-[10%] w-[350px] h-[350px] bg-violet-500/[0.05] rounded-full blur-[100px] animate-glow-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-[20%] left-[40%] w-[300px] h-[300px] bg-blue-500/[0.04] rounded-full blur-[120px] animate-glow-pulse" style={{ animationDelay: '4s' }} />
      </div>

      {/* =========================================
          1. HERO SECTION
          ========================================= */}
      <section id="home" className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden">
        
        {/* Hero Glow Effects */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] md:w-[700px] md:h-[700px] bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-violet-500/10 blur-[120px] rounded-full pointer-events-none animate-glow-pulse" />
        
        {/* Radial gradient overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#020617_70%)] pointer-events-none" />

        <div className="container mx-auto px-6 relative z-10 text-center mt-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-cyan-500/20 bg-cyan-500/5 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-cyan-300 font-mono text-xs tracking-[0.2em] uppercase">Available for Hire</span>
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="text-cyan-400 font-mono mb-6 tracking-[0.3em] text-xs md:text-sm uppercase"
            >
              Innovating the Future
            </motion.h2>

            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white mb-8 tracking-tighter leading-[0.9]">
              Ulul <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 animate-gradient-shift">Azmi.</span>
            </h1>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="max-w-2xl mx-auto text-slate-400 text-lg md:text-xl mb-14 leading-relaxed font-light"
            >
              Fullstack Developer & IoT Enthusiast. <br/>
              Expert in building scalable systems with <span className="text-white font-medium">modern architectures</span> and <span className="text-white font-medium">seamless UX</span>.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <a href="#projects" className="group relative px-10 py-4 w-full sm:w-auto bg-white text-slate-950 rounded-full font-bold transition-all duration-500 text-center overflow-hidden hover:-translate-y-1">
                <span className="relative z-10">Explore Work</span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="relative z-10 group-hover:text-white transition-colors duration-500"> </span>
              </a>
              <a href="#contact" className="px-10 py-4 w-full sm:w-auto border border-slate-700 text-slate-300 hover:text-white hover:border-cyan-500/50 rounded-full font-bold transition-all duration-500 hover:bg-cyan-500/5 text-center hover:-translate-y-1">
                Get in Touch
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-slate-600 pointer-events-none"
        >
          <span className="text-[10px] font-mono uppercase tracking-[0.2em]">Scroll Down</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-cyan-500 to-transparent" />
        </motion.div>

        <div className="absolute bottom-0 w-full h-40 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
      </section>

      {/* =========================================
          2. ABOUT SECTION
          ========================================= */}
      <div className="relative w-full z-20">
        <About />
      </div>

      {/* =========================================
          3. SKILLS SECTION
          ========================================= */}
      <div className="relative w-full z-20">
        <Skills />
      </div>

      {/* =========================================
          4. PROJECTS SECTION
          ========================================= */}
      <div className="relative w-full z-20">
        <Projects />
      </div>

      {/* =========================================
          5. CONTACT SECTION
          ========================================= */}
      <div className="relative w-full z-20">
        <Contact />
      </div>

    </main>
  );
}