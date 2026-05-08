"use client";
import { motion } from "framer-motion";
import { 
  FaPhp, FaPython, FaJs, FaLaravel, FaReact, FaVuejs, 
  FaNodeJs, FaDatabase, FaDocker, FaGitAlt 
} from "react-icons/fa";
import { SiCodeigniter, SiFlutter, SiTailwindcss, SiPostgresql, SiFirebase } from "react-icons/si";

export default function Skills() {
  const skillCategories = [
    {
      title: "Backend Development",
      skills: [
        { name: "PHP / Laravel", icon: <FaLaravel className="text-red-500" />, level: 90 },
        { name: "CodeIgniter 3/4", icon: <SiCodeigniter className="text-orange-500" />, level: 85 },
        { name: "Node.js", icon: <FaNodeJs className="text-green-500" />, level: 80 },
        { name: "Python", icon: <FaPython className="text-blue-500" />, level: 75 },
      ],
    },
    {
      title: "Frontend & Mobile",
      skills: [
        { name: "React / Next.js", icon: <FaReact className="text-cyan-400" />, level: 85 },
        { name: "Vue.js", icon: <FaVuejs className="text-emerald-400" />, level: 80 },
        { name: "Flutter", icon: <SiFlutter className="text-blue-400" />, level: 85 },
        { name: "Tailwind CSS", icon: <SiTailwindcss className="text-sky-400" />, level: 95 },
      ],
    },
    {
      title: "Database & Tools",
      skills: [
        { name: "PostgreSQL / MySQL", icon: <FaDatabase className="text-blue-600" />, level: 88 },
        { name: "Docker", icon: <FaDocker className="text-blue-500" />, level: 70 },
        { name: "Firebase", icon: <SiFirebase className="text-yellow-500" />, level: 80 },
        { name: "Git", icon: <FaGitAlt className="text-orange-600" />, level: 90 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Technical <span className="text-cyan-400 font-mono italic">Proficiency.</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto italic font-light">
            "Teknologi hanyalah alat, namun menguasainya adalah seni dalam memecahkan masalah."
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              viewport={{ once: true }}
              className="bg-slate-900/30 border border-slate-800 p-8 rounded-3xl backdrop-blur-sm hover:border-cyan-500/30 transition-all group"
            >
              <h3 className="text-xl font-bold text-white mb-8 border-b border-slate-800 pb-4 group-hover:text-cyan-400 transition-colors">
                {category.title}
              </h3>
              
              <div className="space-y-6">
                {category.skills.map((skill, sIdx) => (
                  <div key={sIdx} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{skill.icon}</span>
                        <span className="text-sm font-medium text-slate-300">{skill.name}</span>
                      </div>
                      <span className="text-xs font-mono text-slate-500">{skill.level}%</span>
                    </div>
                    {/* Progress Bar */}
                    <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                        viewport={{ once: true }}
                        className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decorative Background Text */}
      <div className="absolute -bottom-10 left-0 w-full overflow-hidden whitespace-nowrap pointer-events-none opacity-[0.03] select-none">
        <h1 className="text-[150px] font-black text-white">
          PYTHON LARAVEL REACT FLUTTER IOT PHP VUE NEXTJS DOCKER MYSQL POSTGRESQL
        </h1>
      </div>
    </section>
  );
}