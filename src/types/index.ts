// ============================================================
// ClassInsight AI - Core Type Definitions
// All data models used across the platform
// ============================================================

// ─────────────────────────────────────────────────────────────
// Organization & School
// ─────────────────────────────────────────────────────────────

export interface Organization {
  id: string;
  name: string;
  logoUrl?: string;
  schoolCount: number;
  totalStudents: number;
  totalTeachers: number;
  region: string;
  createdAt: string;
}

export interface School {
  id: string;
  organizationId: string;
  name: string;
  shortCode: string;
  region: string;
  city: string;
  principalName: string;
  studentCount: number;
  teacherCount: number;
  classroomCount: number;
  status: 'active' | 'inactive';
  attentionScore: number;       // 0-100
  engagementScore: number;      // 0-100
  teacherPerformanceIndex: number; // 0-100
  trend: 'up' | 'down' | 'stable';
  lastUpdated: string;
}

// ─────────────────────────────────────────────────────────────
// Classroom & Session
// ─────────────────────────────────────────────────────────────

export interface Classroom {
  id: string;
  schoolId: string;
  name: string;
  grade: string;
  section: string;
  capacity: number;
  studentCount: number;
  teacherId: string;
  deviceId: string;
  attentionScore: number;
  engagementScore: number;
  participationScore: number;
  noiseLevel: 'low' | 'medium' | 'high';
  status: 'active' | 'inactive' | 'session_live';
  trend: 'up' | 'down' | 'stable';
  lastSessionDate: string;
}

export interface LiveClassroomMetrics {
  classroomId: string;
  timestamp: string;
  attentionScore: number;
  participationScore: number;
  noiseLevel: number; // dB-equivalent 0-100
  interactionRate: number; // percentage
  studentFocusDistribution: {
    high: number;
    medium: number;
    low: number;
  };
}

// ─────────────────────────────────────────────────────────────
// Teacher
// ─────────────────────────────────────────────────────────────

export interface Teacher {
  id: string;
  schoolId: string;
  name: string;
  email: string;
  subjects: string[];
  classroomIds: string[];
  interactionRate: number;
  teacherCoverage: number;     // % of classroom space covered
  questionsAskedPerLesson: number;
  studentResponseRate: number;
  performanceIndex: number;    // 0-100
  trend: 'up' | 'down' | 'stable';
  yearsExperience: number;
  status: 'active' | 'inactive';
  avatarInitials: string;
}

// ─────────────────────────────────────────────────────────────
// Student
// ─────────────────────────────────────────────────────────────

export interface Student {
  id: string;
  schoolId: string;
  classroomId: string;
  name: string;
  grade: string;
  section: string;
  attendance: number;           // percentage
  attentionScore: number;
  participationScore: number;
  engagementIndex: number;
  lastLessonStatus: 'focused' | 'distracted' | 'absent' | 'partial';
  subjectEngagement: SubjectEngagement[];
  behaviorIndicators: BehaviorIndicators;
  trend: 'up' | 'down' | 'stable';
  avatarInitials: string;
}

export interface SubjectEngagement {
  subject: string;
  score: number; // 0-100
  classAverage: number;
}

export interface BehaviorIndicators {
  focus: number;       // 0-100
  distraction: number; // 0-100
  participation: number; // 0-100
}

// ─────────────────────────────────────────────────────────────
// Lesson
// ─────────────────────────────────────────────────────────────

export interface Lesson {
  id: string;
  classroomId: string;
  teacherId: string;
  subject: string;
  date: string;
  startTime: string;
  endTime: string;
  durationMinutes: number;
  attentionScoreAvg: number;
  engagementScoreAvg: number;
  participationRate: number;
  keyMoments: LessonMoment[];
  status: 'completed' | 'live' | 'scheduled';
}

export interface LessonMoment {
  minuteMark: number;
  event: 'session_start' | 'focus_drop' | 'interaction_spike' | 'recovery' | 'distraction_peak' | 'high_engagement';
  label: string;
  attentionValue: number;
}

// ─────────────────────────────────────────────────────────────
// Device / Camera
// ─────────────────────────────────────────────────────────────

export interface Device {
  id: string;
  schoolId: string;
  classroomId: string;
  cameraId: string;
  type: 'classroom_camera' | 'edge_node' | 'gateway';
  status: 'online' | 'offline' | 'degraded' | 'maintenance';
  latencyMs: number;
  lastSyncAt: string;
  firmwareVersion: string;
  analyticsProcessingStatus: 'normal' | 'delayed' | 'failed';
  streamQuality: 'HD' | 'SD' | 'degraded' | 'offline';
}

// ─────────────────────────────────────────────────────────────
// Analytics & Trends
// ─────────────────────────────────────────────────────────────

export interface TrendDataPoint {
  date: string;
  attentionScore: number;
  engagementScore: number;
  participationScore: number;
  value?: number;
}

export interface SchoolComparison {
  schoolId: string;
  schoolName: string;
  attentionScore: number;
  engagementScore: number;
  teacherPerformance: number;
  studentCount: number;
}

export interface HeatmapCell {
  row: string;
  col: string;
  value: number; // 0-100
  label?: string;
}

// ─────────────────────────────────────────────────────────────
// AI Insights
// ─────────────────────────────────────────────────────────────

export type InsightSeverity = 'info' | 'warning' | 'positive' | 'critical';
export type InsightScope = 'platform' | 'school' | 'classroom' | 'teacher' | 'student';

export interface AIInsight {
  id: string;
  title: string;
  description: string;
  severity: InsightSeverity;
  scope: InsightScope;
  scopeId?: string;
  timestamp: string;
  actionLabel?: string;
  category: 'engagement' | 'attention' | 'behavior' | 'teacher' | 'system';
}

// ─────────────────────────────────────────────────────────────
// Alerts
// ─────────────────────────────────────────────────────────────

export type AlertSeverity = 'low' | 'medium' | 'high' | 'critical';

export interface Alert {
  id: string;
  title: string;
  message: string;
  severity: AlertSeverity;
  deviceId?: string;
  schoolId?: string;
  classroomId?: string;
  timestamp: string;
  resolved: boolean;
  category: 'device' | 'analytics' | 'system' | 'engagement';
}

// ─────────────────────────────────────────────────────────────
// Navigation & Routing
// ─────────────────────────────────────────────────────────────

export type UserRole = 'platform_owner' | 'school_admin' | 'teacher' | 'viewer';

export interface UserContext {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  schoolId?: string;
  classroomIds?: string[];
  avatarInitials: string;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

// ─────────────────────────────────────────────────────────────
// KPI & Metrics
// ─────────────────────────────────────────────────────────────

export interface KPIMetric {
  label: string;
  value: string | number;
  unit?: string;
  change?: number;          // percentage change vs prior period
  changeDirection: 'up' | 'down' | 'neutral';
  icon?: string;
  color?: 'blue' | 'green' | 'orange' | 'red' | 'purple' | 'teal';
}
