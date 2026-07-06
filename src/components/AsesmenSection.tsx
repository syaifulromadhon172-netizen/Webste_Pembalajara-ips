import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Check, X, Shield, AwardIcon, Compass, Printer, ArrowRight, RefreshCw, Sparkles } from 'lucide-react';
import { SUMMATIVE_QUIZ } from '../data';
import { StudentProfile } from '../types';
import { sfx } from '../utils/audio';

interface AsesmenSectionProps {
  student: StudentProfile;
  onAsesmenComplete: (score: number) => void;
  isCompleted: boolean;
  score: number;
}

export const AsesmenSection: React.FC<AsesmenSectionProps> = ({
  student,
  onAsesmenComplete,
  isCompleted,
  score: savedScore
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [quizFinished, setQuizFinished] = useState(isCompleted);
  const [score, setScore] = useState(savedScore || 0);
  const [showExplanation, setShowExplanation] = useState(false);

  // Print function
  const handlePrint = () => {
    sfx.playClick();
    window.print();
  };

  const handleSelectOption = (optionIndex: number) => {
    if (showExplanation) return; // lock until they click next
    sfx.playClick();
    setSelectedAnswers(prev => ({
      ...prev,
      [currentQuestionIndex]: optionIndex
    }));
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    sfx.playClick();
    setShowExplanation(false);
    if (currentQuestionIndex < SUMMATIVE_QUIZ.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // Calculate final score
      let correctAnswersCount = 0;
      SUMMATIVE_QUIZ.forEach((q, idx) => {
        if (selectedAnswers[idx] === q.correctAnswer) {
          correctAnswersCount++;
        }
      });
      const finalScore = Math.round((correctAnswersCount / SUMMATIVE_QUIZ.length) * 100);
      setScore(finalScore);
      setQuizFinished(true);
      onAsesmenComplete(finalScore);

      if (finalScore >= 80) {
        sfx.playFanfare();
      } else {
        sfx.playError();
      }
    }
  };

  const restartQuiz = () => {
    sfx.playClick();
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setQuizFinished(false);
    setScore(0);
    setShowExplanation(false);
  };

  const currentQuestion = SUMMATIVE_QUIZ[currentQuestionIndex];
  const totalQuestions = SUMMATIVE_QUIZ.length;
  const isCorrectChoice = selectedAnswers[currentQuestionIndex] === currentQuestion.correctAnswer;

  // Formatting date for certificate
  const currentDateFormatted = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="w-full max-w-4xl mx-auto my-8 space-y-8">
      
      {/* 1. KESIMPULAN BELAJAR */}
      <div className="bg-stone-50 border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-sm">
        <h3 className="font-serif text-2xl font-bold text-stone-800 mb-2 flex items-center gap-2">
          <Shield className="w-6 h-6 text-amber-600" /> Kesimpulan Pembelajaran
        </h3>
        <p className="text-xs text-stone-500 font-mono tracking-wider uppercase mb-6">
          Ringkasan Jejak Langkah Perjalanan Sejarah Daerah Kita
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-white border border-stone-200/60 rounded-2xl p-4 flex gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-700 flex items-center justify-center shrink-0 font-bold font-mono text-xs">01</div>
            <div>
              <h4 className="text-xs font-bold text-stone-800 mb-1">Kenali Sejarah &amp; Benda Budaya</h4>
              <p className="text-[11px] text-stone-600 leading-normal">
                Setiap daerah menyimpan peninggalan fisik (candi, prasasti, arca) dan warisan takbenda (tarian, dongeng, adat) yang menceritakan awal mula peradaban tempat tinggal kita.
              </p>
            </div>
          </div>

          <div className="bg-white border border-stone-200/60 rounded-2xl p-4 flex gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-700 flex items-center justify-center shrink-0 font-bold font-mono text-xs">02</div>
            <div>
              <h4 className="text-xs font-bold text-stone-800 mb-1">Misi Investigasi Sejarah</h4>
              <p className="text-[11px] text-stone-600 leading-normal">
                Dengan mengamati situs cagar budaya, mengunjungi museum, dan mewawancarai tokoh adat/sesepuh, kita mendokumentasikan nilai kearifan lokal yang sarat perjuangan leluhur.
              </p>
            </div>
          </div>

          <div className="bg-white border border-stone-200/60 rounded-2xl p-4 flex gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-700 flex items-center justify-center shrink-0 font-bold font-mono text-xs">03</div>
            <div>
              <h4 className="text-xs font-bold text-stone-800 mb-1">Sejarah Membentuk Masa Kini</h4>
              <p className="text-[11px] text-stone-600 leading-normal">
                Tata letak kota, kuliner lezat yang kita santap (akulturasi soto &amp; mi), hingga kosa kata serapan bahasa daerah adalah bukti nyata bahwa masa lalu terus hidup berdampingan.
              </p>
            </div>
          </div>

          <div className="bg-white border border-stone-200/60 rounded-2xl p-4 flex gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-700 flex items-center justify-center shrink-0 font-bold font-mono text-xs">04</div>
            <div>
              <h4 className="text-xs font-bold text-stone-800 mb-1">Kewajiban Pelestarian</h4>
              <p className="text-[11px] text-stone-600 leading-normal">
                Menolak vandalisme, bangga memakai batik dan menggunakan bahasa daerah, serta menyebarkan keindahan sejarah daerah di ranah digital adalah kontribusi nyata siswa masa kini.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. INTERACTIVE SUMMATIVE ASSESSMENT */}
      {!quizFinished ? (
        <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-md">
          <div className="flex items-center justify-between border-b border-stone-100 pb-4 mb-6">
            <div>
              <h3 className="font-serif text-2xl font-bold text-stone-800 flex items-center gap-2">
                <Compass className="w-6 h-6 text-amber-600" /> Asesmen Sumatif Akhir
              </h3>
              <p className="text-xs text-stone-500 font-mono uppercase tracking-wider mt-0.5">
                Ujian Pemahaman Materi Sejarah Daerahku
              </p>
            </div>
            <div className="px-3 py-1 bg-amber-50 border border-amber-200 rounded-full text-xs font-mono font-bold text-amber-800">
              Pertanyaan {currentQuestionIndex + 1} / {totalQuestions}
            </div>
          </div>

          {/* Quiz Question Block */}
          <div className="space-y-6">
            <div className="p-5 bg-stone-50 rounded-2xl border border-stone-100">
              <h4 className="font-serif text-lg font-bold text-stone-800 leading-snug">
                {currentQuestion.question}
              </h4>
            </div>

            {/* Options List */}
            <div className="grid grid-cols-1 gap-3">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedAnswers[currentQuestionIndex] === idx;
                const isCorrect = idx === currentQuestion.correctAnswer;
                
                let optionStyle = 'bg-white border-stone-200 text-stone-700 hover:border-amber-400';
                if (showExplanation) {
                  if (isCorrect) {
                    optionStyle = 'bg-emerald-50 border-emerald-400 text-emerald-800 font-semibold';
                  } else if (isSelected) {
                    optionStyle = 'bg-rose-50 border-rose-400 text-rose-800';
                  } else {
                    optionStyle = 'bg-stone-50 border-stone-200 text-stone-400 opacity-60';
                  }
                } else if (isSelected) {
                  optionStyle = 'bg-amber-500 border-amber-500 text-stone-950 font-semibold';
                }

                return (
                  <button
                    key={idx}
                    disabled={showExplanation}
                    onClick={() => handleSelectOption(idx)}
                    className={`p-4 rounded-xl border text-left text-sm transition flex items-start gap-3 w-full cursor-pointer ${optionStyle}`}
                  >
                    <span className="w-5 h-5 rounded-full border border-current flex items-center justify-center shrink-0 font-bold font-mono text-[10px] mt-0.5">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="flex-1 leading-normal">{option}</span>
                    {showExplanation && isCorrect && <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />}
                    {showExplanation && isSelected && !isCorrect && <X className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />}
                  </button>
                );
              })}
            </div>

            {/* Explanation Display */}
            <AnimatePresence>
              {showExplanation && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-xl border ${
                    isCorrectChoice 
                      ? 'bg-emerald-50/50 border-emerald-200 text-emerald-950' 
                      : 'bg-rose-50/50 border-rose-200 text-rose-950'
                  }`}
                >
                  <div className="flex gap-2 items-start">
                    <span className="font-bold text-xs font-mono uppercase block mb-1">
                      {isCorrectChoice ? '🎉 Jawabanmu Benar!' : '❌ Jawaban Kurang Tepat'}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed mt-1">
                    {currentQuestion.explanation}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Navigation buttons */}
            {showExplanation && (
              <div className="flex justify-end pt-2">
                <button
                  onClick={handleNextQuestion}
                  className="py-3 px-6 rounded-xl bg-stone-900 hover:bg-amber-600 text-white text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                >
                  {currentQuestionIndex < totalQuestions - 1 ? 'Pertanyaan Berikutnya' : 'Lihat Hasil Akhir'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* 3. FINAL RESULTS AND CERTIFICATE */
        <div className="space-y-8">
          
          {/* Result Card */}
          <div className="bg-stone-900 border border-stone-800 rounded-3xl p-8 shadow-xl text-center text-white space-y-6">
            <div className="w-16 h-16 rounded-full bg-amber-500/10 border-2 border-amber-500 flex items-center justify-center text-amber-400 mx-auto animate-pulse">
              <Award className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-400">Hasil Asesmen Sumatif</span>
              <h3 className="font-serif text-3xl font-bold">Ujian Sejarah Daerahku Selesai!</h3>
              <p className="text-xs text-stone-400 max-w-md mx-auto leading-relaxed">
                Terima kasih telah berpartisipasi dalam ujian sumatif interaktif sejarah daerah kelas VI. Berikut nilai kelulusanmu!
              </p>
            </div>

            {/* Score circle */}
            <div className="relative w-36 h-36 rounded-full border-4 border-stone-800 bg-stone-950 flex flex-col items-center justify-center mx-auto shadow-inner">
              <span className="text-xs font-mono text-stone-500 uppercase tracking-wider block">NILAI</span>
              <span className={`text-4xl font-serif font-black ${score >= 80 ? 'text-emerald-400' : 'text-amber-500'}`}>
                {score}
              </span>
              <span className="text-[10px] text-stone-400 font-mono">KKM: 80</span>
            </div>

            <div className="space-y-4">
              {score >= 80 ? (
                <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 rounded-2xl p-4 max-w-lg mx-auto text-xs leading-relaxed">
                  🏆 <strong>Luar Biasa, Kamu Lulus!</strong> Kamu berhasil melampaui Kriteria Ketercapaian Tujuan Pembelajaran (KKTP). Lencana emas dan Sertifikat Kelulusan Sejarah Daerah sudah berhasil kamu buka di bawah!
                </div>
              ) : (
                <div className="bg-amber-500/10 border border-amber-500/20 text-amber-300 rounded-2xl p-4 max-w-lg mx-auto text-xs leading-relaxed">
                  ⚠️ <strong>Ayo Semangat Belajar Lagi!</strong> Kamu belum mencapai batas kelulusan minimal 80. Silakan ulangi materi di atas dan coba ujian ini kembali untuk mendapatkan Sertifikat Emas Kelulusanmu!
                </div>
              )}

              <div className="flex flex-wrap justify-center gap-3">
                <button
                  onClick={restartQuiz}
                  className="py-3 px-6 rounded-xl border border-stone-700 hover:bg-stone-800 text-stone-200 text-xs font-medium transition flex items-center gap-1.5 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Ulangi Ujian
                </button>
              </div>
            </div>
          </div>

          {/* DYNAMIC CERTIFICATE BLOCK (Only shown if passed with >= 80) */}
          {score >= 80 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between px-4">
                <h4 className="font-serif text-lg font-bold text-stone-800 flex items-center gap-1.5">
                  <Sparkles className="w-5 h-5 text-amber-500" /> Sertifikat Emas Kelulusan
                </h4>
                
                <button
                  onClick={handlePrint}
                  className="py-2 px-4 rounded-xl bg-amber-600 hover:bg-stone-900 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-md"
                >
                  <Printer className="w-4 h-4" /> Cetak / Simpan PDF
                </button>
              </div>

              {/* Printable Certificate Frame */}
              <div 
                id="printable-certificate" 
                className="bg-[#faf7f0] border-[16px] border-amber-800/20 p-8 sm:p-12 rounded-3xl relative overflow-hidden select-none shadow-2xl border-double max-w-3xl mx-auto text-stone-900"
                style={{ backgroundImage: 'radial-gradient(#d9770610 1px, transparent 1px)', backgroundSize: '24px 24px' }}
              >
                {/* Thin Elegant Inner Border */}
                <div className="absolute inset-4 border border-amber-700/40 pointer-events-none rounded-xl"></div>
                <div className="absolute inset-5 border-2 border-amber-600/20 pointer-events-none rounded-xl"></div>

                {/* Left/Right Classical Border Corner Designs */}
                <div className="absolute top-8 left-8 text-amber-700/40 font-serif text-2xl pointer-events-none">⚜️</div>
                <div className="absolute top-8 right-8 text-amber-700/40 font-serif text-2xl pointer-events-none">⚜️</div>
                <div className="absolute bottom-8 left-8 text-amber-700/40 font-serif text-2xl pointer-events-none">⚜️</div>
                <div className="absolute bottom-8 right-8 text-amber-700/40 font-serif text-2xl pointer-events-none">⚜️</div>

                {/* Certificate Content */}
                <div className="text-center space-y-6 relative z-10 py-4">
                  <div className="w-16 h-16 bg-amber-600/10 border border-amber-600/30 rounded-full flex items-center justify-center text-amber-700 mx-auto mb-2">
                    <AwardIcon className="w-8 h-8" />
                  </div>

                  <div className="space-y-1">
                    <span className="block text-[11px] font-mono tracking-widest text-amber-800 font-bold uppercase">REPUBLIK INDONESIA</span>
                    <h2 className="font-serif text-2xl sm:text-3xl font-black text-amber-900 tracking-wide">
                      SERTIFIKAT KELULUSAN
                    </h2>
                    <p className="text-[10px] font-mono text-stone-500 uppercase tracking-widest">
                      Nomor: CERT-SEJ-VI-{Math.floor(100000 + Math.random() * 900000)}
                    </p>
                  </div>

                  <p className="text-xs text-stone-600 font-sans max-w-md mx-auto italic leading-normal">
                    Dengan hormat dan bangga, Piagam Penghargaan ini secara resmi diberikan sebagai bukti pencapaian gemilang kepada siswa pelindung budaya daerah:
                  </p>

                  <div className="space-y-1">
                    <h1 className="font-serif text-3xl sm:text-4xl font-black text-stone-900 border-b-2 border-amber-700/20 max-w-md mx-auto pb-2 px-4 uppercase tracking-wide">
                      {student.name}
                    </h1>
                    <p className="text-xs font-mono font-bold text-amber-800 mt-1 uppercase tracking-wider">
                      Siswa Aktif Kelas {student.className} • {student.schoolName}
                    </p>
                  </div>

                  <p className="text-xs text-stone-600 max-w-lg mx-auto leading-relaxed font-medium">
                    Telah menyelesaikan dengan hasil <strong>Amat Baik (Skor Ujian: {score}/100)</strong> seluruh modul kurikulum sejarah daerah setempat meliputi identifikasi artefak, penyelidikan narasumber adat, akulturasi budaya masa kini, serta aksi pelestarian cagar budaya daerah.
                  </p>

                  {/* Signatures & Seal Grid */}
                  <div className="grid grid-cols-2 gap-8 pt-8 max-w-md mx-auto items-end">
                    
                    {/* Sign 1: Teacher/Principal */}
                    <div className="text-center">
                      <div className="h-10 flex items-center justify-center italic text-stone-400 text-xs font-serif font-semibold">
                        Syaiful Romadhon, S.Pd.
                      </div>
                      <div className="border-t border-stone-300 w-32 mx-auto pt-1">
                        <span className="block text-[9px] font-bold text-stone-700 font-mono uppercase tracking-wider">Wali Kelas VI</span>
                        <span className="block text-[8px] text-stone-400 font-mono">NIP. 19940217 202607 1011</span>
                      </div>
                    </div>

                    {/* Sign 2: Seal/Date */}
                    <div className="text-center">
                      <div className="text-[10px] font-mono text-stone-600 mb-1">
                        Ditetapkan pada: {currentDateFormatted}
                      </div>
                      <div className="border-t border-stone-300 w-32 mx-auto pt-1">
                        <span className="block text-[9px] font-bold text-amber-800 font-mono uppercase tracking-wider">Komite Cagar Budaya</span>
                        <span className="block text-[8px] text-stone-400 font-mono">Verifikasi Sistem Digital</span>
                      </div>
                    </div>

                  </div>

                </div>
              </div>
            </motion.div>
          )}

        </div>
      )}

    </div>
  );
};
