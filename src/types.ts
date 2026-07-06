/**
 * Types and interfaces for the Pembelajaran Sejarah Daerahku application
 */

export interface StudentProfile {
  name: string;
  schoolName: string;
  className: string;
  avatarUrl?: string;
  isRegistered: boolean;
}

export type LessonId = 'materi-1' | 'materi-2' | 'materi-3' | 'materi-4' | 'asesmen';

export interface Lesson {
  id: LessonId;
  title: string;
  subtitle: string;
  duration: string;
  iconName: string; // Lucide icon key
  shortDescription: string;
  fullExplanation: string[];
  vocabularies: { term: string; definition: string }[];
  videoTitle: string;
  youtubeId?: string;
  videoSlides: {
    id: number;
    title: string;
    description: string;
    imageSeed: string;
  }[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
}

export interface LearningState {
  completedLessons: LessonId[];
  scores: Record<LessonId, number>;
  totalScore: number;
  badges: AchievementBadge[];
  currentLessonId: LessonId | null;
  student: StudentProfile;
}
