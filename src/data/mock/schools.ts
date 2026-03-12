/**
 * ClassInsight AI - Mock Data: Organizations & Schools
 * Realistic enterprise-grade mock data for 56 schools across regions
 */

import type { Organization, School, AIInsight, TrendDataPoint, SchoolComparison, HeatmapCell } from '@/types';

export const mockOrganization: Organization = {
  id: 'org-001',
  name: 'Apex Education Group',
  schoolCount: 56,
  totalStudents: 42_800,
  totalTeachers: 2_240,
  region: 'Multi-Regional',
  createdAt: '2019-09-01',
};

const schoolRegions = ['Istanbul', 'Ankara', 'Izmir', 'Bursa', 'Antalya', 'Adana', 'Kocaeli', 'Konya'];

const generateSchool = (index: number): School => {
  const region = schoolRegions[index % schoolRegions.length];
  const attention = Math.round(58 + Math.random() * 36);
  const engagement = Math.round(55 + Math.random() * 38);
  const teacherPerf = Math.round(60 + Math.random() * 35);
  const trends: Array<'up' | 'down' | 'stable'> = ['up', 'down', 'stable'];
  return {
    id: `school-${String(index + 1).padStart(3, '0')}`,
    organizationId: 'org-001',
    name: `${region} ${index < 8 ? 'Central' : index < 20 ? 'West' : index < 36 ? 'North' : 'Science'} School ${index + 1}`,
    shortCode: `SCH${String(index + 1).padStart(2, '0')}`,
    region,
    city: region,
    principalName: `Dr. Principal ${index + 1}`,
    studentCount: 600 + Math.round(Math.random() * 600),
    teacherCount: 30 + Math.round(Math.random() * 50),
    classroomCount: 18 + Math.round(Math.random() * 20),
    status: index < 52 ? 'active' : 'inactive',
    attentionScore: attention,
    engagementScore: engagement,
    teacherPerformanceIndex: teacherPerf,
    trend: trends[Math.floor(Math.random() * trends.length)],
    lastUpdated: '2026-03-12T10:00:00Z',
  };
};

export const mockSchools: School[] = Array.from({ length: 56 }, (_, i) => generateSchool(i));

// Top schools by engagement for leaderboard
export const topSchoolsByEngagement: School[] = [...mockSchools]
  .sort((a, b) => b.engagementScore - a.engagementScore)
  .slice(0, 10);

export const platformTrendData: TrendDataPoint[] = Array.from({ length: 12 }, (_, i) => {
  const month = new Date(2026, i - 11 % 12, 1);
  return {
    date: month.toLocaleDateString('en-US', { month: 'short' }),
    attentionScore: Math.round(65 + Math.random() * 20),
    engagementScore: Math.round(62 + Math.random() * 22),
    participationScore: Math.round(60 + Math.random() * 25),
  };
});

export const schoolComparisonData: SchoolComparison[] = mockSchools.slice(0, 12).map(s => ({
  schoolId: s.id,
  schoolName: s.shortCode,
  attentionScore: s.attentionScore,
  engagementScore: s.engagementScore,
  teacherPerformance: s.teacherPerformanceIndex,
  studentCount: s.studentCount,
}));

export const platformHeatmapData: HeatmapCell[] = (() => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const times = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'];
  const cells: HeatmapCell[] = [];
  days.forEach(day => {
    times.forEach(time => {
      const hour = parseInt(time.split(':')[0]);
      const base = hour >= 10 && hour <= 12 ? 78 : hour >= 14 ? 63 : 70;
      cells.push({ row: day, col: time, value: Math.round(base + (Math.random() - 0.5) * 20) });
    });
  });
  return cells;
})();

export const platformInsights: AIInsight[] = [
  {
    id: 'ins-001',
    title: 'Low Engagement Alert',
    description: 'School 12 has the lowest engagement score this week at 58. Consider reviewing classroom strategies.',
    severity: 'warning',
    scope: 'school',
    scopeId: 'school-012',
    timestamp: '2026-03-12T09:00:00Z',
    actionLabel: 'View School',
    category: 'engagement',
  },
  {
    id: 'ins-002',
    title: 'Attention Drop Pattern',
    description: 'Average student attention drops after 25 minutes across 18 schools. Lesson pacing may need adjustment.',
    severity: 'info',
    scope: 'platform',
    timestamp: '2026-03-12T08:30:00Z',
    category: 'attention',
  },
  {
    id: 'ins-003',
    title: 'High Teacher Interaction',
    description: 'Teacher interaction levels are highest in School 7, correlating with 12% better engagement.',
    severity: 'positive',
    scope: 'school',
    scopeId: 'school-007',
    timestamp: '2026-03-12T07:45:00Z',
    actionLabel: 'View Report',
    category: 'teacher',
  },
  {
    id: 'ins-004',
    title: 'Afternoon Slump Detected',
    description: 'Engagement drops by an average of 18% during 13:00–15:00 sessions platform-wide.',
    severity: 'warning',
    scope: 'platform',
    timestamp: '2026-03-11T16:00:00Z',
    category: 'engagement',
  },
  {
    id: 'ins-005',
    title: 'Regional Performance Gap',
    description: 'Istanbul region schools outperform Konya region by an average of 14 engagement points.',
    severity: 'info',
    scope: 'platform',
    timestamp: '2026-03-11T12:00:00Z',
    category: 'engagement',
  },
];
