/**
 * ClassInsight AI - Mock Data: Classrooms, Lessons, Live Metrics
 */

import type { Classroom, Lesson, LessonMoment, LiveClassroomMetrics, AIInsight, HeatmapCell, TrendDataPoint } from '@/types';

const generateClassroom = (index: number, schoolId: string): Classroom => {
  const grades = ['5A', '5B', '6A', '6B', '7A', '7B', '8A', '8B', '9A', '9B', '10A', '10B'];
  const grade = grades[index % grades.length];
  return {
    id: `classroom-${schoolId}-${String(index + 1).padStart(2, '0')}`,
    schoolId,
    name: `Class ${grade}`,
    grade: grade.replace(/[AB]/, ''),
    section: grade.slice(-1),
    capacity: 30,
    studentCount: 22 + Math.round(Math.random() * 8),
    teacherId: `teacher-${schoolId}-${String((index % 6) + 1).padStart(2, '0')}`,
    deviceId: `device-${schoolId}-cam-${String(index + 1).padStart(2, '0')}`,
    attentionScore: Math.round(60 + Math.random() * 35),
    engagementScore: Math.round(58 + Math.random() * 37),
    participationScore: Math.round(55 + Math.random() * 40),
    noiseLevel: (['low', 'medium', 'high'] as const)[Math.floor(Math.random() * 3)],
    status: index === 0 ? 'session_live' : (['active', 'inactive'] as const)[Math.round(Math.random())],
    trend: (['up', 'down', 'stable'] as const)[Math.floor(Math.random() * 3)],
    lastSessionDate: '2026-03-12T09:00:00Z',
  };
};

// Generate classrooms for first school (school-001) as primary demo school
export const mockClassrooms: Classroom[] = Array.from({ length: 20 }, (_, i) =>
  generateClassroom(i, 'school-001')
);

// A single demo classroom for detail view
export const demoClassroom: Classroom = {
  id: 'classroom-school-001-01',
  schoolId: 'school-001',
  name: 'Class 9A',
  grade: '9',
  section: 'A',
  capacity: 30,
  studentCount: 28,
  teacherId: 'teacher-001',
  deviceId: 'device-001-cam-01',
  attentionScore: 76,
  engagementScore: 72,
  participationScore: 68,
  noiseLevel: 'medium',
  status: 'session_live',
  trend: 'up',
  lastSessionDate: '2026-03-12T09:00:00Z',
};

export const liveClassroomMetrics: LiveClassroomMetrics = {
  classroomId: 'classroom-school-001-01',
  timestamp: '2026-03-12T10:23:00Z',
  attentionScore: 76,
  participationScore: 68,
  noiseLevel: 42,
  interactionRate: 34,
  studentFocusDistribution: { high: 11, medium: 11, low: 6 },
};

// Lesson timeline data
const lessonMoments: LessonMoment[] = [
  { minuteMark: 0, event: 'session_start', label: 'Session Start', attentionValue: 78 },
  { minuteMark: 8, event: 'high_engagement', label: 'Warm-up Activity', attentionValue: 85 },
  { minuteMark: 15, event: 'focus_drop', label: 'Attention Drop', attentionValue: 61 },
  { minuteMark: 22, event: 'interaction_spike', label: 'Group Discussion', attentionValue: 88 },
  { minuteMark: 28, event: 'distraction_peak', label: 'Noise Spike', attentionValue: 54 },
  { minuteMark: 35, event: 'recovery', label: 'Teacher Refocus', attentionValue: 79 },
  { minuteMark: 40, event: 'interaction_spike', label: 'Q&A Segment', attentionValue: 91 },
];

export const demoLesson: Lesson = {
  id: 'lesson-001',
  classroomId: 'classroom-school-001-01',
  teacherId: 'teacher-001',
  subject: 'Mathematics',
  date: '2026-03-12',
  startTime: '09:00',
  endTime: '09:45',
  durationMinutes: 45,
  attentionScoreAvg: 76,
  engagementScoreAvg: 72,
  participationRate: 68,
  keyMoments: lessonMoments,
  status: 'live',
};

export const lessonAttentionTimeline: Array<{ minute: number; attention: number; label?: string }> = [
  { minute: 0, attention: 78 },
  { minute: 3, attention: 80 },
  { minute: 8, attention: 85 },
  { minute: 12, attention: 77 },
  { minute: 15, attention: 61, label: 'Focus Drop' },
  { minute: 18, attention: 65 },
  { minute: 22, attention: 88, label: 'Group Activity' },
  { minute: 25, attention: 82 },
  { minute: 28, attention: 54, label: 'Noise Spike' },
  { minute: 31, attention: 67 },
  { minute: 35, attention: 79, label: 'Refocus' },
  { minute: 38, attention: 83 },
  { minute: 40, attention: 91, label: 'Q&A' },
  { minute: 43, attention: 76 },
  { minute: 45, attention: 72 },
];

export const classroomHeatmapData: HeatmapCell[] = (() => {
  const rows = ['Row 1 (Front)', 'Row 2', 'Row 3', 'Row 4', 'Row 5 (Back)'];
  const cols = ['Left', 'Center-L', 'Center-R', 'Right'];
  const cells: HeatmapCell[] = [];
  rows.forEach((row, ri) => {
    cols.forEach(col => {
      const base = ri === 0 ? 82 : ri === 4 ? 58 : 72;
      cells.push({ row, col, value: Math.round(base + (Math.random() - 0.5) * 18) });
    });
  });
  return cells;
})();

export const classroomTrendData: TrendDataPoint[] = Array.from({ length: 7 }, (_, i) => ({
  date: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
  attentionScore: Math.round(65 + Math.random() * 20),
  engagementScore: Math.round(62 + Math.random() * 22),
  participationScore: Math.round(60 + Math.random() * 25),
}));

export const classroomInsights: AIInsight[] = [
  {
    id: 'cls-ins-001',
    title: 'Attention Drop at 15 Minutes',
    description: 'Student attention consistently drops after the 15-minute mark. Consider activity breaks or transitions.',
    severity: 'warning',
    scope: 'classroom',
    scopeId: 'classroom-school-001-01',
    timestamp: '2026-03-12T10:20:00Z',
    actionLabel: 'View Timeline',
    category: 'attention',
  },
  {
    id: 'cls-ins-002',
    title: 'Back-Row Engagement Gap',
    description: 'Students in back rows show 24% lower engagement compared to front rows during this session.',
    severity: 'warning',
    scope: 'classroom',
    scopeId: 'classroom-school-001-01',
    timestamp: '2026-03-12T10:15:00Z',
    actionLabel: 'View Heatmap',
    category: 'engagement',
  },
  {
    id: 'cls-ins-003',
    title: 'Teacher Movement Boosted Participation',
    description: 'Participation rate increased by 18% when the teacher moved past the center of the classroom.',
    severity: 'positive',
    scope: 'classroom',
    scopeId: 'classroom-school-001-01',
    timestamp: '2026-03-12T09:45:00Z',
    category: 'teacher',
  },
];

export const mockLessonHistory: Lesson[] = Array.from({ length: 10 }, (_, i) => ({
  id: `lesson-hist-${i}`,
  classroomId: 'classroom-school-001-01',
  teacherId: 'teacher-001',
  subject: ['Mathematics', 'Science', 'English', 'History', 'Geography'][i % 5],
  date: new Date(2026, 2, 12 - i).toISOString().split('T')[0],
  startTime: '09:00',
  endTime: '09:45',
  durationMinutes: 45,
  attentionScoreAvg: Math.round(65 + Math.random() * 25),
  engagementScoreAvg: Math.round(63 + Math.random() * 25),
  participationRate: Math.round(58 + Math.random() * 30),
  keyMoments: [],
  status: 'completed',
}));
