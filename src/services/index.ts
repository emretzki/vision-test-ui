/**
 * ClassInsight AI - Service Abstraction Layer
 *
 * This module provides clean service abstractions over mock data.
 * Each service is a simple interface over the data layer, designed
 * to be replaced with real API calls without touching UI components.
 *
 * TAURI INTEGRATION BOUNDARY:
 * Replace mockData imports with `invoke()` from '@tauri-apps/api/tauri'
 * when connecting to the Rust backend.
 */

import { mockSchools, platformTrendData, platformInsights, platformHeatmapData, schoolComparisonData, mockOrganization } from '@/data/mock/schools';
import { mockClassrooms, demoClassroom, classroomTrendData, classroomInsights, classroomHeatmapData, lessonAttentionTimeline, mockLessonHistory, liveClassroomMetrics } from '@/data/mock/classrooms';
import { mockTeachers, demoTeacher, teacherTrendData, teacherInsights, teacherMovementZones, teacherEngagementImpact } from '@/data/mock/teachers';
import { mockStudents, demoStudent, studentWeeklyTrend, studentInsights } from '@/data/mock/students';
import { mockDevices, mockAlerts, deviceSummary } from '@/data/mock/devices';

// ─────────────────────────────────────────────────────────────
// Schools Service
// ─────────────────────────────────────────────────────────────

export const schoolsService = {
  getOrganization: async () => mockOrganization,
  getSchools: async () => mockSchools,
  getSchoolById: async (id: string) => mockSchools.find(s => s.id === id) ?? mockSchools[0],
  getPlatformTrend: async () => platformTrendData,
  getPlatformInsights: async () => platformInsights,
  getPlatformHeatmap: async () => platformHeatmapData,
  getSchoolComparison: async () => schoolComparisonData,
};

// ─────────────────────────────────────────────────────────────
// Classrooms Service
// ─────────────────────────────────────────────────────────────

export const classroomsService = {
  getClassrooms: async (schoolId?: string) =>
    schoolId ? mockClassrooms.filter(c => c.schoolId === schoolId) : mockClassrooms,
  getClassroomById: async (id: string) => mockClassrooms.find(c => c.id === id) ?? demoClassroom,
  getLiveMetrics: async (_classroomId: string) => liveClassroomMetrics,
  getClassroomTrend: async (_classroomId: string) => classroomTrendData,
  getClassroomInsights: async (_classroomId: string) => classroomInsights,
  getClassroomHeatmap: async (_classroomId: string) => classroomHeatmapData,
  getLessonTimeline: async (_classroomId: string) => lessonAttentionTimeline,
  getLessonHistory: async (_classroomId: string) => mockLessonHistory,
};

// ─────────────────────────────────────────────────────────────
// Teachers Service
// ─────────────────────────────────────────────────────────────

export const teachersService = {
  getTeachers: async (schoolId?: string) =>
    schoolId ? mockTeachers.filter(t => t.schoolId === schoolId) : mockTeachers,
  getTeacherById: async (id: string) => mockTeachers.find(t => t.id === id) ?? demoTeacher,
  getTeacherTrend: async (_teacherId: string) => teacherTrendData,
  getTeacherInsights: async (_teacherId: string) => teacherInsights,
  getTeacherMovementZones: async (_teacherId: string) => teacherMovementZones,
  getTeacherEngagementImpact: async (_teacherId: string) => teacherEngagementImpact,
};

// ─────────────────────────────────────────────────────────────
// Students Service
// ─────────────────────────────────────────────────────────────

export const studentsService = {
  getStudents: async (classroomId?: string) =>
    classroomId ? mockStudents.filter(s => s.classroomId === classroomId) : mockStudents,
  getStudentById: async (id: string) => mockStudents.find(s => s.id === id) ?? demoStudent,
  getStudentTrend: async (_studentId: string) => studentWeeklyTrend,
  getStudentInsights: async (_studentId: string) => studentInsights,
};

// ─────────────────────────────────────────────────────────────
// Analytics Service
// ─────────────────────────────────────────────────────────────

export const analyticsService = {
  getPlatformTrend: async () => platformTrendData,
  getSchoolComparison: async () => schoolComparisonData,
  // TAURI COMMAND PLACEHOLDER:
  // getExportReport: async (params) => invoke('generate_report', params),
};

// ─────────────────────────────────────────────────────────────
// Devices Service
// ─────────────────────────────────────────────────────────────

export const devicesService = {
  getDevices: async (schoolId?: string) =>
    schoolId ? mockDevices.filter(d => d.schoolId === schoolId) : mockDevices,
  getDeviceSummary: async () => deviceSummary,
  getAlerts: async () => mockAlerts,
};
