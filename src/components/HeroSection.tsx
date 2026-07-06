import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Compass, GraduationCap, ArrowRight, Award, Flame, CheckCircle } from 'lucide-react';
import { StudentProfile } from '../types';
import { sfx } from '../utils/audio';

interface HeroSectionProps {
  profile: StudentProfile;
  onRegister: (profile: StudentProfile) => void;
  completedCount: number;
  unlockedBadgeCount: number;
  onStartLearning: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  profile,
  onRegister,
  completedCount,
  unlockedBadgeCount,
  onStartLearning
}) => {
  const [name, setName] = useState(profile.name || '');
  const [school, setSchool] = useState(profile.schoolName || 'Universitas Bhayangkara Jakarta Raya');
  const [grade, setGrade] = useState(profile.className || 'VI-A');

  // Hardcoded image paths from image-generation tool
  const schoolLogoPath = '/src/assets/images/bhayangkara_logo_1783323128657.jpg';
  const heroBannerPath = '/src/assets/images/history_hero_1783322436013.jpg';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    sfx.playSuccess();
    onRegister({
      name: name.trim(),
      schoolName: school.trim(),
      className: grade.trim(),
      isRegistered: true
    });
  };

  return (
    <div id="hero-section" className="w-full max-w-6xl mx-auto px-4 py-8">
      {/* Upper School Header */}
      <div className="flex items-center justify-between border-b border-stone-200 pb-6 mb-8">
        <div className="flex items-center gap-4">
          <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-amber-600 bg-white shadow-md">
            <img
              src={schoolLogoPath}
              alt="Logo Sekolah"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
              onError={(e) => {
                // Fallback if image fails to load
                (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/school-logo/120/120';
              }}
            />
          </div>
          <div>
            <h3 className="font-serif text-lg font-bold text-stone-800 tracking-wide">
              {profile.isRegistered ? profile.schoolName : school}
            </h3>
            <p className="text-xs font-mono text-amber-700 tracking-widest uppercase flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5" /> PORTAL TUGAS WEBSITE KELOMPOK 2 • Kelas {profile.isRegistered ? profile.className : grade}
            </p>
          </div>
        </div>

        {profile.isRegistered && (
          <div className="hidden sm:flex items-center gap-6 text-sm">
            <div className="bg-amber-50 border border-amber-200/50 rounded-xl px-4 py-2 text-right">
              <span className="block text-[10px] font-mono text-amber-800 uppercase tracking-wider">Siswa Aktif</span>
              <span className="font-serif font-bold text-stone-800">{profile.name}</span>
            </div>
          </div>
        )}
      </div>

      {/* Main Hero Card Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Banner Column */}
        <div className="lg:col-span-7 flex flex-col justify-between relative rounded-3xl overflow-hidden bg-stone-900 shadow-2xl border border-stone-800 p-8 min-h-[380px] lg:min-h-[460px]">
          {/* Background Image with Dark Overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src={heroBannerPath}
              alt="Sejarah Daerahku"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-35 transition-transform duration-700 hover:scale-105"
              onError={(e) => {
                // Fallback
                (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/indonesian-history/1200/800?blur=1';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/60 to-transparent"></div>
          </div>

          {/* Banner Tag */}
          <div className="relative z-10 self-start">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-mono font-medium tracking-wide bg-amber-500/20 text-amber-300 border border-amber-500/30 backdrop-blur-md">
              <Compass className="w-3.5 h-3.5 animate-spin-slow" /> Eksplorasi Keberagaman Lokal
            </span>
          </div>

          {/* Typography & Title */}
          <div className="relative z-10 mt-auto">
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight tracking-tight mb-4">
              Menjelajahi Sejarah &amp; Warisan Budaya <span className="text-amber-400">Daerah Kita</span>
            </h1>
            <p className="text-sm sm:text-base text-stone-300 max-w-xl leading-relaxed mb-6">
              Mengenal cerita masa lalu, mengidentifikasi peninggalan bernilai tinggi, dan bersiap menjadi pelindung kebudayaan daerah untuk masa depan yang gemilang.
            </p>

            {/* If registered, show current progress */}
            {profile.isRegistered && (
              <div className="flex flex-wrap gap-4 items-center border-t border-stone-800 pt-6">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/25 flex items-center justify-center text-amber-400">
                    <CheckCircle className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-stone-400 font-mono uppercase">Progres Materi</span>
                    <span className="text-xs text-white font-bold">{completedCount} dari 4 Selesai</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-stone-400 font-mono uppercase">Lencana Budaya</span>
                    <span className="text-xs text-white font-bold">{unlockedBadgeCount} Diperoleh</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Column (Registration or Welcome Panel) */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          {!profile.isRegistered ? (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-stone-50 border border-stone-200/80 rounded-3xl p-8 shadow-md"
            >
              <h2 className="font-serif text-2xl font-bold text-stone-800 mb-2">Mulai Petualanganmu!</h2>
              <p className="text-sm text-stone-600 mb-6 leading-relaxed">
                Silakan isi namamu terlebih dahulu untuk mempersonalisasi lembar kerja siswa interaktif dan sertifikat kelulusan sejarah daerah.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-mono font-medium text-stone-700 uppercase tracking-wider mb-2">
                    Nama Lengkap Siswa
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Masukkan nama lengkapmu..."
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      sfx.playClick();
                    }}
                    className="w-full px-4 py-3 rounded-xl border border-stone-300 bg-white text-stone-800 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all placeholder:text-stone-400 shadow-inner"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-medium text-stone-700 uppercase tracking-wider mb-2">
                      Nama Sekolah
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: SD Negeri 1"
                      value={school}
                      onChange={(e) => setSchool(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 bg-white text-stone-800 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all placeholder:text-stone-400 shadow-inner"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono font-medium text-stone-700 uppercase tracking-wider mb-2">
                      Kelas
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: VI-B"
                      value={grade}
                      onChange={(e) => setGrade(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-stone-300 bg-white text-stone-800 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all placeholder:text-stone-400 shadow-inner"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-xl bg-stone-900 hover:bg-amber-600 text-white font-medium text-sm transition-all duration-300 shadow-lg flex items-center justify-center gap-2 group cursor-pointer"
                >
                  Daftar &amp; Masuk Kelas
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-amber-50/40 border border-amber-200/50 rounded-3xl p-8 flex flex-col justify-between h-full shadow-inner"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-amber-600/10 border border-amber-600/25 flex items-center justify-center text-amber-700 mb-4">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <p className="text-xs font-mono text-amber-800 tracking-wider uppercase mb-1">Sudah Siap Belajar?</p>
                <h2 className="font-serif text-3xl font-black text-stone-800 mb-3">Selamat Datang Kembali, {profile.name}!</h2>
                <p className="text-sm text-stone-600 leading-relaxed mb-6">
                  Kamu telah mendaftar sebagai siswa kelas <span className="font-bold text-stone-800">{profile.className}</span> dari <span className="font-bold text-stone-800">{profile.schoolName}</span>. Mari lanjutkan pembelajaran sejarah daerah kita untuk membuka sisa lencana budaya!
                </p>
              </div>

              <div className="space-y-4">
                {completedCount === 4 ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-600 shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <span className="text-xs text-stone-700 leading-normal">
                      Hebat! Semua materi sudah selesai dibaca. Silakan selesaikan <strong>Asesmen Sumatif</strong> untuk mencetak sertifikat kelulusanmu!
                    </span>
                  </div>
                ) : (
                  <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-700 shrink-0">
                      <Flame className="w-4 h-4 animate-bounce" />
                    </div>
                    <span className="text-xs text-stone-700 leading-normal">
                      Kamu memiliki <strong className="text-amber-800">{4 - completedCount} materi lagi</strong> untuk diselesaikan. Yuk selesaikan dan kumpulkan lencana pelindung cagar budaya!
                    </span>
                  </div>
                )}

                <button
                  onClick={() => {
                    sfx.playSuccess();
                    onStartLearning();
                  }}
                  className="w-full py-4 px-6 rounded-xl bg-amber-600 hover:bg-stone-900 text-white font-medium text-sm transition-all duration-300 shadow-md flex items-center justify-center gap-2 group cursor-pointer"
                >
                  Masuk Ke Ruang Belajar
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </motion.div>
          )}
        </div>

      </div>
    </div>
  );
};
