/**
 * ClassInsight AI - Mock Data: Students
 */

import type { Student, SubjectEngagement, AIInsight, TrendDataPoint } from '@/types';

const studentNames = [
  'Arda Kaya', 'Beren Arslan', 'Can Demir', 'Dilan Yıldız', 'Efe Çelik',
  'Fatma Koç', 'Gökhan Şahin', 'Hale Öz', 'İrem Doğan', 'Kemal Aydın',
  'Lara Güler', 'Mert Çetin', 'Nisa Polat', 'Osman Kurt', 'Pınar Aktaş',
  'Rıza Erdoğan', 'Selin Kılıç', 'Tarık Bozkurt', 'Ülkü Yılmaz', 'Veysel Arslan',
  'Yağmur Kaya', 'Zeynep Demir', 'Alp Öztürk', 'Burcu Şen', 'Caner Tok',
  'Damla Acar', 'Emre Güneş', 'Filiz Yıldıztaş',
];

const subjects = ['Mathematics', 'Science', 'English', 'Turkish Language'];

const generateSubjectEngagement = (): SubjectEngagement[] =>
  subjects.map(subject => ({
    subject,
    score: Math.round(55 + Math.random() * 40),
    classAverage: Math.round(60 + Math.random() * 20),
  }));

export const mockStudents: Student[] = Array.from({ length: 28 }, (_, i) => {
  const name = studentNames[i];
  return {
    id: `student-${String(i + 1).padStart(3, '0')}`,
    schoolId: 'school-001',
    classroomId: 'classroom-school-001-01',
    name,
    grade: '9',
    section: 'A',
    attendance: Math.round(75 + Math.random() * 25),
    attentionScore: Math.round(55 + Math.random() * 40),
    participationScore: Math.round(50 + Math.random() * 45),
    engagementIndex: Math.round(55 + Math.random() * 38),
    lastLessonStatus: (['focused', 'distracted', 'partial'] as const)[Math.floor(Math.random() * 3)],
    subjectEngagement: generateSubjectEngagement(),
    behaviorIndicators: {
      focus: Math.round(55 + Math.random() * 40),
      distraction: Math.round(15 + Math.random() * 35),
      participation: Math.round(50 + Math.random() * 45),
    },
    trend: (['up', 'down', 'stable'] as const)[Math.floor(Math.random() * 3)],
    avatarInitials: name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase(),
  };
});

export const demoStudent: Student = {
  id: 'student-001',
  schoolId: 'school-001',
  classroomId: 'classroom-school-001-01',
  name: 'Arda Kaya',
  grade: '9',
  section: 'A',
  attendance: 92,
  attentionScore: 74,
  participationScore: 68,
  engagementIndex: 71,
  lastLessonStatus: 'focused',
  subjectEngagement: [
    { subject: 'Mathematics', score: 84, classAverage: 72 },
    { subject: 'Science', score: 70, classAverage: 68 },
    { subject: 'English', score: 78, classAverage: 74 },
    { subject: 'Turkish Language', score: 65, classAverage: 70 },
  ],
  behaviorIndicators: { focus: 74, distraction: 22, participation: 68 },
  trend: 'up',
  avatarInitials: 'AK',
};

export const studentWeeklyTrend: TrendDataPoint[] = [
  { date: 'Mon', attentionScore: 68, engagementScore: 65, participationScore: 62 },
  { date: 'Tue', attentionScore: 74, engagementScore: 70, participationScore: 68 },
  { date: 'Wed', attentionScore: 71, engagementScore: 68, participationScore: 65 },
  { date: 'Thu', attentionScore: 78, engagementScore: 74, participationScore: 72 },
  { date: 'Fri', attentionScore: 74, engagementScore: 71, participationScore: 68 },
];

export const studentInsights: AIInsight[] = [
  {
    id: 'std-ins-001',
    title: 'Focus Drops After 25 Minutes',
    description: 'Arda\'s attention consistently drops after the 25-minute mark. Shorter task segments may help.',
    severity: 'info',
    scope: 'student',
    scopeId: 'student-001',
    timestamp: '2026-03-12T10:00:00Z',
    category: 'attention',
  },
  {
    id: 'std-ins-002',
    title: 'Math Engagement Above Average',
    description: 'Arda\'s Math engagement (84) is 12 points above class average. Strong analytical strength.',
    severity: 'positive',
    scope: 'student',
    scopeId: 'student-001',
    timestamp: '2026-03-11T16:00:00Z',
    category: 'engagement',
  },
  {
    id: 'std-ins-003',
    title: 'Participation Trending Up',
    description: 'Arda\'s participation score improved by 8 points over the last two weeks.',
    severity: 'positive',
    scope: 'student',
    scopeId: 'student-001',
    timestamp: '2026-03-10T12:00:00Z',
    category: 'behavior',
  },
];
