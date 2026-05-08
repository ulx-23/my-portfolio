import { Mail, ExternalLink } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative z-10 bg-slate-950 border-t border-slate-900 pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-white mb-2">Ulul Azmi</h3>
            <p className="text-slate-400 max-w-xs text-sm leading-relaxed">
              Membangun solusi digital inovatif dengan integrasi teknologi Fullstack dan IoT.
            </p>
          </div>
          
          {/* Social Links dengan React Icons */}
          <div className="flex gap-4">
            <a href="https://github.com/ulul-azmi" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-900 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 hover:translate-y-[-4px] transition-all border border-slate-800 shadow-lg shadow-black/50">
              <FaGithub size={20} />
            </a>
            <a href="https://linkedin.com/in/ulul-azmi" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-900 rounded-xl text-slate-400 hover:text-[#0A66C2] hover:bg-slate-800 hover:translate-y-[-4px] transition-all border border-slate-800 shadow-lg shadow-black/50">
              <FaLinkedin size={20} />
            </a>
            <a href="mailto:emailkamu@gmail.com" className="p-3 bg-slate-900 rounded-xl text-slate-400 hover:text-red-400 hover:bg-slate-800 hover:translate-y-[-4px] transition-all border border-slate-800 shadow-lg shadow-black/50">
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-mono">
          <p>© 2026 Designed & Built by Ulul Azmi</p>
          <div className="flex gap-6">
            <span className="flex items-center gap-1 hover:text-slate-300 cursor-pointer transition-colors">
              Next.js 15 <ExternalLink size={12} />
            </span>
            <span className="flex items-center gap-1 hover:text-slate-300 cursor-pointer transition-colors">
              Tailwind CSS <ExternalLink size={12} />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}