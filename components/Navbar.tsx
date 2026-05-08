"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const sections = ["home", "about", "skills", "projects", "contact"];
      const current = sections.find((s) => {
        const el = document.getElementById(s);
        if (el) {
          const r = el.getBoundingClientRect();
          return r.top <= 100 && r.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about", id: "about" },
    { name: "Skills", href: "#skills", id: "skills" },
    { name: "Projects", href: "#projects", id: "projects" },
    { name: "Contact", href: "#contact", id: "contact" },
  ];

  return (
    <nav className={`fixed top-0 w-full z-[100] transition-all duration-700 ${isScrolled ? "py-3" : "py-6"}`}>
      <div className="container mx-auto px-4 md:px-6">
        <div className={`relative flex justify-between items-center transition-all duration-500 px-4 md:px-8 py-2.5 rounded-2xl border ${
          isScrolled ? "bg-slate-950/60 backdrop-blur-2xl border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.4)]" : "bg-transparent border-transparent"
        }`}>
          
          {/* LOGO */}
          <motion.a href="#home" whileHover={{ scale: 1.02 }} className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 md:w-11 md:h-11 rounded-xl p-[2px] bg-gradient-to-tr from-cyan-500 via-blue-500 to-violet-500">
              <div className="relative w-full h-full rounded-[10px] overflow-hidden bg-slate-950">
                <Image src="/logo.jpeg" alt="ULX Logo" fill sizes="44px" className="object-cover group-hover:scale-110 transition-all duration-700" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-black tracking-tight text-white leading-none">ULX-23</span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[9px] font-mono text-slate-500 font-semibold tracking-widest uppercase">Open to work</span>
              </div>
            </div>
          </motion.a>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex gap-2 items-center">
            <div className="flex items-center bg-white/[0.03] rounded-xl px-1.5 py-1 border border-white/[0.05] mr-3">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className={`px-4 py-2 text-[13px] font-semibold transition-all relative rounded-lg ${activeSection === link.id ? "text-white" : "text-slate-500 hover:text-slate-200"}`}>
                  {link.name}
                  {activeSection === link.id && (
                    <motion.span 
                      layoutId="nav-active" 
                      className="absolute inset-0 bg-white/[0.08] rounded-lg" 
                      transition={{ type: "spring", duration: 0.5, bounce: 0.2 }}
                    />
                  )}
                </a>
              ))}
            </div>
            
            <a href="https://github.com/ulx-23" target="_blank" rel="noopener noreferrer" className="p-2.5 text-slate-500 hover:text-white transition-all duration-300 hover:bg-white/5 rounded-lg">
              <FaGithub size={19} />
            </a>
          </div>

          {/* MOBILE TOGGLE */}
          <button className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-slate-400 hover:text-white transition-colors" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }} className="absolute top-full left-4 right-4 mt-2 md:hidden z-[101]">
            <div className="bg-slate-900/95 backdrop-blur-2xl border border-white/[0.08] rounded-2xl p-6 shadow-2xl shadow-black/50">
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a key={link.name} href={link.href} onClick={() => setIsMobileMenuOpen(false)} className={`flex items-center justify-between py-3 px-4 rounded-xl transition-all ${activeSection === link.id ? "text-white bg-white/5" : "text-slate-400 hover:text-white hover:bg-white/[0.03]"}`}>
                    <span className="text-lg font-semibold">{link.name}</span>
                    <ExternalLink size={16} className="text-slate-600" />
                  </a>
                ))}
                <div className="h-[1px] bg-white/[0.06] my-3" />
                <a href="https://github.com/ulx-23" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 py-3.5 bg-white/5 text-slate-300 font-semibold rounded-xl hover:bg-white/10 transition-all">
                  <FaGithub size={18} /> GitHub Profile
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}