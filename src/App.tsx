/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { 
  Cloud, 
  Rocket, 
  CheckCircle2, 
  FileCode2, 
  LayoutDashboard,
  RefreshCw,
  Globe,
  Info,
  GitBranch,
  ShieldCheck,
  Zap,
  Settings,
  Database,
  ChevronRight,
  ExternalLink,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Data Configuration ---

export const steps = [
  {
    id: 'persiapan',
    title: '1. Persiapan Dulu',
    icon: CheckCircle2,
    content: (
      <div className="space-y-6">
        <p className="text-lg text-slate-600 leading-relaxed">
          Anggap saja kita ingin membuka restoran (website). Kita butuh dua hal utama: <strong>Resep Makanan (Kode Website)</strong> dan sebuah <strong>Dapur (Cloudflare)</strong>.
        </p>
        
        <div className="bg-gradient-to-br from-indigo-900 to-slate-900 p-8 rounded-3xl border border-indigo-800 shadow-2xl relative overflow-hidden group mb-8">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[60px]"></div>
            <h3 className="font-black text-white text-2xl mb-4 relative z-10 flex items-center gap-3">
              <span className="bg-indigo-500 text-white p-2 rounded-xl"><FileCode2 className="w-6 h-6" /></span> 
              Belum Punya Kode Web? (Khusus Non-Programmer)
            </h3>
            <p className="text-indigo-200 text-sm mb-6 leading-relaxed relative z-10">
              Jika Anda sama sekali tidak bisa bahasa pemrograman, jangan panik! Anda tidak perlu mengetik kode rumit dari nol. Ini rahasianya:
            </p>
            
            <div className="space-y-4 relative z-10 font-sans">
              <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/10 flex flex-col md:flex-row gap-5">
                <div className="w-10 h-10 bg-indigo-500/40 rounded-full flex items-center justify-center font-black text-white flex-shrink-0 border border-indigo-400/50 shadow-inner mt-1">1</div>
                <div>
                  <h4 className="font-bold text-white text-lg mb-1">Cara Praktis & Lengkap: Google AI Studio Build</h4>
                  <p className="text-sm text-indigo-100/80 leading-relaxed mb-3">
                    Buka <a href="https://ai.studio/build" target="_blank" rel="noreferrer" className="text-indigo-300 font-bold hover:text-white underline transition-colors">ai.studio/build</a> dan ketik apa saja website yang Anda inginkan (misal: "Buatkan web portofolio estetik"). AI ini tidak hanya meracik 1 baris kode mentah, ia otomatis membangun keseluruhan <span className="text-white font-bold tracking-wide">Aplikasi Web Canggih Berbasis Framework modern</span> buat Anda, dan menampilkannya secara langsung!
                  </p>
                  <p className="text-sm text-indigo-100/80 leading-relaxed mb-3">
                    Cukup periksa hasilnya. Kalau suka, tekan menu ikon gear (Settings) di sudut layar, lalu pilih opsi <strong>Download ZIP</strong> (atau Export to GitHub). File unduhan utuh tersebut siap pakai tanpa pusing perakitan (sudah dilengkapi struktur modern). Anda tidak perlu copy-paste lagi secara capek manual!
                  </p>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-white/10 flex flex-col md:flex-row gap-5">
                <div className="w-10 h-10 bg-indigo-500/40 rounded-full flex items-center justify-center font-black text-white flex-shrink-0 border border-indigo-400/50 shadow-inner mt-1">2</div>
                <div>
                  <h4 className="font-bold text-white text-lg mb-1">Cara Manual: Pakai AI Chat Biasa (Bikin 1 File HTML)</h4>
                  <p className="text-sm text-indigo-100/80 leading-relaxed mb-3">
                    Luar biasa ringkas tapi terbatas, Anda dapat buka ChatGPT/Claude. Minta AI dengan tegas: <span className="bg-white/10 italic text-white px-2 py-0.5 rounded shadow-sm border border-white/20">"Tolong tuliskan kode 1 file HTML utuh berikut style CSS-nya sekaligus untuk web landing page tanpa folder-folder."</span>
                  </p>
                  <p className="text-sm text-indigo-100/80 leading-relaxed mb-4">
                    AI bakal lantas menyemprotkan respons kotak misterius berisi berlayar-layar teks murni kode. Copy semuanya secara penuh.
                  </p>
                  <ul className="text-sm text-indigo-200 mt-2 space-y-3">
                    <li className="flex gap-2">
                       <span className="font-bold text-indigo-400">A.</span>
                       <span>Buka perisian pengetik layar polos bernama <strong>Notepad</strong> (di Windows). Lalu lekatkan (Paste) isi kodenya.</span>
                    </li>
                    <li className="flex gap-2 p-3 bg-red-500/10 border border-red-500/30 rounded-xl mt-2">
                       <span className="font-bold text-red-400">B.</span>
                       <div>
                         <span className="text-white font-bold block mb-1">Simpan Pakai Nama Sakral</span>
                         Klik "Save As". Pada baris isian File Name, aturannya cuma 1 tidak bisa ditawar. Kasih persis begini ejaannya: <code className="bg-black/50 px-2 py-1 rounded text-orange-400 font-mono text-sm shadow-sm inline-block mx-1">index.html</code>. (Bawahnya 'Save as type' awas ubah paksa menjadi <strong>All Files *.*</strong> ya!). 
                       </div>
                    </li>
                  </ul>
                  <div className="mt-4 flex items-start gap-2 bg-indigo-950 p-3 rounded-lg border border-indigo-800">
                    <Zap className="w-5 h-5 text-yellow-400 flex-shrink-0" />
                    <p className="text-xs text-indigo-300"><strong>Cek Berhasil:</strong> Klik dua kali nama file <code className="font-mono text-indigo-400">index.html</code> itu. Jika pop browser menampilkan website cantik sempurna, berhasil!</p>
                  </div>
                </div>
              </div>
            </div>
        </div>

        <div className="bg-gradient-to-br from-slate-900 to-black p-8 rounded-3xl border border-slate-800 shadow-2xl relative overflow-hidden mb-8">
           <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[60px]"></div>
           <h3 className="font-black text-white text-2xl mb-4 relative z-10 flex items-center gap-3">
              <span className="bg-emerald-500 text-white p-2 rounded-xl"><Rocket className="w-6 h-6" /></span> 
              Sudah Ngerti Koding? (Pakai Framework)
            </h3>
            <p className="text-slate-300 text-sm mb-6 leading-relaxed relative z-10">
              Jika Anda ingin membuat aplikasi web kelas atas yang interaktif, lupakan coding HTML secara manual. Mulailah dengan <span className="font-bold text-white">Automated Web Scaffolding</span> (pembuat kerangka proyek otomatis) menggunakan Terminal / Command Prompt:
            </p>

            <div className="grid sm:grid-cols-2 gap-4 relative z-10 font-mono text-sm">
               <div className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-white/10 transition-colors group">
                 <div className="flex items-center gap-2 mb-3">
                   <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                   <h4 className="font-bold text-white font-sans">React / Vue via Vite</h4>
                 </div>
                 <code className="text-green-400 bg-black/50 p-2.5 rounded-lg block break-all">npm create vite@latest nama-app</code>
               </div>

               <div className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-white/10 transition-colors group">
                 <div className="flex items-center gap-2 mb-3">
                   <div className="w-3 h-3 rounded-full bg-slate-100"></div>
                   <h4 className="font-bold text-white font-sans">Next.js</h4>
                 </div>
                 <code className="text-green-400 bg-black/50 p-2.5 rounded-lg block break-all">npx create-next-app@latest nama-app</code>
               </div>

               <div className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-white/10 transition-colors group">
                 <div className="flex items-center gap-2 mb-3">
                   <div className="w-3 h-3 rounded-full bg-green-500"></div>
                   <h4 className="font-bold text-white font-sans">Nuxt.js (Vue)</h4>
                 </div>
                 <code className="text-green-400 bg-black/50 p-2.5 rounded-lg block break-all">npx nuxi@latest init nama-app</code>
               </div>

               <div className="bg-white/5 border border-white/10 p-5 rounded-2xl hover:bg-white/10 transition-colors group">
                 <div className="flex items-center gap-2 mb-3">
                   <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                   <h4 className="font-bold text-white font-sans">SvelteKit</h4>
                 </div>
                 <code className="text-green-400 bg-black/50 p-2.5 rounded-lg block break-all">npm create svelte@latest nama-app</code>
               </div>
            </div>

            <div className="mt-6 flex items-start gap-3 bg-emerald-900/30 p-4 rounded-xl border border-emerald-500/30 relative z-10 flex-col sm:flex-row">
               <Info className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
               <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed font-sans">
                 Buka terminal, jalankan salah satu perintah di atas, lalu masuk ke folder project tersebut dan jalankan <code className="bg-black/40 px-1 py-0.5 rounded text-green-300 font-mono">npm install</code>. Setelah itu kode Anda siap di-upload ke GitHub!
               </p>
            </div>
        </div>

        <p className="text-lg text-slate-800 font-black flex items-center gap-2 mt-8 mb-2">
          Langkah Berikutnya: Siapkan Lapak Online
        </p>

        <div className="grid gap-6 mt-4">
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row gap-6 items-start group hover:border-slate-300 transition-colors">
            <div className="w-16 h-16 bg-slate-100 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-slate-900 group-hover:text-white transition-colors duration-300">
              <GitBranch className="w-8 h-8 text-slate-700 group-hover:text-white" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-xl mb-2">Buat Akun GitHub (Sebagai 'Buku Resep')</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                GitHub adalah tempat untuk menyimpan folder dan kode (HTML, CSS, gambar) website Anda secara aman, rapi, dan gratis selamanya.
              </p>
              <a href="https://github.com/signup" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold bg-slate-900 text-white px-5 py-2.5 rounded-xl hover:bg-slate-800 transition-colors">
                Daftar GitHub <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-3xl border border-orange-100 shadow-sm flex flex-col md:flex-row gap-6 items-start group hover:border-orange-200 transition-colors">
            <div className="w-16 h-16 bg-orange-50 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-orange-500 transition-colors duration-300">
              <Cloud className="w-8 h-8 text-orange-500 group-hover:text-white" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-xl mb-2">Buat Akun Cloudflare (Sebagai 'Dapur')</h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                Cloudflare nanti yang akan otomatis mengambil kode dari GitHub Anda, memasaknya, lalu menampilkannya ke seluruh dunia supaya bisa diakses lewat link.
              </p>
              <a href="https://dash.cloudflare.com/sign-up" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold bg-orange-500 text-white px-5 py-2.5 rounded-xl hover:bg-orange-600 transition-colors">
                Daftar Cloudflare <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-100 p-5 rounded-2xl flex gap-4 mt-4">
          <Info className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-blue-800 leading-relaxed">
            <strong>Catatan Penting:</strong> Setelah mendaftar, pastikan Anda <strong>memverifikasi email</strong> masuk yang dikirim oleh GitHub dan Cloudflare. Jika email belum diverifikasi, biasanya ada beberapa fitur yang terkunci.
          </p>
        </div>
      </div>
    )
  },
  {
    id: 'panduan-github',
    title: '2. Upload ke GitHub',
    icon: Rocket,
    content: (
      <div className="space-y-6">
        <p className="text-lg text-slate-600 leading-relaxed">
          Tahap pertama, kita akan memindahkan file-file website yang ada di komputer Anda ke dalam GitHub. Cara paling mudah bagi pemula adalah lewat Web (drag-and-drop).
        </p>

        <div className="space-y-6 mt-6">
          <div className="flex gap-4">
             <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-black flex-shrink-0 text-lg shadow-md shadow-slate-200">1</div>
             <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex-1">
               <h4 className="font-bold text-slate-800 text-lg">Bikin Wadah (Repository) Baru</h4>
               <p className="text-sm text-slate-600 mt-2 leading-relaxed">Login ke situs <strong>github.com</strong>. Di layar utama (bagian kiri atau ujung kanan atas), cari dan klik tombol dengan tulisan <span className="inline-block bg-green-600 text-white px-2 py-1 rounded text-xs font-bold mx-1">New repository</span>.</p>
             </div>
          </div>

          <div className="flex gap-4">
             <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-black flex-shrink-0 text-lg shadow-md shadow-slate-200">2</div>
             <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex-1">
               <h4 className="font-bold text-slate-800 text-lg">Beri Nama Proyek Anda</h4>
               <p className="text-sm text-slate-600 mt-2 leading-relaxed">Isikan kotak <strong>Repository name</strong> dengan nama website tanpa spasi panjang (misalnya: <code>website-portofolio-sayang</code>). Hiraukan setelan rumit di bawahnya, langsung geser layar ke paling bawah dan klik tombol hijau <span className="inline-block bg-green-600 text-white px-2 py-1 rounded text-xs font-bold mx-1">Create repository</span>.</p>
             </div>
          </div>

          <div className="flex gap-4">
             <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-black flex-shrink-0 text-lg shadow-md shadow-slate-200">3</div>
             <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex-1">
               <h4 className="font-bold text-slate-800 text-lg">Seret Masukkan (Upload) File</h4>
               <p className="text-sm text-slate-600 mt-2 leading-relaxed mb-4">
                 Selesai dibuat, layar akan berisi instruksi kode. Anggap abaikan saja teks itu. Temukan dan klik link kecil berwarna biru: <span className="text-blue-600 font-bold underline">"uploading an existing file"</span>.
               </p>
               <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
                  <div className="p-3 bg-white rounded-xl shadow-sm"><FileCode2 className="w-6 h-6 text-blue-500" /></div>
                  <p className="text-xs text-slate-500 leading-relaxed">Jendela file terbuka: serot (drag) semua file website yang ada di dalam map (folder) komputer Anda, langsung lempar/jatuhkan ke kotak besar yang ada di GitHub browser tersebut.</p>
               </div>
             </div>
          </div>

          <div className="flex gap-4">
             <div className="w-10 h-10 rounded-full bg-slate-900 text-white flex items-center justify-center font-black flex-shrink-0 text-lg shadow-md shadow-slate-200">4</div>
             <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex-1">
               <h4 className="font-bold text-slate-800 text-lg">Simpan Permanen (Commit)</h4>
               <p className="text-sm text-slate-600 mt-2 leading-relaxed">Tunggu tulisan Loading tiap file tuntas. Apabila selesai, klik tombol hijau di bawah yaitu <span className="inline-block bg-green-600 text-white px-2 py-1 rounded text-xs font-bold mx-1">Commit changes</span>. Mantap! Kode Anda kini aman tersimpan di server GitHub.</p>
             </div>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'cek-kode',
    title: '3. Awas: Harus Cek Ini!',
    icon: FileCode2,
    content: (
      <div className="space-y-6">
        <p className="text-lg text-slate-600 leading-relaxed">
          Ada <span className="font-bold text-red-600">Kesalahan No. 1</span> yang sering menggagalkan proses pemula: Penempatan Susunan Folder.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-6">
          {/* SALAH */}
          <div className="bg-red-50 border-2 border-red-200 rounded-3xl p-6 relative overflow-hidden group">
            <div className="absolute top-4 right-4 bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest shadow-sm">❌ CONTOH SALAH (Error)</div>
            <h4 className="font-bold text-red-800 text-lg mt-8 mb-4">File "Diuselkan" Dalam Folder</h4>
            <p className="text-xs text-red-700/80 mb-4">Cloudflare akan eror karena tidak langsung menemukan file utama <code>index.html</code> begitu ia membuka wadah repository.</p>
            
            <div className="font-mono text-sm space-y-2 bg-white/60 p-4 rounded-2xl border border-red-100">
              <div className="flex items-center gap-2 text-slate-700"><span className="text-slate-400">📁</span> nama-repo-github/</div>
              <div className="ml-4 flex items-center gap-2 text-red-600 font-bold"><span className="text-orange-400">📁</span> Folder-Web-Ku/</div>
              <div className="ml-8 flex items-center gap-2 text-slate-500 opacity-50"><span className="text-blue-400">📄</span> <del>index.html</del> (Tersembunyi!)</div>
            </div>
          </div>

          {/* BENAR */}
          <div className="bg-green-50 border-2 border-green-400 rounded-3xl p-6 relative overflow-hidden group shadow-lg shadow-green-100/50">
            <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest shadow-sm">✅ BENAR (Berhasil)</div>
            <h4 className="font-bold text-green-900 text-lg mt-8 mb-4">File Langsung Terbuka</h4>
            <p className="text-xs text-green-800 mb-4">Begitu Cloudflare mengecek kode Anda, ia dengan bahagia langsung menemukan Pintu Depan dan alat-alat lainnya tanpa kebingungan mencari.</p>
            
            <div className="font-mono text-sm space-y-2 bg-white/80 p-4 rounded-2xl border border-green-200 shadow-inner">
              <div className="flex items-center gap-2 text-slate-700"><span className="text-slate-400">📁</span> nama-repo-github/</div>
              <div className="ml-4 flex justify-between items-center bg-green-100 p-2 rounded-lg">
                <span className="flex items-center gap-2 text-green-800 font-bold"><span className="text-blue-500">📄</span> index.html</span>
                <span className="text-[10px] bg-green-500 text-white px-2 rounded-full font-sans uppercase">OK</span>
              </div>
              <div className="ml-4 flex items-center gap-2 text-slate-600"><span className="text-blue-400">📄</span> style.css</div>
              <div className="ml-4 flex items-center gap-2 text-slate-600"><span className="text-orange-400">📁</span> assets/</div>
            </div>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm mt-4 text-sm text-slate-600">
          <strong>Perbaiki jika masih salah:</strong> Sebelum di-upload ke GitHub, buka dulu 'Folder-Web-Ku' di komputer. Nah, blok semua isinya lalu seret/drag semuanya. JANGAN menyeret foldernya utuh-utuh, seret <strong>isinya</strong> saja!
        </div>
      </div>
    )
  },
  {
    id: 'dashboard-cf',
    title: '4. Masuk ke Cloudflare',
    icon: LayoutDashboard,
    content: (
      <div className="space-y-6">
        <p className="text-lg text-slate-600 leading-relaxed">
          Jika persiapan dan kode siap, mari beralih meminta bagian 'Dapur' (Cloudflare) menyiapkannya. Gunakan Laptop/PC agar tampilan menu lengkap!
        </p>

        <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl overflow-hidden relative mt-6">
           <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
           
           <ol className="space-y-6 relative z-10 text-sm md:text-base">
             <li className="flex gap-4">
               <span className="font-mono text-blue-400 font-bold">1</span>
               <p className="text-slate-300">Akses dashboard Cloudflare di <a href="https://dash.cloudflare.com" target="_blank" rel="noreferrer" className="text-white font-bold underline">dash.cloudflare.com</a> lalu Login pakai akun baru.</p>
             </li>
             <li className="flex gap-4">
               <span className="font-mono text-blue-400 font-bold">2</span>
               <div>
                  <p className="text-slate-300">Tengok pada <strong>Deretan Menu kiri atas layar (Sidebar)</strong>.</p>
                  <div className="mt-3 text-xs bg-black/40 p-4 rounded-xl border border-white/5 inline-block text-slate-400 font-mono leading-relaxed space-y-2">
                    <div className="flex items-center gap-2">☁️ Websites</div>
                    <div className="flex items-center gap-2">🌐 Domain Registration</div>
                    <div className="flex items-center gap-2 bg-blue-600/30 text-white font-bold px-3 py-2 rounded-lg outline outline-1 outline-blue-500 shadow-lg shadow-blue-500/20">
                       ⚡ Workers & Pages &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;← (Klik yang Ini!)
                    </div>
                    <div className="flex items-center gap-2">🛡️ Zero Trust</div>
                  </div>
               </div>
             </li>
             <li className="flex gap-4">
               <span className="font-mono text-blue-400 font-bold">3</span>
               <div>
                 <p className="text-slate-300">Masuk layar baru. Di bagian agak tengah ke atas-kanan, cari dan tekan menu tombol kotak biru <span className="inline-block bg-blue-600 px-3 py-1 rounded text-white font-bold text-xs mt-1">Create application</span>.</p>
               </div>
             </li>
             <li className="flex gap-4">
               <span className="font-mono text-blue-400 font-bold">4</span>
               <div>
                 <p className="text-slate-300">Banyak opsi kotak. Harap cermati tab menu atas layar. Klik tab pilihan bertuliskan <span className="inline-block border-b-2 border-blue-500 font-bold text-white px-2 mt-1">Pages</span>.</p>
               </div>
             </li>
             <li className="flex gap-4 items-center">
               <span className="font-mono text-blue-400 font-bold">5</span>
               <div>
                 <p className="text-slate-300">Geser mouse ke sedikit bawah, temukan opsi "Import existing", lalu klik panah <span className="inline-block bg-white text-black px-3 py-1 rounded shadow text-xs font-bold whitespace-nowrap mt-1"><GitBranch className="w-3 h-3 inline mr-1 -mt-0.5" /> Connect to Git</span>.</p>
               </div>
             </li>
           </ol>
        </div>
      </div>
    )
  },
  {
    id: 'hubungkan-git',
    title: '5. Sinkronkan dengan GitHub',
    icon: ShieldCheck,
    content: (
      <div className="space-y-6">
        <p className="text-lg text-slate-600 leading-relaxed">
          Cloudflare memohon izin sinkronisasi. Ia butuh dihubungkan secara teknis terlebih dahulu ke profil GitHub pribadi Anda. Tenang, klik-klik sedikit saja!
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-6">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
             <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-4"><ShieldCheck className="w-6 h-6" /></div>
             <h4 className="font-bold text-slate-800 mb-2">Pop-up Layar Izin</h4>
             <p className="text-sm text-slate-500 leading-relaxed">
               Di tahapan terakhir Klik "Connect to Git", Anda bakal otomatis menjumpai popup atau tab baru loncat ganti ke tampilan GitHub. Anda mungkin diharuskan ketik user passwordnya lagi demi keamanan (Login ulang biasa).
             </p>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
             <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center text-green-600 mb-4"><CheckCircle2 className="w-6 h-6" /></div>
             <h4 className="font-bold text-slate-800 mb-2">Bebaskan Izin ke Semua (Tergampang)</h4>
             <p className="text-sm text-slate-500 leading-relaxed">
               Di layar konfirmasi Anda menjumpai pertanyaan instalasi ini berlaku untuk reposotori (wadah) mana. Sangat diisembuhkan pilih lingkaran yang isinya bertulisan <strong className="text-slate-800 bg-slate-100 p-0.5 rounded">All repositories</strong> agar ke depan bebas macet.
             </p>
          </div>
        </div>

        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-200 text-center mt-4">
           <p className="text-sm text-slate-600 mb-4">Temukan di scroll bawah-bawah ada tombol hijau terang begini. Silahkan pencet!</p>
           <button className="bg-green-600 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-green-200/50 flex items-center gap-2 mx-auto pointer-events-none">
             Install & Authorize <CheckCircle2 className="w-5 h-5" />
           </button>
           <p className="text-xs text-slate-400 mt-4 italic">Berhasil izin terkoneksi. Biasanya lalu otomatis terhempas balik lagi mendarat ke halaman Cloudflare awal tadi.</p>
        </div>
      </div>
    )
  },
  {
    id: 'konfigurasi',
    title: '6. Pilih & Bangun Jembatan',
    icon: Settings,
    content: (
      <div className="space-y-6">
        <p className="text-lg text-slate-600 leading-relaxed">
          Perlihatkan yang mana proyek Anda? Mari tuntun si Cloudflare bagaimana mencampur gado-gadonya (setup pemahaman mesin). 
        </p>
        
        <div className="space-y-4">
          <div className="flex gap-4 p-5 border-l-4 border-slate-800 bg-white shadow-sm rounded-r-xl">
             <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600 text-sm flex-shrink-0">1</div>
             <div>
               <p className="text-base text-slate-800 font-bold">Pilih Proyek Spesifiknya</p>
               <p className="text-sm text-slate-600 mt-2 leading-relaxed">Layar Cloudflare menyodorkan semua list nama wadah yang nongkrong di GitHub. Sorot (klik) pada nama projek Anda tadi (ex: <code>website-portofolio-sayang</code>). Usai disorot ada highlight agak keabu-abuan. Lantas bergegas pencet tombol biru <span className="font-bold border bg-blue-50 text-blue-600 px-2 rounded mx-1">Begin setup</span> di siku kanan layar bawah.</p>
             </div>
          </div>
          
          <div className="flex gap-4 p-5 border-l-4 border-blue-500 bg-blue-50/40 shadow-sm rounded-r-xl">
             <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600 text-sm flex-shrink-0">2</div>
             <div className="w-full">
               <p className="text-base text-slate-800 font-bold mb-2">Build Settings (Garis Finish! Fokus Sini)</p>
               <p className="text-sm text-slate-600 mb-5 leading-relaxed">Di form konfirmasi ini Anda boleh menamakannya ulang sesuai hati jika mau di kotak Project Name. Scroll form terus ke sisi bawah cari grup spesifik bernama <strong>Build settings</strong>.</p>
               <div className="flex flex-col gap-5">
                 
                 <div className="bg-white p-5 rounded-xl shadow-sm border border-orange-200 hover:border-orange-400 transition-colors">
                    <div className="inline-flex bg-orange-100 text-orange-800 text-[11px] uppercase font-black px-3 py-1 rounded-full mb-3 shadow-[inset_0_-2px_4px_rgba(0,0,0,0.05)]">Kalo Cuma HTML Biasa (Standard)</div>
                    <div className="flex flex-wrap gap-4 text-sm text-slate-600 mt-2">
                      <div className="flex-1 min-w-[200px]">
                        <span className="font-semibold block mb-1">Framework preset:</span>
                        <div className="bg-slate-100 p-2 rounded text-slate-800 font-mono text-center">None</div>
                      </div>
                      <div className="flex-1 min-w-[200px]">
                        <span className="font-semibold block mb-1">Build command:</span>
                        <div className="bg-slate-50 p-2 rounded text-slate-400 italic font-mono text-center">(kosongkan)</div>
                      </div>
                      <div className="flex-1 min-w-[200px]">
                        <span className="font-semibold block mb-1">Build output:</span>
                        <div className="bg-slate-100 p-2 rounded text-slate-800 font-mono text-center">/</div>
                      </div>
                    </div>
                 </div>

                 <div className="bg-gradient-to-br from-white to-indigo-50/50 p-5 rounded-xl shadow-sm border border-indigo-200">
                    <div className="inline-flex bg-indigo-100 text-indigo-800 text-[11px] uppercase font-black px-3 py-1 rounded-full mb-3">Kalo Pro Pakai Framework (Gaya Modern)</div>
                    <div className="text-sm text-slate-600 mt-2 space-y-4">
                      <p>Andai kata website Anda hasil racikan kompleks mesin terkini. Klik pada <strong>Framework preset</strong> dan pilih salah satu alat kalian. Kolom <em>Command</em> dan <em>Output</em> biasanya akan otomatis terisi seperti ini:</p>
                      
                      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
                        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden group">
                          <div className="absolute top-0 right-0 w-16 h-16 bg-slate-900/5 rounded-full blur-xl group-hover:bg-slate-900/10 transition-colors"></div>
                          <h5 className="font-bold text-slate-800 mb-3 flex items-center gap-2 relative z-10"><span className="w-2.5 h-2.5 rounded-full bg-slate-900"></span> Next.js</h5>
                          <ul className="text-[11px] space-y-2 text-slate-600 font-mono relative z-10">
                            <li><span className="text-slate-400 font-sans text-[10px] uppercase tracking-wider block mb-0.5">Preset</span> <div className="bg-slate-50 py-1.5 px-2 rounded font-semibold text-slate-800 border border-slate-100">Next.js</div></li>
                            <li><span className="text-slate-400 font-sans text-[10px] uppercase tracking-wider block mb-0.5">Cmd</span> <div className="bg-slate-50 py-1.5 px-2 rounded border border-slate-100 overflow-x-auto text-nowrap [&::-webkit-scrollbar]:hidden">npx @cloudflare/next-on-pages</div></li>
                            <li><span className="text-slate-400 font-sans text-[10px] uppercase tracking-wider block mb-0.5">Output</span> <div className="bg-slate-50 py-1.5 px-2 rounded border border-slate-100 overflow-x-auto text-nowrap [&::-webkit-scrollbar]:hidden">.vercel/output/static</div></li>
                          </ul>
                        </div>
                        
                        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden group">
                          <div className="absolute top-0 right-0 w-16 h-16 bg-green-500/5 rounded-full blur-xl group-hover:bg-green-500/10 transition-colors"></div>
                          <h5 className="font-bold text-slate-800 mb-3 flex items-center gap-2 relative z-10"><span className="w-2.5 h-2.5 rounded-full bg-green-500"></span> Nuxt.js</h5>
                          <ul className="text-[11px] space-y-2 text-slate-600 font-mono relative z-10">
                            <li><span className="text-slate-400 font-sans text-[10px] uppercase tracking-wider block mb-0.5">Preset</span> <div className="bg-slate-50 py-1.5 px-2 rounded font-semibold text-slate-800 border border-slate-100">Nuxt.js</div></li>
                            <li><span className="text-slate-400 font-sans text-[10px] uppercase tracking-wider block mb-0.5">Cmd</span> <div className="bg-slate-50 py-1.5 px-2 rounded border border-slate-100 overflow-x-auto text-nowrap [&::-webkit-scrollbar]:hidden">npm run generate</div></li>
                            <li><span className="text-slate-400 font-sans text-[10px] uppercase tracking-wider block mb-0.5">Output</span> <div className="bg-slate-50 py-1.5 px-2 rounded border border-slate-100 overflow-x-auto text-nowrap [&::-webkit-scrollbar]:hidden">.output/public</div></li>
                          </ul>
                        </div>

                        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden group">
                          <div className="absolute top-0 right-0 w-16 h-16 bg-orange-500/5 rounded-full blur-xl group-hover:bg-orange-500/10 transition-colors"></div>
                          <h5 className="font-bold text-slate-800 mb-3 flex items-center gap-2 relative z-10"><span className="w-2.5 h-2.5 rounded-full bg-orange-500"></span> SvelteKit</h5>
                          <ul className="text-[11px] space-y-2 text-slate-600 font-mono relative z-10">
                            <li><span className="text-slate-400 font-sans text-[10px] uppercase tracking-wider block mb-0.5">Preset</span> <div className="bg-slate-50 py-1.5 px-2 rounded font-semibold text-slate-800 border border-slate-100">SvelteKit</div></li>
                            <li><span className="text-slate-400 font-sans text-[10px] uppercase tracking-wider block mb-0.5">Cmd</span> <div className="bg-slate-50 py-1.5 px-2 rounded border border-slate-100 overflow-x-auto text-nowrap [&::-webkit-scrollbar]:hidden">npm run build</div></li>
                            <li><span className="text-slate-400 font-sans text-[10px] uppercase tracking-wider block mb-0.5">Output</span> <div className="bg-slate-50 py-1.5 px-2 rounded border border-slate-100 overflow-x-auto text-nowrap [&::-webkit-scrollbar]:hidden">.svelte-kit/cloudflare</div></li>
                          </ul>
                        </div>

                        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden group">
                          <div className="absolute top-0 right-0 w-16 h-16 bg-purple-500/5 rounded-full blur-xl group-hover:bg-purple-500/10 transition-colors"></div>
                          <h5 className="font-bold text-slate-800 mb-3 flex items-center gap-2 relative z-10"><span className="w-2.5 h-2.5 rounded-full bg-purple-500"></span> Vite / React</h5>
                          <ul className="text-[11px] space-y-2 text-slate-600 font-mono relative z-10">
                            <li><span className="text-slate-400 font-sans text-[10px] uppercase tracking-wider block mb-0.5">Preset</span> <div className="bg-slate-50 py-1.5 px-2 rounded font-semibold text-slate-800 border border-slate-100">Vite</div></li>
                            <li><span className="text-slate-400 font-sans text-[10px] uppercase tracking-wider block mb-0.5">Cmd</span> <div className="bg-slate-50 py-1.5 px-2 rounded border border-slate-100 overflow-x-auto text-nowrap [&::-webkit-scrollbar]:hidden">npm run build</div></li>
                            <li><span className="text-slate-400 font-sans text-[10px] uppercase tracking-wider block mb-0.5">Output</span> <div className="bg-slate-50 py-1.5 px-2 rounded border border-slate-100 overflow-x-auto text-nowrap [&::-webkit-scrollbar]:hidden">dist</div></li>
                          </ul>
                        </div>
                      </div>
                      
                      <div className="bg-green-100/40 p-3 rounded-xl text-green-800 flex gap-3 font-medium mt-4 items-center">
                         <CheckCircle2 className="w-6 h-6 flex-shrink-0 text-green-600" />
                         <span className="text-sm">Bila Preset dipilih, otomatis kolom setting di bawahnya ikut menyesuaikan. Lanjut!!</span>
                      </div>
                    </div>
                 </div>

               </div>
             </div>
          </div>

          <div className="flex gap-4 p-5 border-l-4 border-purple-500 bg-purple-50/40 shadow-sm rounded-r-xl">
             <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center font-bold text-purple-600 text-sm flex-shrink-0">3</div>
             <div className="w-full">
               <p className="text-base text-slate-800 font-bold mb-2">Alternatif: Deploy via Wrangler CLI (Tingkat Lanjut)</p>
               <p className="text-sm text-slate-600 mb-4 leading-relaxed">Jika Anda ingin mendeploy atau mengatur proyek langsung dari terminal/Command Prompt (tanpa buka dashboard), Anda bisa menggunakan <strong>Wrangler</strong>, alat resmi dari Cloudflare.</p>
               
               <div className="space-y-4">
                 <div className="bg-slate-900 rounded-xl p-4 shadow-[0_4px_20px_-5px_rgba(0,0,0,0.3)] border border-slate-800 font-mono text-sm relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-colors"></div>
                    <div className="relative z-10">
                      <p className="text-slate-400 text-xs mb-2 uppercase tracking-widest font-sans font-bold flex items-center gap-2"><Zap className="w-3 h-3 text-yellow-400" /> Langkah 1: Install Wrangler</p>
                      <code className="text-green-400 block bg-black/40 p-2.5 rounded-lg border border-white/5">npm install -g wrangler</code>
                      <p className="text-slate-500 text-xs mt-3 font-sans">Menginstall Cloudflare CLI secara global di komputer Anda agar bisa dipanggil darimana saja.</p>
                    </div>
                 </div>
                 
                 <div className="bg-slate-900 rounded-xl p-4 shadow-[0_4px_20px_-5px_rgba(0,0,0,0.3)] border border-slate-800 font-mono text-sm relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full blur-2xl group-hover:bg-orange-500/10 transition-colors"></div>
                    <div className="relative z-10">
                      <p className="text-slate-400 text-xs mb-2 uppercase tracking-widest font-sans font-bold flex items-center gap-2"><Zap className="w-3 h-3 text-yellow-400" /> Langkah 2: Autentikasi Login</p>
                      <code className="text-green-400 block bg-black/40 p-2.5 rounded-lg border border-white/5">wrangler login</code>
                      <p className="text-slate-500 text-xs mt-3 font-sans">Akan membuka browser untuk konfirmasi akun Cloudflare Anda. Izinkan akses untuk melanjutkan.</p>
                    </div>
                 </div>

                 <div className="bg-slate-900 rounded-xl p-4 shadow-[0_4px_20px_-5px_rgba(0,0,0,0.3)] border border-slate-800 font-mono text-sm relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-2xl group-hover:bg-purple-500/10 transition-colors"></div>
                    <div className="relative z-10">
                      <p className="text-slate-400 text-xs mb-2 uppercase tracking-widest font-sans font-bold flex items-center gap-2"><Zap className="w-3 h-3 text-yellow-400" /> Langkah 3: Deploy Proyek</p>
                      <code className="text-green-400 block bg-black/40 p-2.5 rounded-lg border border-white/5 text-xs sm:text-sm overflow-x-auto">wrangler pages deploy &lt;NAMA_FOLDER_OUTPUT&gt;</code>
                      <div className="text-slate-400 text-xs mt-4 font-sans space-y-2 bg-slate-800/50 p-3 rounded-lg border border-slate-700/50">
                         <p className="text-slate-300 font-semibold mb-2">Contoh folder output sesuai framework:</p>
                         <ul className="list-disc pl-4 space-y-1">
                            <li><strong className="text-slate-200 font-mono text-[10px]">HTML Biasa:</strong> <code className="text-blue-300 font-mono">wrangler pages deploy .</code> (titik = folder saat ini)</li>
                            <li><strong className="text-slate-200 font-mono text-[10px]">React/Vite:</strong> <code className="text-blue-300 font-mono">wrangler pages deploy dist</code></li>
                            <li><strong className="text-slate-200 font-mono text-[10px]">Next.js:</strong> <code className="text-blue-300 font-mono">wrangler pages deploy .vercel/output/static</code></li>
                         </ul>
                      </div>
                    </div>
                 </div>
               </div>
             </div>
          </div>
        </div>
      </div>
    )
  },
  {
    id: 'deploy',
    title: '7. Sebarkan ke Semesta Internet',
    icon: Globe,
    content: (
      <div className="space-y-6">
        
        <div className="bg-slate-900 border border-slate-800 p-8 md:p-12 rounded-[3.5rem] text-center shadow-2xl relative overflow-hidden group">
           <div className="absolute top-0 right-0 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-700"></div>
           <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity duration-700"></div>
           
           <h3 className="text-white text-3xl font-black mb-6 relative z-10">Langkah Penghabisan🚀!</h3>
           
           <p className="text-slate-300 text-sm md:text-base mb-10 max-w-sm mx-auto relative z-10 leading-relaxed">
             Yaitu di penghujung terbawah, jangan sungkan menyentuh tombol biru solid yang bilang;
           </p>

           <div className="inline-flex items-center justify-center px-10 py-4 bg-blue-600 text-white font-black rounded-2xl shadow-[0_0_40px_-5px_rgba(37,99,235,0.4)] mb-12 relative z-10 mb-8 transform hover:scale-105 transition-transform border border-blue-500">
              Save and Deploy
           </div>

           <div className="w-full bg-slate-800/80 backdrop-blur-sm p-5 md:p-6 rounded-3xl relative z-10 max-w-md mx-auto border border-white/5 space-y-4 shadow-xl">
             <div className="w-full bg-slate-700/50 h-1.5 rounded-full overflow-hidden">
               <motion.div 
                  animate={{ x: ["-100%", "250%"] }}
                  transition={{ duration: 2.5, ease: "easeInOut", repeat: Infinity }}
                  className="w-1/2 h-full bg-gradient-to-r from-transparent via-blue-500 to-transparent"
               />
             </div>
             <div className="text-left text-xs md:text-sm font-mono text-slate-400 space-y-2.5">
               <div className="flex gap-3"><span className="text-green-400 opacity-90">[✓] OK.</span> <span>Membajak kode source Anda...</span></div>
               <div className="flex gap-3 text-white"><span className="opacity-90">[⚡] BUILD...</span> <span className="animate-pulse">Mesin dihangatkan untuk kompilasi...</span></div>
               <div className="flex gap-3 text-slate-500"><span>[ ] Tunggu.</span> <span>Melepas ke orbit publik. (biasa sekitar 1-2 menit)</span></div>
             </div>
           </div>
        </div>

        <div className="bg-green-50 p-8 rounded-[2.5rem] border-2 border-green-200 text-center mt-6 shadow-sm relative overflow-hidden">
           <div className="absolute -top-10 -right-10 text-green-100 rotate-12 opacity-50"><Globe className="w-48 h-48" /></div>
           <div className="relative z-10">
             <div className="w-20 h-20 bg-green-100 rounded-[1.5rem] flex items-center justify-center text-green-600 mx-auto mb-6 border-4 border-white shadow-lg rotate-3">
               <CheckCircle2 className="w-10 h-10" />
             </div>
             <h4 className="font-black text-green-900 text-2xl mb-3">HORE! Website Telah Mengudara</h4>
             <p className="text-sm text-green-800/80 mb-6 max-w-lg mx-auto leading-relaxed">
               Cari status hijau tebal bersiul 'Success'. Cloudflare memfasilitasi Anda link URL permanen unik yang super kencang sedunia. Klik salip membagikan ke sohib maupun calon bos. Anda bisa mengklik ke link bentuk begini:
             </p>
             <button className="bg-white border-2 border-green-200 text-blue-700 hover:text-blue-800 px-6 sm:px-8 py-3.5 rounded-2xl font-mono text-sm sm:text-base font-bold shadow-sm pointer-events-none transition-colors">
               https://website-portofolio-sayang.pages.dev <ExternalLink className="w-4 h-4 inline ml-2 -mt-1" />
             </button>
           </div>
        </div>
        
        <div className="bg-orange-50 border border-orange-200 p-6 rounded-3xl flex gap-5 md:items-center flex-col md:flex-row shadow-sm hover:shadow-md transition-shadow">
          <div className="bg-orange-100 p-3 rounded-2xl flex-shrink-0 animate-bounce">
             <Zap className="w-6 h-6 text-orange-600" />
          </div>
          <div>
            <p className="text-sm md:text-base text-orange-900 leading-relaxed">
              <strong className="font-black block mb-1">Mutiara Pamungkas (Continuous Deployment): </strong>
              Semenjak Anda tekan ini, mulai dari detik itu: Asalkan Anda merevisi ulang web (Misal tambah paragraf foto), usai disave di file lalu diseret (Commit Ulang) ke dalam GitHub barusan, <span className="bg-yellow-200/50 px-1 font-bold">Cloudflare Pages otomatis menyalin dan membetulkan tampilan terbaru sendiri otomatis tanpa harus Anda setting lagi apalagi disogok koin! Tinggal tiduran asik!</span>
            </p>
          </div>
        </div>

      </div>
    )
  }
];

// --- Main App Component ---

export default function App() {
  const [activeStep, setActiveStep] = useState(0);
  const contentRef = useRef<HTMLElement>(null);

  const handleStepChange = (newStep: number) => {
    setActiveStep(newStep);
    if (contentRef.current) {
      const top = contentRef.current.offsetTop - 100; // Account for the fixed navbar
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-indigo-100 selection:text-indigo-900 scroll-smooth pb-20">
      {/* Navbar Simple */}
      <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-xl border-b border-slate-100/50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-indigo-200 shadow-md">
              <Cloud className="text-white w-4 h-4" strokeWidth={3} />
            </div>
            <span className="font-bold text-slate-800 tracking-tight">Panduan <span className="text-indigo-600">Terperinci</span></span>
          </div>
          <div className="flex items-center gap-4">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-900 transition-colors">
              <GitBranch className="w-5 h-5" />
            </a>
            <button className="bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200 block md:hidden">
              Mulai
            </button>
            <button className="bg-slate-900 text-white px-5 py-2.5 rounded-xl text-xs font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200 hidden md:block">
              Mulai Belajar
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-600 px-4 py-1.5 rounded-full border border-indigo-100 text-[10px] font-black uppercase tracking-[0.2em]"
          >
            <Zap className="w-3 h-3 text-indigo-500 fill-indigo-500" />
            <span>Spesial Untuk Mahasiswa & Pemula</span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 leading-[1.1] tracking-tight"
          >
            Langkah Sakti Online-kan Web<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500">Gratis 100% Selamanya</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 max-w-2xl mx-auto text-sm md:text-base leading-relaxed"
          >
            Panduan rahasia langkah-demi-langkah (bahasa sangat awam) mendeploy proyek kesayangan dari rak buku GitHub Anda memelesat naik ke Angkasa Cloudflare Pages dengan performa juara.
          </motion.p>
        </div>
      </header>

      {/* Steps Content Area */}
      <main ref={contentRef} className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-12 gap-8 lg:gap-12 mt-8 lg:mt-12">
        {/* Sidebar Nav */}
        <aside className="lg:col-span-4 space-y-2">
          <div className="sticky top-24 space-y-1.5 bg-white/60 p-4 rounded-3xl border border-white shadow-xl shadow-slate-200/20 backdrop-blur-xl">
            <h4 className="px-4 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Rute Latihan</h4>
            {steps.map((step, index) => (
              <button
                key={step.id}
                onClick={() => handleStepChange(index)}
                className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all text-left relative overflow-hidden group ${
                  activeStep === index 
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]' 
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/50'
                }`}
              >
                <div className={`w-9 h-9 rounded-[10px] flex items-center justify-center transition-all ${
                  activeStep === index 
                    ? 'bg-white/20 text-white' 
                    : 'bg-white text-slate-400 shadow-[0_2px_4px_rgba(0,0,0,0.02)] group-hover:bg-indigo-50 group-hover:text-indigo-500 border border-slate-100'
                }`}>
                  {React.createElement(step.icon, { className: "w-[18px] h-[18px]" })}
                </div>
                <span className="text-[13px] font-bold tracking-tight">{step.title}</span>
                {activeStep === index && (
                  <motion.div layoutId="indicator" className="ml-auto flex items-center justify-center w-6 h-6 rounded-full bg-white/10">
                    <ChevronRight className="w-4 h-4 text-white" strokeWidth={3} />
                  </motion.div>
                )}
              </button>
            ))}
          </div>
        </aside>

        {/* Content Viewer */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.section
              key={steps[activeStep].id}
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -10 }}
              transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
              className="bg-white rounded-[2.5rem] p-6 sm:p-10 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 min-h-[500px]"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-10 overflow-hidden">
                <div className="w-16 h-16 bg-gradient-to-br from-slate-800 to-slate-900 shadow-inner rounded-2xl flex items-center justify-center text-white flex-shrink-0">
                  {React.createElement(steps[activeStep].icon, { className: "w-8 h-8 opacity-90" })}
                </div>
                <div>
                  <span className="text-[10px] sm:text-[11px] font-black text-indigo-500 uppercase tracking-widest px-2 py-1 bg-indigo-50 rounded-md border border-indigo-100/50 inline-block mb-2 sm:mb-1">Bagian {activeStep + 1} dari {steps.length}</span>
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">{steps[activeStep].title}</h2>
                </div>
              </div>

              <div className="content-rendered">
                {steps[activeStep].content}
              </div>

              {/* Navigation Buttons inside content */}
              <div className="mt-14 pt-8 border-t border-slate-100 flex flex-col-reverse sm:flex-row items-center justify-between gap-4">
                <button 
                  disabled={activeStep === 0}
                  onClick={() => handleStepChange(activeStep - 1)}
                  className={`flex items-center justify-center gap-2 text-sm font-bold transition-all w-full sm:w-auto py-3 px-6 rounded-xl ${activeStep === 0 ? 'opacity-0 pointer-events-none' : 'text-slate-500 hover:text-slate-900 border border-slate-200 hover:border-slate-300 hover:bg-slate-50'}`}
                >
                  <ArrowRight className="w-4 h-4 rotate-180" /> Mundur
                </button>
                <div className="hidden sm:flex items-center gap-1.5 opacity-30">
                   {steps.map((_, i) => (
                     <div key={i} className={`h-1.5 rounded-full transition-all ${i === activeStep ? 'w-4 bg-slate-800' : 'w-1.5 bg-slate-300'}`} />
                   ))}
                </div>
                <button 
                  onClick={() => activeStep < steps.length - 1 ? handleStepChange(activeStep + 1) : null}
                  className={`flex items-center justify-center gap-2 text-sm font-bold px-8 py-3.5 rounded-xl transition-all w-full sm:w-auto shadow-md ${activeStep === steps.length - 1 ? 'bg-orange-500 text-white hover:bg-orange-600 shadow-orange-500/20' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-600/20'}`}
                >
                  {activeStep === steps.length - 1 ? 'Selesai & Tutup Buku' : 'Langkah Selanjutnya'} 
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.section>
          </AnimatePresence>

          {/* Bottom Callout */}
          <div className="mt-12 bg-indigo-50/50 p-6 sm:p-8 rounded-[2rem] border border-indigo-100 flex flex-col sm:flex-row items-center gap-6 justify-between overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-[40px]"></div>
            <div className="flex gap-5 items-center relative z-10 w-full">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-indigo-600 flex-shrink-0 shadow-sm border border-indigo-50">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-indigo-950 text-[15px]">Masih pusing ada error?</h4>
                <p className="text-xs sm:text-sm text-indigo-900/60 leading-relaxed pr-4">Tidak usah nangis. Raba dokumentasi resmi (bahasa dewa) yang ditata Cloudflare langsung dan terpercaya. Baca sedikit-sedikit pasti paham.</p>
              </div>
            </div>
            <a href="https://developers.cloudflare.com/pages/" target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 text-xs font-bold bg-white text-indigo-600 border border-indigo-200 px-6 py-3.5 rounded-xl hover:bg-indigo-50 hover:border-indigo-300 transition-all shadow-sm whitespace-nowrap w-full sm:w-auto relative z-10">
              Dokumentasi Asli <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </main>

      {/* Simple Footer */}
      <footer className="mt-24 w-full bg-white border-t border-slate-100 py-10 mt-auto">
        <div className="max-w-7xl mx-auto px-6 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-slate-400">
             <Cloud className="w-5 h-5 fill-slate-100" />
             <span className="text-xs font-bold tracking-widest uppercase">Cloudflare Pages Guide</span>
          </div>
          <p className="text-slate-400 text-[11px] sm:text-xs font-medium">
            Ditulis dengan ❤ untuk pemula. © {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
}
