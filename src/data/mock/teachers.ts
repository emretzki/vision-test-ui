/**
 * ClassInsight AI - Mock Data: Teachers
 */

import type { Teacher, AIInsight, TrendDataPoint } from '@/types';

const subjects = ['Mathematics', 'Science', 'English', 'History', 'Geography', 'Physics', 'Chemistry', 'PE'];

const teacherNames = [
  'Ahmet Yılmaz', 'Fatma Kaya', 'Mehmet Demir', 'Ayşe Çelik', 'Mustafa Şahin',
  'Zeynep Arslan', 'Hüseyin Koç', 'Elif Aydın', 'İbrahim Doğan', 'Hatice Öztürk',
  'Ali Yıldız', 'Emine Güler', 'Hasan Çetin', 'Meryem Aktaş', 'Ömer Kurt',
  'Selma Polat', 'Ramazan Arslan', 'Hanife Kılıç', 'Serhat Erdoğan', 'Merve Bozkurt',
];

const generateInitials = (name: string) =>
  name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase();

export const mockTeachers: Teacher[] = Array.from({ length: 20 }, (_, i) => {
  const name = teacherNames[i];
  return {
    id: `teacher-${String(i + 1).padStart(3, '0')}`,
    schoolId: 'school-001',
    name,
    email: `${name.split(' ')[0].toLowerCase()}@apexedu.com`,
    subjects: [subjects[i % subjects.length], subjects[(i + 2) % subjects.length]],
    classroomIds: [`classroom-school-001-${String((i % 12) + 1).padStart(2, '0')}`],
    interactionRate: Math.round(55 + Math.random() * 40),
    teacherCoverage: Math.round(50 + Math.random() * 45),
    questionsAskedPerLesson: Math.round(8 + Math.random() * 18),
    studentResponseRate: Math.round(55 + Math.random() * 40),
    performanceIndex: Math.round(62 + Math.random() * 33),
    trend: (['up', 'down', 'stable'] as const)[Math.floor(Math.random() * 3)],
    yearsExperience: 2 + Math.round(Math.random() * 20),
    status: 'active',
    avatarInitials: generateInitials(name),
  };
});

export const demoTeacher: Teacher = {
  id: 'teacher-001',
  schoolId: 'school-001',
  name: 'Ahmet Yılmaz',
  email: 'ahmet@apexedu.com',
  subjects: ['Mathematics', 'Physics'],
  classroomIds: ['classroom-school-001-01', 'classroom-school-001-05'],
  interactionRate: 78,
  teacherCoverage: 72,
  questionsAskedPerLesson: 18,
  studentResponseRate: 74,
  performanceIndex: 84,
  trend: 'up',
  yearsExperience: 12,
  status: 'active',
  avatarInitials: 'AY',
};

export const teacherMovementZones: Array<{ zone: string; coverage: number }> = [
  { zone: 'Front Left', coverage: 82 },
  { zone: 'Front Center', coverage: 91 },
  { zone: 'Front Right', coverage: 75 },
  { zone: 'Middle Left', coverage: 58 },
  { zone: 'Middle Center', coverage: 84 },
  { zone: 'Middle Right', coverage: 62 },
  { zone: 'Back Left', coverage: 34 },
  { zone: 'Back Center', coverage: 41 },
  { zone: 'Back Right', coverage: 28 },
];

export const teacherEngagementImpact: Array<{ lesson: string; interactionRate: number; engagementScore: number }> = [
  { lesson: 'L1', interactionRate: 55, engagementScore: 64 },
  { lesson: 'L2', interactionRate: 68, engagementScore: 72 },
  { lesson: 'L3', interactionRate: 72, engagementScore: 76 },
  { lesson: 'L4', interactionRate: 45, engagementScore: 60 },
  { lesson: 'L5', interactionRate: 80, engagementScore: 85 },
  { lesson: 'L6', interactionRate: 78, engagementScore: 82 },
  { lesson: 'L7', interactionRate: 62, engagementScore: 69 },
];

export const teacherTrendData: TrendDataPoint[] = Array.from({ length: 8 }, (_, i) => ({
  date: `W${i + 1}`,
  attentionScore: Math.round(68 + Math.random() * 18),
  engagementScore: Math.round(66 + Math.random() * 20),
  participationScore: Math.round(64 + Math.random() * 22),
}));

export const teacherInsights: AIInsight[] = [
  {
    id: 'tch-ins-001',
    title: 'Back-Row Participation Gap',
    description: 'Students in back rows participate 32% less than front rows. Increase movement toward the back.',
    severity: 'warning',
    scope: 'teacher',
    scopeId: 'teacher-001',
    timestamp: '2026-03-12T10:00:00Z',
    actionLabel: 'View Coverage Map',
    category: 'teacher',
  },
  {
    id: 'tch-ins-002',
    title: 'Question Frequency Drives Engagement',
    description: 'Higher question frequency (18+/lesson) correlates with 22% better engagement scores.',
    severity: 'positive',
    scope: 'teacher',
    scopeId: 'teacher-001',
    timestamp: '2026-03-12T09:30:00Z',
    category: 'engagement',
  },
  {
    id: 'tch-ins-003',
    title: 'Front-Left Zone Concentration',
    description: 'Teacher coverage is concentrated in front-left zone. Consider distributing movement more evenly.',
    severity: 'info',
    scope: 'teacher',
    scopeId: 'teacher-001',
    timestamp: '2026-03-12T09:00:00Z',
    category: 'teacher',
  },
];
