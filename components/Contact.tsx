"use client";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, MessageCircle, Copy } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const email = "ululazmiul0@gmail.com";
  const phone = "082211691204";
  const waLink = `https://wa.me/62${phone.substring(1)}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-500">Touch.</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Punya pertanyaan atau ingin berkolaborasi? Saya selalu terbuka untuk mendiskusikan proyek baru atau ide-ide kreatif.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* SISI KIRI: INFO KONTAK */}
          <div className="space-y-6">
            <motion.div 
              whileHover={{ x: 10 }}
              className="flex items-center gap-6 p-6 bg-slate-900/40 border border-slate-800 rounded-2xl group transition-all hover:border-blue-500/50"
            >
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                <Mail size={24} />
              </div>
              <div className="flex-1">
                <p className="text-xs font-mono text-slate-500 uppercase tracking-widest">Email Me</p>
                <p className="text-white font-medium">{email}</p>
              </div>
              <button 
                onClick={copyToClipboard}
                className="text-slate-500 hover:text-cyan-400 p-2 transition-colors"
                title="Copy Email"
              >
                {copied ? <span className="text-[10px] text-cyan-400">Copied!</span> : <Copy size={18} />}
              </button>
            </motion.div>

            <motion.div 
              whileHover={{ x: 10 }}
              className="flex items-center gap-6 p-6 bg-slate-900/40 border border-slate-800 rounded-2xl group transition-all hover:border-green-500/50"
            >
              <div className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center text-green-400 group-hover:scale-110 transition-transform">
                <MessageCircle size={24} />
              </div>
              <div className="flex-1">
                <p className="text-xs font-mono text-slate-500 uppercase tracking-widest">WhatsApp</p>
                <p className="text-white font-medium">{phone}</p>
              </div>
              <a 
                href={waLink} 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-4 py-2 bg-green-600/20 text-green-400 rounded-lg text-xs hover:bg-green-600 hover:text-white transition-all font-bold"
              >
                Chat Now
              </a>
            </motion.div>

            <motion.div 
              whileHover={{ x: 10 }}
              className="flex items-center gap-6 p-6 bg-slate-900/40 border border-slate-800 rounded-2xl group transition-all hover:border-violet-500/50"
            >
              <div className="w-12 h-12 bg-violet-500/10 rounded-xl flex items-center justify-center text-violet-400 group-hover:scale-110 transition-transform">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-xs font-mono text-slate-500 uppercase tracking-widest">Location</p>
                <p className="text-white font-medium">Bireuen, Aceh, Indonesia</p>
              </div>
            </motion.div>
          </div>

          {/* SISI KANAN: FORM SEDERHANA / CTA */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="p-8 bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800 rounded-3xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-[60px] rounded-full" />
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Send size={24} className="text-cyan-400" /> Let's Collaborate!
            </h3>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Saya saat ini sedang membuka kesempatan untuk proyek <span className="text-white">Freelance</span>, <span className="text-white">Full-time role</span>, atau <span className="text-white">Kolaborasi Open Source</span>.
            </p>
            <a 
              href={`mailto:${email}`}
              className="block w-full py-4 bg-white text-black text-center rounded-xl font-black hover:bg-cyan-400 transition-all shadow-xl shadow-white/5 active:scale-95"
            >
              SEND ME AN EMAIL
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}