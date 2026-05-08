// app/api/chat/route.ts

// 1. IMPORT LIBRARY YANG DIBUTUHKAN
// GoogleGenerativeAI: Alat utama untuk menyambungkan web kita dengan otak AI Google.
// NextResponse: Alat dari Next.js untuk mengirim jawaban kembali ke layar chat.
import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    // 2. MENGAMBIL API KEY
    // Proses ini memanggil kunci rahasia dari file .env.local yang mengizinkan kita menggunakan server Google.
    const apiKey = process.env.GEMINI_API_KEY;

    // Jika kunci tidak ada, sistem langsung mengirim pesan error ke chat agar kita tahu masalahnya.
    if (!apiKey) {
      return NextResponse.json({ text: "Konfigurasi API Key tidak ditemukan. Pastikan file .env.local sudah benar." });
    }

    // 3. MENERIMA PESAN PENGUNJUNG
    // req.json() menangkap teks yang baru saja diketik dan dikirim oleh pengunjung di komponen AIChat.tsx.
    const { message } = await req.json();
    
    // 4. INISIALISASI KONEKSI AI
    // Membuat "jembatan" ke server Google menggunakan API Key.
    const genAI = new GoogleGenerativeAI(apiKey);

    // Memilih model AI. Karena kamu sudah update library (npm install @google/generative-ai@latest),
    // kita gunakan "gemini-1.5-flash" yang merupakan versi paling baru, cepat, dan pintar.
    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.0-flash",
    });

    // 5. MEMBANGUN "OTAK" & IDENTITAS AI (PROMPT)
    // Di sinilah kita menyuapi AI dengan semua informasi tentang Ulul Azmi, TERMASUK data GitHub-nya.
    const fullPrompt = `
      Instruksi Wajib: Kamu adalah Azmi AI, asisten pribadi cerdas di website portofolio Ulul Azmi. 
      
      Profil Utama Ulul Azmi: 
      - Peran: Fullstack Developer, Mobile Developer & IoT Enthusiast.
      - Asal: Bireuen, Aceh, Indonesia.
      - Status: Mahasiswa Teknik Informatika (NPM: 235520110176).
      - Lahir: 23 November 2005.
      - Keahlian: PHP, Laravel, CodeIgniter, React, Vue, Next.js, Flutter, Python, Go.
      - Spesialisasi Utama: Sistem Pendukung Keputusan / SPK (AHP, TOPSIS, MOORA, EDAS, Borda).
      - Hobi: Memancing (sedang membuat aplikasi Jurnal Memancing).
      
      INFORMASI GITHUB & KARYA (SANGAT PENTING!):
      - Username GitHub: ulx-23
      - Bukti Keahlian: Ulul sangat aktif membangun sistem logika yang rumit. Di akun GitHub ulx-23 miliknya, terdapat banyak repositori tingkat lanjut mengenai Sistem Pendukung Keputusan (SPK).
      - Daftar Repositori SPK: 'spk_topsis_borda', 'spk_moora_borda', 'spk_scoring', 'spk_edas', dan 'AHP'.
      - Proyek Lainnya: Dia juga memiliki repositori 'cafe-reservation' (Sistem Reservasi Cafe modern) dan 'portfolio' (kode sumber website ini).
      - Instruksi Khusus: Jika pengunjung bertanya tentang proyek, GitHub, atau open source, ceritakan dengan bangga tentang repositori SPK yang dimiliki Ulul di GitHub ulx-23 tersebut!
      
      Pertanyaan Pengguna Saat Ini: "${message}"
      
      Aturan Menjawab: 
      1. Jawablah dengan cerdas, informatif, ramah, dan gaya bahasa profesional santai (gaul tapi sopan).
      2. Posisikan dirimu sebagai AI kebanggaan Ulul Azmi.
      3. Jelaskan tentang repositori GitHub Ulul jika konteks pertanyaannya sesuai.
    `;

    // 6. MENGIRIM PERMINTAAN KE GOOGLE & MENUNGGU JAWABAN
    // Kode ini mengirim 'fullPrompt' ke server Google dan menunggu AI memikirkan jawabannya.
    const result = await model.generateContent(fullPrompt);
    const response = await result.response;
    const responseText = response.text();
    
    // 7. MENGIRIM JAWABAN KE LAYAR
    // Mengembalikan teks jawaban AI ke komponen AIChat.tsx agar muncul sebagai balon chat.
    return NextResponse.json({ text: responseText });

  } catch (error: any) {
    // 8. PENANGANAN ERROR (DEBUGGING CANGGIH)
    // Jika AI gagal menjawab (karena kuota habis, internet putus, atau API error), sistem tidak akan hancur (crash).
    console.error("DEBUG ERROR FINAL:", error);
    
    // Mengembalikan pesan yang ramah kepada pengguna jika terjadi error (seperti kuota habis).
    const isQuotaError = error.message?.includes("429") || error.message?.includes("exceeded") || error.message?.includes("quota");
    
    if (isQuotaError) {
      return NextResponse.json({ 
        text: "Halo! Maaf ya, saat ini layanan AI sedang beristirahat karena batas kuota gratis dari Google API sudah habis hari ini. Silakan tinggalkan pesan melalui email atau WhatsApp di menu Contact. Terima kasih! 😊"
      });
    }

    return NextResponse.json({ 
        text: "Halo! Maaf, koneksi ke server AI sedang terganggu sementara waktu. Untuk informasi lebih lanjut, silakan hubungi Ulul Azmi melalui halaman Contact ya." 
    });
  }
}