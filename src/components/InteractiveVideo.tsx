import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RotateCcw, Volume2, Maximize, CheckCircle2, ChevronRight, ChevronLeft, Tv } from 'lucide-react';
import { Lesson } from '../types';
import { sfx } from '../utils/audio';

interface InteractiveVideoProps {
  lesson: Lesson;
  onVideoComplete: () => void;
  isCompleted: boolean;
}

export const InteractiveVideo: React.FC<InteractiveVideoProps> = ({
  lesson,
  onVideoComplete,
  isCompleted
}) => {
  const [playerMode, setPlayerMode] = useState<'youtube' | 'slides'>('youtube');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const progressInterval = useRef<any>(null);

  const slides = lesson.videoSlides;
  const slideDurationMs = 6000; // 6 seconds per slide

  // Reset state when lesson changes
  useEffect(() => {
    setIsPlaying(false);
    setCurrentSlideIndex(0);
    setProgress(0);
  }, [lesson]);

  // Handle slide timer and progression (only in slides mode)
  useEffect(() => {
    if (isPlaying && playerMode === 'slides') {
      progressInterval.current = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            // Move to next slide or finish video
            if (currentSlideIndex < slides.length - 1) {
              setCurrentSlideIndex((c) => c + 1);
              sfx.playClick();
              return 0;
            } else {
              // Video completely finished
              setIsPlaying(false);
              onVideoComplete();
              sfx.playSuccess();
              return 100;
            }
          }
          return prev + (100 / (slideDurationMs / 100)); // smooth step
        });
      }, 100);
    } else {
      if (progressInterval.current) {
        clearInterval(progressInterval.current);
      }
    }

    return () => {
      if (progressInterval.current) {
        clearInterval(progressInterval.current);
      }
    };
  }, [isPlaying, currentSlideIndex, slides.length, playerMode]);

  const togglePlay = () => {
    sfx.playClick();
    setIsPlaying(!isPlaying);
  };

  const handleNextSlide = () => {
    sfx.playClick();
    setProgress(0);
    if (currentSlideIndex < slides.length - 1) {
      setCurrentSlideIndex((c) => c + 1);
    } else {
      // Completed last slide
      setIsPlaying(false);
      setProgress(100);
      onVideoComplete();
      sfx.playSuccess();
    }
  };

  const handlePrevSlide = () => {
    sfx.playClick();
    setProgress(0);
    if (currentSlideIndex > 0) {
      setCurrentSlideIndex((c) => c - 1);
    }
  };

  const restartVideo = () => {
    sfx.playClick();
    setCurrentSlideIndex(0);
    setProgress(0);
    setIsPlaying(true);
  };

  const handleMarkAsCompleted = () => {
    sfx.playSuccess();
    onVideoComplete();
  };

  const activeSlide = slides[currentSlideIndex];

  // Map slide image seeds to beautiful curated placeholder styling
  const getSlideGradient = (seed: string) => {
    switch (seed) {
      case 'heritage-temple':
        return 'from-amber-900/60 via-stone-900/80 to-stone-950';
      case 'antique-inscription':
        return 'from-stone-800/70 via-stone-900/80 to-stone-950';
      case 'traditional-dance':
        return 'from-rose-950/60 via-stone-900/80 to-stone-950';
      case 'kids-explore':
        return 'from-emerald-950/60 via-stone-900/80 to-stone-950';
      case 'detective-map':
        return 'from-orange-950/60 via-stone-900/80 to-stone-950';
      case 'interview-elder':
        return 'from-stone-900/70 via-stone-950 to-stone-950';
      case 'museum-tour':
        return 'from-amber-950/70 via-stone-950 to-stone-950';
      case 'journaling':
        return 'from-teal-950/60 via-stone-950 to-stone-950';
      default:
        return 'from-stone-900/80 via-stone-950 to-stone-950';
    }
  };

  return (
    <div className="space-y-4">
      {/* Mode Selector Tabs */}
      <div className="flex justify-center">
        <div className="bg-stone-900 p-1 rounded-xl flex gap-1 border border-stone-800">
          <button
            onClick={() => { sfx.playClick(); setPlayerMode('youtube'); }}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
              playerMode === 'youtube'
                ? 'bg-amber-500 text-stone-950'
                : 'text-stone-400 hover:text-white'
            }`}
          >
            <span>📺</span> Video YouTube ({lesson.id === 'materi-1' ? 'Rekomendasi' : 'Pendukung'})
          </button>
          <button
            onClick={() => { sfx.playClick(); setPlayerMode('slides'); }}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer ${
              playerMode === 'slides'
                ? 'bg-amber-500 text-stone-950'
                : 'text-stone-400 hover:text-white'
            }`}
          >
            <span>📑</span> Slide Ringkasan
          </button>
        </div>
      </div>

      <div className="w-full bg-stone-950 rounded-3xl overflow-hidden shadow-2xl border border-stone-800 flex flex-col justify-between aspect-video relative max-w-4xl mx-auto">
        
        {/* Top Bar inside Player */}
        <div className="absolute top-0 left-0 right-0 p-4 z-20 bg-gradient-to-b from-stone-950/90 to-transparent flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-2">
            <Tv className="w-5 h-5 text-amber-500" />
            <span className="text-xs text-stone-300 font-mono tracking-wider font-semibold">
              {playerMode === 'youtube' 
                ? `${lesson.videoTitle} (Video Utama)` 
                : `${lesson.videoTitle} (Slide ${currentSlideIndex + 1}/${slides.length})`
              }
            </span>
          </div>
          {isCompleted && (
            <span className="flex items-center gap-1 px-3 py-1 bg-emerald-500/20 text-emerald-400 text-[10px] font-mono rounded-full border border-emerald-500/30">
              <CheckCircle2 className="w-3.5 h-3.5" /> Ditonton
            </span>
          )}
        </div>

        {playerMode === 'youtube' ? (
          /* ========================================== */
          /* YOUTUBE EMBED PLAYER MODE                  */
          /* ========================================== */
          <div className="flex-1 w-full h-full relative bg-black">
            <iframe
              src={`https://www.youtube.com/embed/${lesson.youtubeId || 'wPDgb2VH83M'}?autoplay=0&rel=0&modestbranding=1`}
              title={lesson.videoTitle}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full absolute inset-0"
            ></iframe>
          </div>
        ) : (
          /* ========================================== */
          /* SLIDESHOW ANIMATION MODE                  */
          /* ========================================== */
          <>
            {/* Main Content Area (Slide Image and Content) */}
            <div className="flex-1 flex items-center justify-center relative overflow-hidden bg-stone-950">
              
              {/* Ambient colored backdrop */}
              <div className={`absolute inset-0 z-0 bg-gradient-to-tr ${getSlideGradient(activeSlide.imageSeed)} opacity-100 transition-all duration-700`}></div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSlide.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full flex flex-col justify-end p-8 sm:p-12 z-10 relative"
                >
                  {/* Visual Icon Illustration for Slide */}
                  <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-15">
                    <Tv className="w-32 h-32 text-amber-500" />
                  </div>

                  {/* Slide Subtitle/Heading */}
                  <div className="max-w-xl md:max-w-2xl bg-black/40 p-6 rounded-2xl border border-white/5 backdrop-blur-sm shadow-xl self-start">
                    <span className="text-xs font-mono font-bold uppercase text-amber-400 tracking-widest block mb-1">
                      Langkah {activeSlide.id} dari {slides.length}
                    </span>
                    <h2 className="font-serif text-xl sm:text-2xl font-bold text-white mb-2 leading-tight">
                      {activeSlide.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-stone-200 leading-relaxed font-sans font-medium">
                      {activeSlide.description}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Controls Panel for Slides */}
            <div className="bg-stone-900 border-t border-stone-800 px-6 py-4 z-20 flex flex-col gap-3">
              
              {/* Timeline Bar */}
              <div className="w-full flex items-center gap-3">
                <span className="text-[10px] font-mono text-stone-400 tracking-tighter">
                  Slide {currentSlideIndex + 1}
                </span>
                <div className="flex-1 h-1.5 rounded-full bg-stone-800 overflow-hidden relative">
                  {/* Completed Slides Indicator */}
                  <div 
                    className="absolute top-0 bottom-0 left-0 bg-amber-600/40"
                    style={{ width: `${(currentSlideIndex / slides.length) * 100}%` }}
                  ></div>
                  {/* Current Slide Active Progress */}
                  <div 
                    className="absolute top-0 bottom-0 bg-amber-500 rounded-full transition-all duration-100"
                    style={{ 
                      left: `${(currentSlideIndex / slides.length) * 100}%`,
                      width: `${progress / slides.length}%` 
                    }}
                  ></div>
                </div>
                <span className="text-[10px] font-mono text-stone-400 tracking-tighter">
                  Selesai
                </span>
              </div>

              {/* Buttons Row */}
              <div className="flex items-center justify-between">
                
                {/* Left: Playback toggles */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={togglePlay}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                      isPlaying 
                        ? 'bg-amber-500 text-stone-950 hover:bg-amber-400' 
                        : 'bg-white text-stone-900 hover:bg-stone-200'
                    }`}
                    title={isPlaying ? "Jeda" : "Putar"}
                  >
                    {isPlaying ? <Pause className="w-4 h-4 fill-stone-950" /> : <Play className="w-4 h-4 fill-stone-900 ml-0.5" />}
                  </button>

                  <button
                    onClick={restartVideo}
                    className="w-8 h-8 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 flex items-center justify-center transition cursor-pointer"
                    title="Ulangi Video"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Center: Slide Switchers */}
                <div className="flex items-center gap-4 bg-stone-950/50 rounded-full px-4 py-1.5 border border-stone-800/40">
                  <button
                    onClick={handlePrevSlide}
                    disabled={currentSlideIndex === 0}
                    className="text-stone-400 hover:text-white disabled:opacity-30 disabled:hover:text-stone-400 transition cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <span className="text-xs font-mono text-stone-300 min-w-[50px] text-center font-bold">
                    {currentSlideIndex + 1} / {slides.length}
                  </span>
                  <button
                    onClick={handleNextSlide}
                    className="text-stone-400 hover:text-white transition cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Right: Audio Volume and Screen toggles */}
                <div className="flex items-center gap-3 text-stone-400">
                  <button className="hover:text-white transition cursor-pointer" title="Suara">
                    <Volume2 className="w-4 h-4" />
                  </button>
                  <button className="hover:text-white transition cursor-pointer" title="Layar Penuh">
                    <Maximize className="w-4 h-4" />
                  </button>
                </div>

              </div>

            </div>
          </>
        )}
      </div>

      {/* Completion Banner below player in YouTube mode, or action banner */}
      {playerMode === 'youtube' && (
        <div className="p-4 bg-amber-50 border border-amber-200/60 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 max-w-4xl mx-auto">
          <div className="text-xs text-stone-600 leading-normal text-center sm:text-left">
            💡 <strong>Sudah Selesai Menonton?</strong> Klik tombol di sebelah kanan untuk menandai video ini selesai dan langsung membuka <strong>✍️ Lembar Kerja Siswa</strong>!
          </div>
          <button
            onClick={handleMarkAsCompleted}
            className="py-2.5 px-5 bg-stone-900 hover:bg-emerald-600 text-white rounded-xl text-xs font-bold transition shrink-0 cursor-pointer flex items-center gap-1.5 shadow-sm"
          >
            <CheckCircle2 className="w-4 h-4" /> Tandai Selesai Menonton
          </button>
        </div>
      )}
    </div>
  );
};

