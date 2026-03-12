import { Routes, Route, Navigate } from 'react-router-dom';
import { AppShell } from '@/layout/AppShell';

// Feature screens
import { PlatformDashboard } from '@/features/dashboard/PlatformDashboard';
import { SchoolsPage } from '@/features/schools/SchoolsPage';
import { SchoolDetailPage } from '@/features/schools/SchoolDetailPage';
import { ClassroomsPage } from '@/features/classrooms/ClassroomsPage';
import { ClassroomDetailPage } from '@/features/classrooms/ClassroomDetailPage';
import { TeachersPage } from '@/features/teachers/TeachersPage';
import { TeacherDetailPage } from '@/features/teachers/TeacherDetailPage';
import { StudentsPage } from '@/features/students/StudentsPage';
import { StudentDetailPage } from '@/features/students/StudentDetailPage';
import { AnalyticsPage } from '@/features/analytics/AnalyticsPage';
import { DevicesPage } from '@/features/devices/DevicesPage';
import { SystemPage } from '@/features/system/SystemPage';

export default function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<PlatformDashboard />} />
        <Route path="/schools" element={<SchoolsPage />} />
        <Route path="/schools/:schoolId" element={<SchoolDetailPage />} />
        <Route path="/classrooms" element={<ClassroomsPage />} />
        <Route path="/classrooms/:classroomId" element={<ClassroomDetailPage />} />
        <Route path="/teachers" element={<TeachersPage />} />
        <Route path="/teachers/:teacherId" element={<TeacherDetailPage />} />
        <Route path="/students" element={<StudentsPage />} />
        <Route path="/students/:studentId" element={<StudentDetailPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/devices" element={<DevicesPage />} />
        <Route path="/system" element={<SystemPage />} />
      </Routes>
    </AppShell>
  );
}
