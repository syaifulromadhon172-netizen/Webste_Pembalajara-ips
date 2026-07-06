import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, BookOpen, Shield, Award, CheckCircle2, GraduationCap, 
  ChevronRight, Lock, Home, Eye, Sparkles, BookMarked, Trophy
} from 'lucide-react';

import { LESSONS } from './data';
import { HeroSection } from './components/HeroSection';
import { InteractiveVideo } from './components/InteractiveVideo';
import { Worksheets } from './components/Worksheets';
import { AsesmenSection } from './components/AsesmenSection';
import { StudentProfile, LessonId, Lesson, AchievementBadge } from './types';
import { sfx } from './utils/audio';

const BADGES_LIST: AchievementBadge[] = [
  { id: 'badge_klasifikasi', title: 'Detektif Klasifikasi', description: 'Berhasil mengelompokkan warisan fisik dan takbenda daerah.', icon: '📜' },
  { id: 'badge_detektif', title: 'Arkeolog Cilik', description: 'Berhasil melakukan investigasi situs arkeologi Kampung Harapan.', icon: '🔍' },
  { id: 'badge_arkeolog', title: 'Penjaga Lensa Waktu', description: 'Berhasil menganalisis perbandingan teknologi masa lalu & masa kini.', icon: '⌛' },
  { id: 'badge_pelindung', title: 'Pelindung Warisan Budaya', description: 'Berhasil membuat janji ikrar moral pelestarian budaya.', icon: '🛡️' },
  { id: 'badge_kelulusan', title: 'Bintang Sejarawan', description: 'Lulus ujian Asesmen Sumatif sejarah daerah dengan nilai di atas KKM.', icon: '⭐' }
];

export default function App() {
  // --- STATE DECLARATIONS ---
  const [student, setStudent] = useState<StudentProfile>({
    name: '',
    schoolName: 'Universitas Bhayangkara Jakarta Raya',
    className: 'VI-A',
    isRegistered: false
  });

  const [completedLessons, setCompletedLessons] = useState<LessonId[]>([]);
  const [completedVideos, setCompletedVideos] = useState<LessonId[]>([]);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [unlockedBadges, setUnlockedBadges] = useState<AchievementBadge[]>([]);
  const [currentLessonId, setCurrentLessonId] = useState<LessonId | null>(null);
  
  // Tabs inside the active lesson: 'eksplorasi' | 'video' | 'worksheet'
  const [activeLessonTab, setActiveLessonTab] = useState<'eksplorasi' | 'video' | 'worksheet'>('eksplorasi');
  
  // For vocabulary modal
  const [activeVocabulary, setActiveVocabulary] = useState<{ term: string; definition: string } | null>(null);

  // --- LOCAL STORAGE PERSISTENCE ---
  useEffect(() => {
    const savedStudent = localStorage.getItem('sejarah_student');
    const savedCompleted = localStorage.getItem('sejarah_completed');
    const savedVideos = localStorage.getItem('sejarah_videos');
    const savedScores = localStorage.getItem('sejarah_scores');
    const savedBadges = localStorage.getItem('sejarah_badges');

    if (savedStudent) setStudent(JSON.parse(savedStudent));
    if (savedCompleted) setCompletedLessons(JSON.parse(savedCompleted));
    if (savedVideos) setCompletedVideos(JSON.parse(savedVideos));
    if (savedScores) setScores(JSON.parse(savedScores));
    
    if (savedBadges) {
      const ids: string[] = JSON.parse(savedBadges);
      setUnlockedBadges(BADGES_LIST.map(b => ids.includes(b.id) ? { ...b, unlockedAt: new Date().toLocaleDateString() } : b));
    } else {
      setUnlockedBadges(BADGES_LIST);
    }
  }, []);

  const saveToLocalStorage = (
    updatedStudent: StudentProfile,
    updatedCompleted: LessonId[],
    updatedVideos: LessonId[],
    updatedScores: Record<string, number>,
    updatedBadgeIds: string[]
  ) => {
    localStorage.setItem('sejarah_student', JSON.stringify(updatedStudent));
    localStorage.setItem('sejarah_completed', JSON.stringify(updatedCompleted));
    localStorage.setItem('sejarah_videos', JSON.stringify(updatedVideos));
    localStorage.setItem('sejarah_scores', JSON.stringify(updatedScores));
    localStorage.setItem('sejarah_badges', JSON.stringify(updatedBadgeIds));
  };

  // --- REGISTRATION ---
  const handleRegister = (newProfile: StudentProfile) => {
    setStudent(newProfile);
    saveToLocalStorage(newProfile, completedLessons, completedVideos, scores, unlockedBadges.filter(b => b.unlockedAt).map(b => b.id));
  };

  const handleLogOut = () => {
    sfx.playClick();
    if (window.confirm('Apakah kamu yakin ingin mereset seluruh progres belajarmu?')) {
      localStorage.clear();
      setStudent({ name: '', schoolName: 'SD Negeri Harapan Bangsa', className: 'VI-A', isRegistered: false });
      setCompletedLessons([]);
      setCompletedVideos([]);
      setScores({});
      setUnlockedBadges(BADGES_LIST);
      setCurrentLessonId(null);
    }
  };

  // --- LESSON PROGRESS & CHECKS ---
  const handleVideoComplete = (lessonId: LessonId) => {
    if (!completedVideos.includes(lessonId)) {
      const newVideos = [...completedVideos, lessonId];
      setCompletedVideos(newVideos);
      sfx.playSuccess();
      
      // Auto switch to Worksheet tab to guide student
      setActiveLessonTab('worksheet');
      
      saveToLocalStorage(student, completedLessons, newVideos, scores, unlockedBadges.filter(b => b.unlockedAt).map(b => b.id));
    }
  };

  const handleWorksheetComplete = (scoreValue: number, badgeId: string, badgeTitle: string) => {
    if (!currentLessonId) return;

    let newCompleted = [...completedLessons];
    if (!newCompleted.includes(currentLessonId)) {
      newCompleted.push(currentLessonId);
    }

    const newScores = { ...scores, [currentLessonId]: scoreValue };
    
    // Unlock badge
    const newBadges = unlockedBadges.map(b => {
      if (b.id === badgeId && !b.unlockedAt) {
        return { ...b, unlockedAt: new Date().toLocaleDateString('id-ID') };
      }
      return b;
    });

    setCompletedLessons(newCompleted);
    setScores(newScores);
    setUnlockedBadges(newBadges);

    saveToLocalStorage(
      student,
      newCompleted,
      completedVideos,
      newScores,
      newBadges.filter(b => b.unlockedAt).map(b => b.id)
    );
  };

  const handleAsesmenComplete = (finalScore: number) => {
    let newCompleted = [...completedLessons];
    if (!newCompleted.includes('asesmen')) {
      newCompleted.push('asesmen');
    }
    const newScores = { ...scores, asesmen: finalScore };
    
    // Unlock kelulusan badge if >= 80
    const newBadges = unlockedBadges.map(b => {
      if (b.id === 'badge_kelulusan' && finalScore >= 80 && !b.unlockedAt) {
        return { ...b, unlockedAt: new Date().toLocaleDateString('id-ID') };
      }
      return b;
    });

    setCompletedLessons(newCompleted);
    setScores(newScores);
    setUnlockedBadges(newBadges);

    saveToLocalStorage(
      student,
      newCompleted,
      completedVideos,
      newScores,
      newBadges.filter(b => b.unlockedAt).map(b => b.id)
    );
  };

  const activeLesson = LESSONS.find(l => l.id === currentLessonId);
  const unlockedBadgesCount = unlockedBadges.filter(b => b.unlockedAt).length;

  return (
    <div className="min-h-screen bg-[#fcfbf9] text-stone-900 font-sans flex flex-col justify-between">
      
      {/* Header Panel */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-stone-200/60 px-6 py-4 shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div 
            onClick={() => { sfx.playClick(); setCurrentLessonId(null); }}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-xl bg-amber-600 flex items-center justify-center text-white font-serif font-bold text-lg shadow-md transition group-hover:bg-stone-900">
              S
            </div>
            <div>
              <span className="block font-serif text-sm font-black text-stone-800 tracking-wide">Sejarah Daerahku</span>
              <span className="block text-[9px] font-mono text-stone-500 uppercase tracking-widest">Portal Interaktif Kelas VI</span>
            </div>
          </div>

          {/* Student Header Profile & Progress Bar */}
          {student.isRegistered && (
            <div className="flex items-center gap-4 sm:gap-6">
              {/* Progress Indicator */}
              <div className="hidden md:flex flex-col text-right">
                <span className="text-[10px] font-mono text-stone-500 uppercase tracking-wider">Langkah Belajar</span>
                <span className="text-xs font-bold text-stone-800">
                  {completedLessons.length} dari 5 Selesai ({Math.round((completedLessons.length / 5) * 100)}%)
                </span>
                <div className="w-32 h-1.5 bg-stone-100 rounded-full overflow-hidden mt-1 border border-stone-200">
                  <div 
                    className="h-full bg-amber-500 rounded-full transition-all duration-500" 
                    style={{ width: `${(completedLessons.length / 5) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Reset Profile Link */}
              <button
                onClick={handleLogOut}
                className="text-[10px] font-mono font-bold text-stone-400 hover:text-red-600 border border-stone-200 rounded-lg px-2.5 py-1.5 transition cursor-pointer"
              >
                Reset Progres
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 w-full max-w-6xl mx-auto py-6 relative">
        <AnimatePresence mode="wait">
          {!student.isRegistered ? (
            /* HERO COMPONENT */
            <motion.div
              key="hero"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <HeroSection
                profile={student}
                onRegister={handleRegister}
                completedCount={completedLessons.length}
                unlockedBadgeCount={unlockedBadgesCount}
                onStartLearning={() => setCurrentLessonId(null)}
              />
            </motion.div>
          ) : (
            /* LEARNING INTERACTIVE STAGE & SIDEBAR */
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 px-4"
            >
              {/* Side Syllabus Learning Path Indicator */}
              <div className="lg:col-span-4 space-y-6">
                
                {/* User Card */}
                <div className="bg-stone-900 border border-stone-800 text-white rounded-3xl p-5 shadow-lg space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-600 flex items-center justify-center text-stone-950">
                      <GraduationCap className="w-5.5 h-5.5 text-white" />
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-sm tracking-wide text-stone-100">{student.name}</h4>
                      <p className="text-[10px] font-mono text-stone-400">Kelas {student.className} • {student.schoolName}</p>
                    </div>
                  </div>

                  {/* Tiny Stats */}
                  <div className="grid grid-cols-2 gap-3 border-t border-stone-800 pt-3 text-center">
                    <div>
                      <span className="block text-[8px] font-mono uppercase text-stone-400">Lencana Emas</span>
                      <span className="text-sm font-bold text-amber-400 flex items-center justify-center gap-1 mt-0.5">
                        🏆 {unlockedBadgesCount}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[8px] font-mono uppercase text-stone-400">Sertifikat</span>
                      <span className="text-sm font-bold text-emerald-400 flex items-center justify-center gap-1 mt-0.5">
                        {completedLessons.includes('asesmen') && scores.asesmen >= 80 ? '✔️ Dibuka' : '🔒 Terkunci'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Path Map Sidebar */}
                <div className="bg-white border border-stone-200/80 rounded-3xl p-5 shadow-sm space-y-4">
                  <span className="block text-[10px] font-mono uppercase text-stone-400 tracking-wider">Peta Pembelajaran</span>
                  
                  <div className="space-y-2">
                    {/* Dashboard/Home switch button */}
                    <button
                      onClick={() => { sfx.playClick(); setCurrentLessonId(null); }}
                      className={`w-full p-3 rounded-xl flex items-center gap-3 text-left text-xs font-bold transition cursor-pointer ${
                        currentLessonId === null 
                          ? 'bg-amber-500/10 text-amber-800 border border-amber-500/20' 
                          : 'bg-stone-50 border border-transparent text-stone-600 hover:bg-stone-100'
                      }`}
                    >
                      <Home className="w-4 h-4" /> Dashboard Portal
                    </button>

                    {/* Lesson Items */}
                    {LESSONS.map((lesson, idx) => {
                      const isSelected = currentLessonId === lesson.id;
                      const isCompleted = completedLessons.includes(lesson.id);
                      return (
                        <button
                          key={lesson.id}
                          onClick={() => {
                            sfx.playClick();
                            setCurrentLessonId(lesson.id);
                            setActiveLessonTab('eksplorasi');
                          }}
                          className={`w-full p-3.5 rounded-2xl border text-left flex items-start gap-3 transition cursor-pointer ${
                            isSelected
                              ? 'bg-stone-900 border-stone-900 text-white shadow-md'
                              : 'bg-white border-stone-200 text-stone-700 hover:border-amber-400/60'
                          }`}
                        >
                          <div className={`w-6 h-6 rounded-lg font-mono text-[10px] font-bold flex items-center justify-center shrink-0 ${
                            isSelected 
                              ? 'bg-amber-500 text-stone-950' 
                              : isCompleted 
                                ? 'bg-emerald-100 text-emerald-800' 
                                : 'bg-stone-100 text-stone-600'
                          }`}>
                            {isCompleted ? '✓' : `0${idx + 1}`}
                          </div>

                          <div className="flex-1">
                            <span className={`block text-[11px] font-bold leading-tight ${isSelected ? 'text-white' : 'text-stone-800'}`}>
                              {lesson.title.split(': ')[1]}
                            </span>
                            <span className="block text-[9px] font-mono text-stone-400 mt-0.5">
                              Est. Waktu: {lesson.duration}
                            </span>
                          </div>
                          
                          <ChevronRight className="w-4 h-4 text-stone-400 shrink-0 self-center" />
                        </button>
                      );
                    })}

                    {/* Assessment Item */}
                    <button
                      onClick={() => {
                        sfx.playClick();
                        setCurrentLessonId('asesmen');
                      }}
                      className={`w-full p-3.5 rounded-2xl border text-left flex items-start gap-3 transition cursor-pointer ${
                        currentLessonId === 'asesmen'
                          ? 'bg-stone-900 border-stone-900 text-white shadow-md'
                          : 'bg-amber-50/40 border-amber-200 text-stone-800 hover:border-amber-500'
                      }`}
                    >
                      <div className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
                        currentLessonId === 'asesmen' 
                          ? 'bg-amber-500 text-stone-950' 
                          : completedLessons.includes('asesmen')
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-stone-200 text-stone-500'
                      }`}>
                        {completedLessons.includes('asesmen') ? '✓' : '📝'}
                      </div>

                      <div className="flex-1">
                        <span className="block text-[11px] font-bold leading-tight">
                          Evaluasi &amp; Asesmen Sumatif
                        </span>
                        <span className="block text-[9px] font-mono text-stone-400 mt-0.5">
                          Terbuka (Semua Materi)
                        </span>
                      </div>

                      {completedLessons.length < 4 && (
                        <span className="text-[8px] font-mono font-bold text-amber-700 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20 shrink-0 self-center">
                          Akses Pintas
                        </span>
                      )}
                    </button>
                  </div>

                </div>

              </div>

              {/* Right Stage Panel (Active Display Content) */}
              <div className="lg:col-span-8">
                
                {currentLessonId === null ? (
                  /* ========================================================================= */
                  /* DASHBOARD HOME VIEW */
                  /* ========================================================================= */
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    {/* Welcome Banner Card */}
                    <div className="p-6 sm:p-8 bg-amber-50 border border-amber-200/60 rounded-3xl space-y-4">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-amber-600 animate-spin-slow" />
                        <span className="text-[10px] font-mono text-amber-800 uppercase tracking-widest font-bold">Ruang Belajar Sejarah Digital</span>
                      </div>
                      <h2 className="font-serif text-3xl font-black text-stone-800 leading-tight">
                        Selamat Belajar, <span className="text-amber-700">{student.name}</span>!
                      </h2>
                      <p className="text-xs sm:text-sm text-stone-600 leading-relaxed max-w-xl">
                        Ayo mulai dengan memilih salah satu materi sejarah dari menu sebelah kiri atau kartu-kartu materi di bawah ini. Selesaikan penayangan video penjelasan untuk membuka akses lembar kerja murid yang menantang!
                      </p>
                    </div>

                    {/* Materi Cards Grid */}
                    <div className="space-y-4">
                      <h3 className="font-serif text-lg font-bold text-stone-800">Daftar Modul Materi Pembelajaran</h3>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {LESSONS.map((lesson, idx) => {
                          const isComp = completedLessons.includes(lesson.id);
                          return (
                            <div 
                              key={lesson.id}
                              onClick={() => {
                                sfx.playClick();
                                setCurrentLessonId(lesson.id);
                                setActiveLessonTab('eksplorasi');
                              }}
                              className="bg-white border border-stone-200 rounded-2xl p-5 hover:border-amber-500 transition-all cursor-pointer shadow-sm hover:shadow-md flex flex-col justify-between group"
                            >
                              <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                  <span className="text-[9px] font-mono font-bold text-amber-700 tracking-wider bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                                    Modul {idx + 1}
                                  </span>
                                  {isComp && (
                                    <span className="text-[9px] font-mono text-emerald-600 font-bold bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100 flex items-center gap-1">
                                      ✓ Selesai
                                    </span>
                                  )}
                                </div>
                                
                                <h4 className="font-serif font-bold text-stone-800 group-hover:text-amber-700 transition">
                                  {lesson.title.split(': ')[1]}
                                </h4>
                                <p className="text-[11px] text-stone-500 leading-relaxed">
                                  {lesson.shortDescription}
                                </p>
                              </div>

                              <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-400 font-mono">
                                <span>Estimasi: {lesson.duration}</span>
                                <span className="text-stone-700 group-hover:text-amber-600 font-bold flex items-center gap-1 transition">
                                  Mulai Belajar ➔
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Badge cabinet Showcase */}
                    <div className="bg-stone-50 border border-stone-200 rounded-3xl p-6">
                      <div className="flex items-center gap-2 mb-4">
                        <Trophy className="w-5 h-5 text-amber-600" />
                        <h3 className="font-serif text-lg font-bold text-stone-800">Lemari Lencana Penghargaan Siswa</h3>
                      </div>
                      
                      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                        {unlockedBadges.map((badge) => {
                          const isUnlocked = !!badge.unlockedAt;
                          return (
                            <div 
                              key={badge.id}
                              className={`p-3.5 rounded-2xl border text-center flex flex-col items-center justify-center space-y-2 relative transition ${
                                isUnlocked 
                                  ? 'bg-white border-amber-200/80 shadow-sm' 
                                  : 'bg-stone-100/50 border-stone-200 opacity-50'
                              }`}
                              title={badge.description}
                            >
                              <span className="text-3xl filter drop-shadow">
                                {isUnlocked ? badge.icon : '🔒'}
                              </span>
                              <span className="text-[10px] font-bold text-stone-800 block leading-tight">
                                {badge.title}
                              </span>
                              {isUnlocked ? (
                                <span className="text-[8px] font-mono text-emerald-600 block bg-emerald-50 px-1.5 py-0.5 rounded">
                                  {badge.unlockedAt}
                                </span>
                              ) : (
                                <span className="text-[8px] font-mono text-stone-400 block">Terkunci</span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                  </motion.div>
                ) : currentLessonId === 'asesmen' ? (
                  /* ========================================================================= */
                  /* ASESMEN VIEW */
                  /* ========================================================================= */
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <AsesmenSection
                      student={student}
                      onAsesmenComplete={handleAsesmenComplete}
                      isCompleted={completedLessons.includes('asesmen')}
                      score={scores.asesmen || 0}
                    />
                  </motion.div>
                ) : (
                  /* ========================================================================= */
                  /* LESSON VIEW WITH TABS */
                  /* ========================================================================= */
                  activeLesson && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="space-y-6"
                    >
                      {/* Active Lesson Header and Subtitle */}
                      <div className="border-b border-stone-200 pb-4">
                        <span className="text-xs font-mono text-amber-700 tracking-wider uppercase font-bold">Modul Pembelajaran Aktif</span>
                        <h2 className="font-serif text-2xl sm:text-3xl font-black text-stone-800 tracking-tight mt-1">
                          {activeLesson.subtitle}
                        </h2>
                      </div>

                      {/* Tab navigation inside active lesson */}
                      <div className="flex border-b border-stone-200 gap-1.5 p-1 bg-stone-100 rounded-xl max-w-md">
                        <button
                          onClick={() => { sfx.playClick(); setActiveLessonTab('eksplorasi'); }}
                          className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer ${
                            activeLessonTab === 'eksplorasi'
                              ? 'bg-white text-stone-900 shadow-sm border border-stone-200'
                              : 'text-stone-600 hover:text-stone-900'
                          }`}
                        >
                          <BookMarked className="w-4 h-4" /> 1. Eksplorasi
                        </button>

                        <button
                          onClick={() => { sfx.playClick(); setActiveLessonTab('video'); }}
                          className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer ${
                            activeLessonTab === 'video'
                              ? 'bg-white text-stone-900 shadow-sm border border-stone-200'
                              : 'text-stone-600 hover:text-stone-900'
                          }`}
                        >
                          📺 2. Penjelasan Video
                        </button>

                        <button
                          onClick={() => { sfx.playClick(); setActiveLessonTab('worksheet'); }}
                          className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer ${
                            activeLessonTab === 'worksheet'
                              ? 'bg-white text-stone-900 shadow-sm border border-stone-200'
                              : completedVideos.includes(activeLesson.id) || completedLessons.includes(activeLesson.id)
                                ? 'text-stone-600 hover:text-stone-900'
                                : 'text-stone-400 cursor-not-allowed'
                          }`}
                          disabled={!completedVideos.includes(activeLesson.id) && !completedLessons.includes(activeLesson.id)}
                        >
                          ✍️ 3. Lembar Kerja
                        </button>
                      </div>

                      {/* TAB CONTENT STAGE */}
                      <div>
                        {activeLessonTab === 'eksplorasi' && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="space-y-6"
                          >
                            {/* Rich text reading section */}
                            <div className="prose max-w-none text-stone-800 bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
                              {activeLesson.fullExplanation.map((p, idx) => (
                                <p key={idx} className="text-sm leading-relaxed font-sans first-letter:text-2xl first-letter:font-bold first-letter:text-amber-800">
                                  {p}
                                </p>
                              ))}
                            </div>

                            {/* Vocabulary dictionary helper popup component */}
                            <div className="bg-stone-50 border border-stone-200 rounded-3xl p-6 space-y-4">
                              <h4 className="font-serif text-sm font-bold text-stone-800 flex items-center gap-1.5">
                                <BookOpen className="w-4 h-4 text-amber-600" /> Kosa Kata Penting (Klik istilah untuk melihat arti)
                              </h4>
                              
                              <div className="flex flex-wrap gap-2">
                                {activeLesson.vocabularies.map((vocab) => (
                                  <button
                                    key={vocab.term}
                                    onClick={() => {
                                      sfx.playClick();
                                      setActiveVocabulary(vocab);
                                    }}
                                    className="px-3 py-1.5 bg-white border border-stone-200 hover:border-amber-500 rounded-xl text-xs text-stone-700 font-bold transition shadow-sm cursor-pointer"
                                  >
                                    💡 {vocab.term}
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* Progress instruction */}
                            <div className="p-4 bg-amber-50 border border-amber-200/60 rounded-2xl flex items-center justify-between gap-4">
                              <div className="text-xs text-stone-600 leading-normal">
                                Bagus! Setelah membaca materi eksplorasi di atas, silakan lanjutkan ke tab <strong>2. Penjelasan Video</strong> untuk menyaksikan animasi pembelajaran dan membuka lembar kerja latihan!
                              </div>
                              <button
                                onClick={() => { sfx.playClick(); setActiveLessonTab('video'); }}
                                className="py-2.5 px-4 bg-stone-900 hover:bg-amber-600 text-white rounded-xl text-xs font-bold transition shrink-0 cursor-pointer"
                              >
                                Tonton Video ➔
                              </button>
                            </div>
                          </motion.div>
                        )}

                        {activeLessonTab === 'video' && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                          >
                            <InteractiveVideo
                              lesson={activeLesson}
                              onVideoComplete={() => handleVideoComplete(activeLesson.id)}
                              isCompleted={completedVideos.includes(activeLesson.id)}
                            />

                            {!completedVideos.includes(activeLesson.id) && (
                              <p className="text-center text-xs text-stone-400 italic mt-3">
                                💡 Tip: Biarkan video berputar atau klik "Slide Berikutnya" sampai akhir untuk membuka tab lembar kerja.
                              </p>
                            )}
                          </motion.div>
                        )}

                        {activeLessonTab === 'worksheet' && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                          >
                            <Worksheets
                              lessonId={activeLesson.id}
                              isCompleted={completedLessons.includes(activeLesson.id)}
                              onComplete={(scoreValue, badgeId, badgeTitle) => {
                                handleWorksheetComplete(scoreValue, badgeId, badgeTitle);
                              }}
                            />
                          </motion.div>
                        )}
                      </div>

                    </motion.div>
                  )
                )}

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Vocabulary Modal Popup */}
      <AnimatePresence>
        {activeVocabulary && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/40 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-stone-200 rounded-3xl p-6 max-w-sm w-full shadow-2xl space-y-4 relative"
            >
              <span className="text-[10px] font-mono uppercase text-amber-800 tracking-wider">Kamus Istilah Sejarah</span>
              <h4 className="font-serif text-xl font-bold text-stone-800 border-b border-stone-100 pb-2">
                {activeVocabulary.term}
              </h4>
              <p className="text-xs text-stone-600 leading-relaxed font-medium">
                {activeVocabulary.definition}
              </p>
              
              <div className="flex justify-end">
                <button
                  onClick={() => { sfx.playClick(); setActiveVocabulary(null); }}
                  className="py-2 px-4 bg-stone-900 hover:bg-amber-600 text-white rounded-xl text-xs font-bold transition cursor-pointer"
                >
                  Tutup Kamus
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Footer Bar */}
      <footer className="bg-stone-50 border-t border-stone-200/80 px-6 py-4 mt-12 text-center text-[11px] text-stone-500 font-mono">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <span>&copy; 2026 Portal Pembelajaran Sejarah Daerahku. All rights reserved.</span>
          <span>E-Learning • Universitas Bhayangkara Jakarta Raya</span>
        </div>
      </footer>

    </div>
  );
}
