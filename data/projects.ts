// data/projects.ts

export const projects = [
  {
    id: 1,
    title: "Sistem Informasi Web Absensi",
    description: "Dashboard admin dan pegawai dengan pelacakan sesi secara real-time.",
    category: "Web App",
    tech: ["CodeIgniter 3", "Tailwind CSS", "MySQL"],
    link: "#",
    github: "#",
  },
  {
    id: 2,
    title: "Arena Survival 2D",
    description: "Game petualangan survival berbasis web dengan mekanik gameplay iteratif.",
    category: "Game",
    tech: ["Phaser 3", "JavaScript", "HTML5"],
    link: "#",
    github: "#",
  },
  {
    id: 3,
    title: "SPK Penentuan Sekolah Terbaik",
    description: "Sistem Pendukung Keputusan menggunakan metode Weighted Sum Model (WSM).",
    category: "SPK",
    tech: ["PHP", "MySQL", "Bootstrap"],
    link: "#",
    github: "#",
  },
  {
    id: 4,
    title: "Jurnal Memancing (Fishing Logbook)",
    description: "Aplikasi pencatatan hasil tangkapan dan lokasi pemancingan.",
    category: "Mobile",
    tech: ["Flutter", "Dart", "Firebase"],
    link: "#",
    github: "#",
  },
  {
    id: 5,
    title: "Web-Based AHP System",
    description: "Sistem pengambilan keputusan multi-kriteria menggunakan Analytic Hierarchy Process.",
    category: "SPK",
    tech: ["Node.js", "Express", "PostgreSQL"],
    link: "#",
    github: "#",
  },
];

// Daftar kategori unik untuk tombol filter
export const categories = ["All", "Web App", "Mobile", "SPK", "Game"];