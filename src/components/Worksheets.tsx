import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Check, X, Award, Shield, AlertTriangle, HelpCircle, ArrowRight, MapPin, 
  BookOpen, Eye, Compass, Smartphone, Landmark, EyeOff, RotateCcw
} from 'lucide-react';
import { sfx } from '../utils/audio';

interface WorksheetProps {
  lessonId: string;
  onComplete: (score: number, badgeId: string, badgeTitle: string) => void;
  isCompleted: boolean;
}

export const Worksheets: React.FC<WorksheetProps> = ({
  lessonId,
  onComplete,
  isCompleted
}) => {
  // --- STATE FOR MATERI 1 (Klasifikasi Peninggalan Sejarah) ---
  const initialM1Items = [
    { id: 'm1_1', name: 'Prasasti Ciaruteun', category: 'fisik', desc: 'Batu bertulis bekas tapak kaki Raja Purnawarman dari Tarumanegara.' },
    { id: 'm1_2', name: 'Tari Saman Gayo', category: 'takbenda', desc: 'Tari kelompok yang mengandalkan keharmonisan gerakan tangan dan tepukan.' },
    { id: 'm1_3', name: 'Candi Prambanan', category: 'fisik', desc: 'Kompleks kuil Hindu abad ke-9 yang megah di Yogyakarta.' },
    { id: 'm1_4', name: 'Wayang Kulit Purwa', category: 'takbenda', desc: 'Seni mendalang boneka kulit lembu bercerita tentang nilai kehidupan.' },
    { id: 'm1_5', name: 'Kitab Negarakertagama', category: 'fisik', desc: 'Kakawin tulisan Mpu Prapanca abad ke-14 tentang kemegahan Majapahit.' },
    { id: 'm1_6', name: 'Upacara Ngaben Bali', category: 'takbenda', desc: 'Ritual kremasi jenazah umat Hindu yang sarat seni dan makna penyucian.' }
  ];
  const [m1Items, setM1Items] = useState(initialM1Items);
  const [m1Selections, setM1Selections] = useState<Record<string, 'fisik' | 'takbenda' | null>>({});
  const [m1ShowResults, setM1ShowResults] = useState(false);

  // --- STATE FOR MATERI 2 (Detektif Lapangan) ---
  const [m2Hotspots, setM2Hotspots] = useState({
    site1: { name: 'Pohon Beringin Tua', found: false, questionAnswered: false, artifact: 'Koin Perunggu Dinasti Song (Abad ke-11)' },
    site2: { name: 'Sumur Batu Kuno', found: false, questionAnswered: false, artifact: 'Gentong Tanah Liat Majapahit (Abad ke-14)' },
    site3: { name: 'Balai Desa Adat', found: false, questionAnswered: false, artifact: 'Manuskrip Lontar Cerita Rakyat Lokal' }
  });
  const [activeSite, setActiveSite] = useState<string | null>(null);
  const [m2QuizAnswer, setM2QuizAnswer] = useState<number | null>(null);
  const [m2ResultsShow, setM2ResultsShow] = useState(false);

  // --- STATE FOR MATERI 3 (Lensa Waktu & Mencocokkan) ---
  const [m3SliderPos, setM3SliderPos] = useState(50); // percentage 0 - 100
  const [m3ActiveCompare, setM3ActiveCompare] = useState<'transport' | 'comms' | 'house'>('transport');
  const [m3Pairs, setM3Pairs] = useState([
    { id: 'p1', question: 'Jalur Pos Daendels (Zaman Kolonial)', matchedWith: '', correct: 'Jalan Raya Pantai Utara (Pantura) Modern' },
    { id: 'p2', question: 'Gamelan Klasik Keraton', matchedWith: '', correct: 'Seni Musik Tradisional-Modern Indonesia' },
    { id: 'p3', question: 'Bahasa Kuno Sanskerta', matchedWith: '', correct: 'Kosakata Bahasa Indonesia "Bhakti" & "Pancasila"' }
  ]);
  const m3Options = [
    'Seni Musik Tradisional-Modern Indonesia',
    'Jalan Raya Pantai Utara (Pantura) Modern',
    'Kosakata Bahasa Indonesia "Bhakti" & "Pancasila"'
  ];
  const [m3ShowResults, setM3ShowResults] = useState(false);

  // --- STATE FOR MATERI 4 (Skenario Penjaga Budaya) ---
  const [m4Answers, setM4Answers] = useState<Record<number, number | null>>({
    1: null,
    2: null,
    3: null
  });
  const [m4Commitment, setM4Commitment] = useState('');
  const [m4ShowResults, setM4ShowResults] = useState(false);

  // --- HELPER SUBMISSIONS ---
  const submitM1 = () => {
    let correctCount = 0;
    initialM1Items.forEach(item => {
      if (m1Selections[item.id] === item.category) {
        correctCount++;
      }
    });

    const score = Math.round((correctCount / initialM1Items.length) * 100);
    setM1ShowResults(true);

    if (score === 100) {
      sfx.playFanfare();
      onComplete(score, 'badge_klasifikasi', 'Detektif Klasifikasi');
    } else {
      sfx.playError();
    }
  };

  const submitM2 = () => {
    // Score based on finding all items
    sfx.playFanfare();
    onComplete(100, 'badge_detektif', 'Arkeolog Cilik');
    setM2ResultsShow(true);
  };

  const submitM3 = () => {
    let correctCount = 0;
    m3Pairs.forEach(p => {
      if (p.matchedWith === p.correct) {
        correctCount++;
      }
    });

    const score = Math.round((correctCount / m3Pairs.length) * 100);
    setM3ShowResults(true);

    if (score === 100) {
      sfx.playFanfare();
      onComplete(score, 'badge_arkeolog', 'Penjaga Lensa Waktu');
    } else {
      sfx.playError();
    }
  };

  const submitM4 = () => {
    const isAllCorrect = m4Answers[1] === 0 && m4Answers[2] === 1 && m4Answers[3] === 0;
    const hasCommitment = m4Commitment.trim().length > 5;

    if (isAllCorrect && hasCommitment) {
      sfx.playFanfare();
      onComplete(100, 'badge_pelindung', 'Pelindung Warisan Budaya');
      setM4ShowResults(true);
    } else {
      sfx.playError();
    }
  };

  const resetM1 = () => {
    sfx.playClick();
    setM1Selections({});
    setM1ShowResults(false);
  };

  const resetM3 = () => {
    sfx.playClick();
    setM3Pairs(m3Pairs.map(p => ({ ...p, matchedWith: '' })));
    setM3ShowResults(false);
  };

  const resetM4 = () => {
    sfx.playClick();
    setM4Answers({ 1: null, 2: null, 3: null });
    setM4Commitment('');
    setM4ShowResults(false);
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-8 bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-md">
      
      {/* Header */}
      <div className="border-b border-stone-100 pb-4 mb-6">
        <h3 className="font-serif text-2xl font-bold text-stone-800 flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-amber-600" /> Lembar Kerja Interaktif Siswa
        </h3>
        <p className="text-xs text-stone-500 font-mono tracking-wide uppercase mt-1">
          Uji pemahamanmu dan raih lencana penghargaan cagar budaya!
        </p>
      </div>

      {isCompleted && (
        <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-600 shrink-0">
            <Award className="w-5 h-5 animate-bounce" />
          </div>
          <div>
            <span className="block font-sans text-xs font-bold text-stone-800">Hebat! Lembar kerja ini telah kamu selesaikan!</span>
            <span className="text-[11px] text-stone-600">Kamu telah meraih nilai sempurna 100 dan berhak melangkah ke materi berikutnya.</span>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MATERI 1 WORKSHEET */}
      {/* ========================================================================= */}
      {lessonId === 'materi-1' && (
        <div className="space-y-6">
          <div className="bg-amber-50/50 p-4 rounded-2xl border border-amber-200/50">
            <h4 className="font-serif font-bold text-stone-800 text-sm mb-1">Misi Klasifikasi Warisan Luhur</h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              Di bawah ini terdapat 6 peninggalan leluhur bangsa Indonesia. Tugasmu adalah mengklasifikasikan setiap item apakah termasuk <strong>Peninggalan Fisik (Tangible)</strong> yang nyata berwujud benda, ataukah <strong>Warisan Budaya Takbenda (Intangible)</strong> yang berwujud kebudayaan hidup non-fisik.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* List of items */}
            <div className="space-y-3">
              <span className="block text-[10px] font-mono uppercase text-stone-400 tracking-wider">Daftar Peninggalan</span>
              <div className="grid grid-cols-1 gap-2.5">
                {m1Items.map((item) => {
                  const selection = m1Selections[item.id];
                  return (
                    <div 
                      key={item.id} 
                      className="p-3 bg-stone-50 border border-stone-200 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition hover:border-amber-400/60"
                    >
                      <div>
                        <span className="text-xs font-bold text-stone-800 block">{item.name}</span>
                        <span className="text-[10px] text-stone-500 leading-normal block max-w-sm">{item.desc}</span>
                      </div>

                      {/* Selectors */}
                      <div className="flex items-center gap-1.5 self-end sm:self-auto">
                        <button
                          onClick={() => {
                            if (m1ShowResults) return;
                            sfx.playClick();
                            setM1Selections(prev => ({ ...prev, [item.id]: 'fisik' }));
                          }}
                          disabled={m1ShowResults}
                          className={`px-2.5 py-1 text-[10px] font-bold rounded-lg cursor-pointer transition ${
                            selection === 'fisik' 
                              ? 'bg-amber-600 text-white' 
                              : 'bg-stone-200/60 text-stone-600 hover:bg-stone-300/60'
                          }`}
                        >
                          Fisik
                        </button>
                        <button
                          onClick={() => {
                            if (m1ShowResults) return;
                            sfx.playClick();
                            setM1Selections(prev => ({ ...prev, [item.id]: 'takbenda' }));
                          }}
                          disabled={m1ShowResults}
                          className={`px-2.5 py-1 text-[10px] font-bold rounded-lg cursor-pointer transition ${
                            selection === 'takbenda' 
                              ? 'bg-amber-600 text-white' 
                              : 'bg-stone-200/60 text-stone-600 hover:bg-stone-300/60'
                          }`}
                        >
                          Takbenda
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Results Display or Sandbox */}
            <div className="bg-stone-50/60 border border-stone-200 rounded-2xl p-5 flex flex-col justify-between">
              <div>
                <span className="block text-[10px] font-mono uppercase text-stone-400 tracking-wider mb-3">Analisis Jawaban</span>
                
                {m1ShowResults ? (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      {initialM1Items.map((item) => {
                        const selection = m1Selections[item.id];
                        const isCorrect = selection === item.category;
                        return (
                          <div key={item.id} className="flex items-center justify-between text-xs py-1 border-b border-stone-100">
                            <span className="text-stone-700">{item.name}</span>
                            <div className="flex items-center gap-2">
                              <span className="font-mono text-[10px] uppercase text-stone-400">Pilihan: {selection || 'belum diisi'}</span>
                              {isCorrect ? (
                                <span className="text-emerald-600 flex items-center font-bold text-[10px] bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200"><Check className="w-3 h-3 mr-0.5" /> Benar</span>
                              ) : (
                                <span className="text-rose-600 flex items-center font-bold text-[10px] bg-rose-50 px-2 py-0.5 rounded border border-rose-200"><X className="w-3 h-3 mr-0.5" /> Salah</span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-12 text-center text-stone-400 space-y-3">
                    <HelpCircle className="w-12 h-12 text-stone-300" />
                    <p className="text-xs max-w-xs leading-relaxed">
                      Pilihlah klasifikasi <strong className="text-stone-600">Fisik</strong> atau <strong className="text-stone-600">Takbenda</strong> untuk semua item di sebelah kiri, lalu klik tombol "Kirim Jawaban" untuk melihat nilaimu!
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-stone-200/80 flex items-center gap-3">
                {m1ShowResults ? (
                  <button
                    onClick={resetM1}
                    className="flex-1 py-2.5 rounded-xl border border-stone-300 hover:bg-stone-100 text-stone-700 font-medium text-xs transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Ulangi Lembar Kerja
                  </button>
                ) : (
                  <button
                    onClick={submitM1}
                    disabled={Object.keys(m1Selections).length < 6}
                    className="flex-1 py-3 rounded-xl bg-stone-900 hover:bg-amber-600 text-white font-medium text-xs transition shadow flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:hover:bg-stone-900"
                  >
                    Kirim Jawaban <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

          </div>
        </div>
      )}


      {/* ========================================================================= */}
      {/* MATERI 2 WORKSHEET */}
      {/* ========================================================================= */}
      {lessonId === 'materi-2' && (
        <div className="space-y-6">
          <div className="bg-amber-50/50 p-4 rounded-2xl border border-amber-200/50">
            <h4 className="font-serif font-bold text-stone-800 text-sm mb-1">Penyelidikan Detektif Sejarah Cilik</h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              Selamat datang di <strong>Kampung Harapan</strong>! Terdapat 3 situs arkeologi di desa kita yang belum didokumentasikan. Klik setiap ikon pin berwarna merah di peta bawah ini untuk menyelidiki dan menemukan harta warisan sejarah terpendam!
            </p>
          </div>

          {/* Virtual Interactive Village Map */}
          <div className="relative bg-stone-100 rounded-3xl h-72 sm:h-80 border-2 border-stone-300 shadow-inner overflow-hidden flex items-center justify-center">
            
            {/* Custom stylized map decorations */}
            <div className="absolute inset-0 z-0 opacity-10 flex flex-wrap gap-4 p-4 pointer-events-none">
              {Array.from({ length: 48 }).map((_, i) => (
                <span key={i} className="text-stone-900 font-mono text-[9px]">📍 MAP_POINT</span>
              ))}
            </div>

            {/* Simulated River / Roads */}
            <div className="absolute top-1/3 bottom-1/2 left-0 right-0 bg-blue-100/60 rotate-6 border-y border-blue-200/80 z-0 pointer-events-none"></div>
            <div className="absolute left-1/3 right-1/2 top-0 bottom-0 bg-stone-200/50 -rotate-12 border-x border-stone-300/40 z-0 pointer-events-none"></div>

            {/* Interactive Hotspot PIN 1 */}
            <button
              onClick={() => {
                sfx.playClick();
                setActiveSite('site1');
              }}
              className="absolute left-1/4 top-1/4 z-10 flex flex-col items-center group cursor-pointer"
            >
              <div className={`p-2 rounded-full shadow-lg border-2 transition ${
                m2Hotspots.site1.found ? 'bg-emerald-500 border-white text-white' : 'bg-red-500 border-white text-white animate-bounce'
              }`}>
                <MapPin className="w-5 h-5" />
              </div>
              <span className="mt-1 bg-stone-900 text-white text-[9px] font-bold px-2 py-0.5 rounded shadow">
                Situs 1: Pohon Beringin
              </span>
            </button>

            {/* Interactive Hotspot PIN 2 */}
            <button
              onClick={() => {
                sfx.playClick();
                setActiveSite('site2');
              }}
              className="absolute right-1/3 top-2/3 z-10 flex flex-col items-center group cursor-pointer"
            >
              <div className={`p-2 rounded-full shadow-lg border-2 transition ${
                m2Hotspots.site2.found ? 'bg-emerald-500 border-white text-white' : 'bg-red-500 border-white text-white animate-bounce'
              }`}>
                <MapPin className="w-5 h-5" />
              </div>
              <span className="mt-1 bg-stone-900 text-white text-[9px] font-bold px-2 py-0.5 rounded shadow">
                Situs 2: Sumur Batu
              </span>
            </button>

            {/* Interactive Hotspot PIN 3 */}
            <button
              onClick={() => {
                sfx.playClick();
                setActiveSite('site3');
              }}
              className="absolute right-1/4 top-1/3 z-10 flex flex-col items-center group cursor-pointer"
            >
              <div className={`p-2 rounded-full shadow-lg border-2 transition ${
                m2Hotspots.site3.found ? 'bg-emerald-500 border-white text-white' : 'bg-red-500 border-white text-white animate-bounce'
              }`}>
                <MapPin className="w-5 h-5" />
              </div>
              <span className="mt-1 bg-stone-900 text-white text-[9px] font-bold px-2 py-0.5 rounded shadow">
                Situs 3: Balai Desa
              </span>
            </button>

            {/* Map Overlay site info */}
            <div className="absolute top-4 left-4 bg-stone-900/90 text-white rounded-xl px-3 py-1.5 text-[10px] font-mono z-10">
              ⚡ Status Penyelidikan: <span className="font-bold text-amber-400">
                {(m2Hotspots.site1.found ? 1 : 0) + (m2Hotspots.site2.found ? 1 : 0) + (m2Hotspots.site3.found ? 1 : 0)} dari 3 Situs Terdokumentasi
              </span>
            </div>
          </div>

          {/* Hotspot Question Portal Popup */}
          {activeSite && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-amber-50 border border-amber-200 rounded-2xl p-5"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-mono uppercase text-amber-800 tracking-widest block mb-1">Investigasi Situs Aktif</span>
                  <h4 className="font-serif font-bold text-stone-800 text-lg">
                    {activeSite === 'site1' && m2Hotspots.site1.name}
                    {activeSite === 'site2' && m2Hotspots.site2.name}
                    {activeSite === 'site3' && m2Hotspots.site3.name}
                  </h4>
                </div>
                <button 
                  onClick={() => setActiveSite(null)}
                  className="p-1 rounded-full hover:bg-amber-100 text-stone-400 hover:text-stone-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Investigation Question Detail */}
              <div className="mt-4 space-y-4">
                <div className="p-3 bg-white border border-amber-200 rounded-xl">
                  <span className="text-xs text-stone-500 block mb-1">🎉 Harta Karun Ditemukan!</span>
                  <span className="text-sm font-bold text-amber-900 flex items-center gap-1.5">
                    <Compass className="w-4 h-4 text-amber-600 shrink-0" />
                    {activeSite === 'site1' && m2Hotspots.site1.artifact}
                    {activeSite === 'site2' && m2Hotspots.site2.artifact}
                    {activeSite === 'site3' && m2Hotspots.site3.artifact}
                  </span>
                </div>

                {/* Question */}
                <div className="space-y-3">
                  <p className="text-xs text-stone-700 font-medium">
                    {activeSite === 'site1' && 'Koin perunggu kuno dinasti luar negeri membuktikan bahwa di masa lalu kampung kita...'}
                    {activeSite === 'site2' && 'Gentong tanah liat dari masa Hindu-Buddha ini di masa lampau kemungkinan digunakan untuk...'}
                    {activeSite === 'site3' && 'Manuskrip tulisan tangan tua yang berisi silsilah keluarga adat bertujuan untuk...'}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activeSite === 'site1' && (
                      <>
                        <button
                          onClick={() => {
                            sfx.playSuccess();
                            setM2Hotspots(prev => ({
                              ...prev,
                              site1: { ...prev.site1, found: true, questionAnswered: true }
                            }));
                            setActiveSite(null);
                          }}
                          className="p-2.5 bg-white border border-stone-200 rounded-xl text-left text-xs hover:border-amber-500 transition cursor-pointer"
                        >
                          A. Menjadi pelabuhan/tempat perdagangan internasional.
                        </button>
                        <button
                          onClick={() => { sfx.playError(); }}
                          className="p-2.5 bg-white border border-stone-200 rounded-xl text-left text-xs hover:border-amber-500 transition cursor-pointer"
                        >
                          B. Terisolasi dan tidak pernah dikunjungi orang asing.
                        </button>
                      </>
                    )}

                    {activeSite === 'site2' && (
                      <>
                        <button
                          onClick={() => { sfx.playError(); }}
                          className="p-2.5 bg-white border border-stone-200 rounded-xl text-left text-xs hover:border-amber-500 transition cursor-pointer"
                        >
                          A. Alat komunikasi rahasia antar-prajurit perang.
                        </button>
                        <button
                          onClick={() => {
                            sfx.playSuccess();
                            setM2Hotspots(prev => ({
                              ...prev,
                              site2: { ...prev.site2, found: true, questionAnswered: true }
                            }));
                            setActiveSite(null);
                          }}
                          className="p-2.5 bg-white border border-stone-200 rounded-xl text-left text-xs hover:border-amber-500 transition cursor-pointer"
                        >
                          B. Menyimpan cadangan air bersih atau bahan makanan pokok.
                        </button>
                      </>
                    )}

                    {activeSite === 'site3' && (
                      <>
                        <button
                          onClick={() => {
                            sfx.playSuccess();
                            setM2Hotspots(prev => ({
                              ...prev,
                              site3: { ...prev.site3, found: true, questionAnswered: true }
                            }));
                            setActiveSite(null);
                          }}
                          className="p-2.5 bg-white border border-stone-200 rounded-xl text-left text-xs hover:border-amber-500 transition cursor-pointer"
                        >
                          A. Menjaga ingatan sejarah silsilah keluarga leluhur turun-temurun.
                        </button>
                        <button
                          onClick={() => { sfx.playError(); }}
                          className="p-2.5 bg-white border border-stone-200 rounded-xl text-left text-xs hover:border-amber-500 transition cursor-pointer"
                        >
                          B. Menjadi bumbu masakan dapur di rumah sesepuh desa.
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Submit Action */}
          <div className="pt-4 border-t border-stone-200 flex items-center justify-between">
            <div className="text-xs text-stone-500">
              {((m2Hotspots.site1.found ? 1 : 0) + (m2Hotspots.site2.found ? 1 : 0) + (m2Hotspots.site3.found ? 1 : 0)) === 3 
                ? 'Semua situs berhasil diinvestigasi! Klik "Kirim Jurnal Penyelidikan" di bawah.' 
                : 'Silakan temukan dan jawab pertanyaan di semua situs di peta.'}
            </div>
            
            <button
              onClick={submitM2}
              disabled={((m2Hotspots.site1.found ? 1 : 0) + (m2Hotspots.site2.found ? 1 : 0) + (m2Hotspots.site3.found ? 1 : 0)) < 3}
              className="py-3 px-6 rounded-xl bg-stone-900 hover:bg-amber-600 text-white font-medium text-xs transition shadow flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:hover:bg-stone-900"
            >
              Kirim Jurnal Penyelidikan <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}


      {/* ========================================================================= */}
      {/* MATERI 3 WORKSHEET */}
      {/* ========================================================================= */}
      {lessonId === 'materi-3' && (
        <div className="space-y-6">
          <div className="bg-amber-50/50 p-4 rounded-2xl border border-amber-200/50">
            <h4 className="font-serif font-bold text-stone-800 text-sm mb-1">Melihat Masa Lalu Lewat Lensa Waktu</h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              Tarik slider garis pembanding di bawah untuk membandingkan wujud teknologi masa lalu dengan kecanggihan hari ini. Selanjutnya, hubungkan pengaruh pembangunan sejarah di masa lampau dengan buah kenyamanan hidup kita masa kini!
            </p>
          </div>

          {/* Interactive Comparison Slider Sandbox */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 bg-stone-50 border border-stone-200 rounded-xl p-1.5 max-w-sm">
              <button
                onClick={() => { sfx.playClick(); setM3ActiveCompare('transport'); }}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${m3ActiveCompare === 'transport' ? 'bg-amber-600 text-white' : 'text-stone-600 hover:bg-stone-100'}`}
              >
                Transportasi
              </button>
              <button
                onClick={() => { sfx.playClick(); setM3ActiveCompare('comms'); }}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${m3ActiveCompare === 'comms' ? 'bg-amber-600 text-white' : 'text-stone-600 hover:bg-stone-100'}`}
              >
                Komunikasi
              </button>
              <button
                onClick={() => { sfx.playClick(); setM3ActiveCompare('house'); }}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${m3ActiveCompare === 'house' ? 'bg-amber-600 text-white' : 'text-stone-600 hover:bg-stone-100'}`}
              >
                Arsitektur
              </button>
            </div>

            {/* Slider Container */}
            <div className="relative h-64 rounded-2xl overflow-hidden bg-stone-900 border border-stone-800 select-none">
              
              {/* Left Side: Past Content */}
              <div className="absolute inset-0 bg-stone-950 flex flex-col justify-end p-6 pr-12 text-left">
                <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest block mb-1">Masa Lalu (Masa Kerajaan/Kolonial)</span>
                <h4 className="font-serif text-lg font-bold text-stone-200">
                  {m3ActiveCompare === 'transport' && 'Kereta Kuda & Delman Tradisional'}
                  {m3ActiveCompare === 'comms' && 'Goresan Daun Lontar & Kurir Pos Jalan kaki'}
                  {m3ActiveCompare === 'house' && 'Rumah Joglo Kayu jati Tanpa Paku Logam'}
                </h4>
                <p className="text-[11px] text-stone-400 mt-1 max-w-sm">
                  {m3ActiveCompare === 'transport' && 'Perjalanan antardaerah membutuhkan waktu berhari-hari menerabas hutan rimba.'}
                  {m3ActiveCompare === 'comms' && 'Kabar penting ditulis perlahan di atas daun rontal lalu diantar berminggu-minggu.'}
                  {m3ActiveCompare === 'house' && 'Kayu-kayu dirakit menggunakan pasak tradisional, kokoh menahan gempa bumi.'}
                </p>
              </div>

              {/* Right Side: Present Content with Slider width overlay */}
              <div 
                className="absolute inset-y-0 right-0 bg-stone-50 border-l border-white/20 flex flex-col justify-end p-6 pl-12 text-left overflow-hidden"
                style={{ left: `${m3SliderPos}%` }}
              >
                <div className="absolute inset-0 bg-stone-50 z-0"></div>
                <div className="relative z-10 w-full">
                  <span className="text-[10px] font-mono text-emerald-700 uppercase tracking-widest block mb-1">Masa Kini (Masa Digital)</span>
                  <h4 className="font-serif text-lg font-bold text-stone-800">
                    {m3ActiveCompare === 'transport' && 'KRL Listrik & Kereta Cepat Jakarta-Bandung'}
                    {m3ActiveCompare === 'comms' && 'Sinyal Gawai Pintar & Panggilan Video Real-time'}
                    {m3ActiveCompare === 'house' && 'Gedung Beton Bertingkat & Apartemen Minimalis'}
                  </h4>
                  <p className="text-[11px] text-stone-600 mt-1 max-w-sm">
                    {m3ActiveCompare === 'transport' && 'Kecepatan mencapai 350 km/jam, memangkas waktu perjalanan secara efisien.'}
                    {m3ActiveCompare === 'comms' && 'Gawai pintar menghubungkan jutaan manusia secara instan melintasi samudera.'}
                    {m3ActiveCompare === 'house' && 'Memanfaatkan lahan sempit perkotaan untuk tempat hunian ribuan keluarga.'}
                  </p>
                </div>
              </div>

              {/* Slider Drag Bar Trigger */}
              <input
                type="range"
                min="0"
                max="100"
                value={m3SliderPos}
                onChange={(e) => {
                  setM3SliderPos(parseInt(e.target.value));
                  if (parseInt(e.target.value) % 5 === 0) sfx.playClick();
                }}
                className="absolute inset-x-0 bottom-0 top-0 opacity-0 w-full h-full cursor-col-resize z-25"
              />

              {/* Custom Sliding Line Decorator */}
              <div 
                className="absolute inset-y-0 w-1 bg-amber-500 shadow-[0_0_10px_#f59e0b] pointer-events-none z-20 flex items-center justify-center"
                style={{ left: `${m3SliderPos}%` }}
              >
                <div className="w-6 h-6 rounded-full bg-amber-500 text-stone-900 border border-white flex items-center justify-center font-bold text-xs select-none shadow-lg">
                  ↔️
                </div>
              </div>
            </div>
            
            <p className="text-[10px] text-stone-400 text-center italic">
              Geser lingkaran kuning di atas ke kiri dan kanan untuk membelah waktu!
            </p>
          </div>

          {/* Interactive Matching Game */}
          <div className="space-y-4 pt-4 border-t border-stone-200">
            <span className="block text-[11px] font-mono uppercase text-stone-400 tracking-wider">Latihan Hubungan Sejarah</span>
            <div className="space-y-3">
              {m3Pairs.map((pair, idx) => (
                <div key={pair.id} className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center bg-stone-50 border border-stone-200 rounded-xl p-3">
                  <div className="text-xs font-bold text-stone-700 flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-stone-200 text-stone-700 text-[10px] font-mono flex items-center justify-center">{idx + 1}</span>
                    {pair.question}
                  </div>

                  <div>
                    <select
                      value={pair.matchedWith}
                      disabled={m3ShowResults}
                      onChange={(e) => {
                        sfx.playClick();
                        setM3Pairs(prev => prev.map(p => p.id === pair.id ? { ...p, matchedWith: e.target.value } : p));
                      }}
                      className="w-full px-3 py-1.5 bg-white border border-stone-300 text-stone-800 text-xs rounded-lg focus:outline-none focus:ring-1 focus:ring-amber-500"
                    >
                      <option value="">-- Hubungkan Pengaruh Hari Ini --</option>
                      {m3Options.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Submit Action */}
          <div className="pt-4 border-t border-stone-200/80 flex items-center justify-between">
            <div>
              {m3ShowResults && (
                <div className="text-xs font-bold font-mono">
                  Jawaban Benar:{' '}
                  <span className="text-emerald-600">
                    {m3Pairs.filter(p => p.matchedWith === p.correct).length} dari {m3Pairs.length}
                  </span>
                </div>
              )}
            </div>

            <div className="flex items-center gap-3">
              {m3ShowResults ? (
                <button
                  onClick={resetM3}
                  className="py-2.5 px-4 rounded-xl border border-stone-300 hover:bg-stone-100 text-stone-700 font-medium text-xs transition flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Ulangi
                </button>
              ) : (
                <button
                  onClick={submitM3}
                  disabled={m3Pairs.some(p => !p.matchedWith)}
                  className="py-3 px-6 rounded-xl bg-stone-900 hover:bg-amber-600 text-white font-medium text-xs transition shadow flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:hover:bg-stone-900"
                >
                  Kirim Pengamatan <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}


      {/* ========================================================================= */}
      {/* MATERI 4 WORKSHEET */}
      {/* ========================================================================= */}
      {lessonId === 'materi-4' && (
        <div className="space-y-6">
          <div className="bg-amber-50/50 p-4 rounded-2xl border border-amber-200/50">
            <h4 className="font-serif font-bold text-stone-800 text-sm mb-1">Dilema Moral Penjaga Warisan Budaya</h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              Kamu akan diperhadapkan pada 3 situasi nyata pelestarian budaya. Buatlah keputusan moral yang paling bijaksana untuk menjaga kelestarian situs dan tradisi daerahmu, lalu tuliskan deklarasi janji budayamu di bawah!
            </p>
          </div>

          <div className="space-y-6">
            {/* Dilemma 1 */}
            <div className="border border-stone-200 rounded-xl p-4 bg-stone-50/50 space-y-3">
              <span className="text-[10px] font-mono uppercase text-amber-700 font-bold block">Situasi 1: Kunjungan Wisata Candi</span>
              <p className="text-xs text-stone-800">
                Kamu sedang berdarmawisata ke situs candi kerajaan lokal. Di sana, kamu memergoki beberapa anak remaja sedang bersiap mengukir nama mereka di dinding candi batu kuno menggunakan ujung logam kunci motor. Apa tindakan moral terbaikmu?
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  onClick={() => { sfx.playSuccess(); setM4Answers(prev => ({ ...prev, 1: 0 })); }}
                  className={`p-3 text-left text-xs rounded-lg border cursor-pointer transition ${
                    m4Answers[1] === 0 ? 'bg-amber-600 text-white border-amber-600' : 'bg-white text-stone-700 border-stone-200 hover:border-amber-400'
                  }`}
                >
                  A. Menegur mereka secara sopan dan menjelaskan bahwa itu melanggar aturan pelestarian cagar budaya, lalu memanggil petugas penjaga terdekat.
                </button>
                <button
                  onClick={() => { sfx.playError(); setM4Answers(prev => ({ ...prev, 1: 1 })); }}
                  className={`p-3 text-left text-xs rounded-lg border cursor-pointer transition ${
                    m4Answers[1] === 1 ? 'bg-stone-800 text-white border-stone-800' : 'bg-white text-stone-700 border-stone-200 hover:border-amber-400'
                  }`}
                >
                  B. Membiarkannya saja karena takut membuat keributan, atau bahkan ikut menulis nama sendiri di batu candi agar dicap gaul oleh teman-teman.
                </button>
              </div>
            </div>

            {/* Dilemma 2 */}
            <div className="border border-stone-200 rounded-xl p-4 bg-stone-50/50 space-y-3">
              <span className="text-[10px] font-mono uppercase text-amber-700 font-bold block">Situasi 2: Penggunaan Bahasa Daerah</span>
              <p className="text-xs text-stone-800">
                Saat giliranmu berpidato di kelas menggunakan pengantar bahasa daerah tempat tinggalmu, beberapa teman memotong pembicaraanmu dan menertawakan aksen lekuk logat daerahmu yang terdengar aneh bagi telinga perkotaan mereka. Bagaimana kamu merespons ini?
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  onClick={() => { sfx.playError(); setM4Answers(prev => ({ ...prev, 2: 0 })); }}
                  className={`p-3 text-left text-xs rounded-lg border cursor-pointer transition ${
                    m4Answers[2] === 0 ? 'bg-stone-800 text-white border-stone-800' : 'bg-white text-stone-700 border-stone-200 hover:border-amber-400'
                  }`}
                >
                  A. Merasa malu, langsung menghentikan pidato, dan berjanji dalam hati tidak akan mau lagi berpidato menggunakan logat daerah asal di depan umum.
                </button>
                <button
                  onClick={() => { sfx.playSuccess(); setM4Answers(prev => ({ ...prev, 2: 1 })); }}
                  className={`p-3 text-left text-xs rounded-lg border cursor-pointer transition ${
                    m4Answers[2] === 1 ? 'bg-amber-600 text-white border-amber-600' : 'bg-white text-stone-700 border-stone-200 hover:border-amber-400'
                  }`}
                >
                  B. Tersenyum bangga dan melanjutkan pidato, lalu dengan sabar menjelaskan keunikan logat bahasa kita yang mewakili keanekaragaman luhur budaya Indonesia.
                </button>
              </div>
            </div>

            {/* Dilemma 3 */}
            <div className="border border-stone-200 rounded-xl p-4 bg-stone-50/50 space-y-3">
              <span className="text-[10px] font-mono uppercase text-amber-700 font-bold block">Situasi 3: Memilih Ekstrakurikuler</span>
              <p className="text-xs text-stone-800">
                Sekolahmu membuka pendaftaran ekstrakurikuler tari tradisional daerah khas wilayahmu secara gratis. Di saat yang bersamaan, teman lamamu mengajakmu bermain game petualangan di ponsel pintarmu setiap sore sepulang sekolah. Pilihan apa yang kamu prioritaskan?
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <button
                  onClick={() => { sfx.playSuccess(); setM4Answers(prev => ({ ...prev, 3: 0 })); }}
                  className={`p-3 text-left text-xs rounded-lg border cursor-pointer transition ${
                    m4Answers[3] === 0 ? 'bg-amber-600 text-white border-amber-600' : 'bg-white text-stone-700 border-stone-200 hover:border-amber-400'
                  }`}
                >
                  A. Mendaftar tari tradisional untuk mempelajari keselarasan gerakan tubuh leluhur dan menjaga agar seni tari daerah kita tidak punah ditelan zaman.
                </button>
                <button
                  onClick={() => { sfx.playError(); setM4Answers(prev => ({ ...prev, 3: 1 })); }}
                  className={`p-3 text-left text-xs rounded-lg border cursor-pointer transition ${
                    m4Answers[3] === 1 ? 'bg-stone-800 text-white border-stone-800' : 'bg-white text-stone-700 border-stone-200 hover:border-amber-400'
                  }`}
                >
                  B. Melewatkan pendaftaran tari daerah karena malas bergerak dan memilih rebahan menghabiskan waktu berjam-jam bermain game seluler.
                </button>
              </div>
            </div>

            {/* Commitment Box */}
            <div className="border-t border-stone-200 pt-4 space-y-2">
              <label className="block text-xs font-mono font-medium text-stone-700 uppercase tracking-wider">
                ✍️ Deklarasi Janji Setia Pelindung Budaya
              </label>
              <textarea
                placeholder="Tuliskan 1 kalimat janjimu untuk melestarikan budaya di lingkungan tempat tinggalmu (minimal 6 kata). Contoh: 'Saya berjanji akan selalu bangga memakai kain batik lokal...'"
                value={m4Commitment}
                disabled={m4ShowResults}
                onChange={(e) => {
                  setM4Commitment(e.target.value);
                }}
                className="w-full px-4 py-3 rounded-xl border border-stone-300 bg-white text-stone-800 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-inner"
                rows={2}
              />
            </div>
          </div>

          {/* Submit Action */}
          <div className="pt-4 border-t border-stone-200/80 flex items-center justify-between">
            <div className="text-xs text-stone-500">
              {m4Answers[1] !== null && m4Answers[2] !== null && m4Answers[3] !== null && m4Commitment.trim().length > 5
                ? 'Deklarasi janji siap dikirim!'
                : 'Silakan isi semua pilihan moral dan ketik janjimu di atas.'}
            </div>

            <div className="flex items-center gap-3">
              {m4ShowResults ? (
                <button
                  onClick={resetM4}
                  className="py-2.5 px-4 rounded-xl border border-stone-300 hover:bg-stone-100 text-stone-700 font-medium text-xs transition flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Ulangi
                </button>
              ) : (
                <button
                  onClick={submitM4}
                  disabled={m4Answers[1] !== 0 || m4Answers[2] !== 1 || m4Answers[3] !== 0 || m4Commitment.trim().length <= 5}
                  className="py-3 px-6 rounded-xl bg-stone-900 hover:bg-amber-600 text-white font-medium text-xs transition shadow flex items-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:hover:bg-stone-900"
                >
                  Kirim Ikrar Setia <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
