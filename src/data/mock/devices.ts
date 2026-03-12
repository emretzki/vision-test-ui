/**
 * ClassInsight AI - Mock Data: Devices & Alerts
 */

import type { Device, Alert } from '@/types';

export const mockDevices: Device[] = Array.from({ length: 24 }, (_, i) => {
  const statuses: Array<Device['status']> = ['online', 'online', 'online', 'online', 'degraded', 'offline', 'maintenance'];
  const status = statuses[Math.floor(Math.random() * statuses.length)];
  return {
    id: `device-${String(i + 1).padStart(3, '0')}`,
    schoolId: 'school-001',
    classroomId: `classroom-school-001-${String((i % 20) + 1).padStart(2, '0')}`,
    cameraId: `CAM-${String(i + 1).padStart(4, '0')}`,
    type: i < 20 ? 'classroom_camera' : i < 22 ? 'edge_node' : 'gateway',
    status,
    latencyMs: status === 'online' ? Math.round(12 + Math.random() * 40) :
               status === 'degraded' ? Math.round(120 + Math.random() * 180) : 0,
    lastSyncAt: status !== 'offline' ? new Date(Date.now() - Math.random() * 3600000).toISOString() : '2026-03-11T16:00:00Z',
    firmwareVersion: `v${2 + (i % 2)}.${Math.floor(Math.random() * 10)}.${Math.floor(Math.random() * 20)}`,
    analyticsProcessingStatus: status === 'offline' ? 'failed' : status === 'degraded' ? 'delayed' : 'normal',
    streamQuality: status === 'online' ? (Math.random() > 0.2 ? 'HD' : 'SD') : status === 'degraded' ? 'degraded' : 'offline',
  };
});

export const deviceSummary = {
  total: 24,
  online: mockDevices.filter(d => d.status === 'online').length,
  offline: mockDevices.filter(d => d.status === 'offline').length,
  degraded: mockDevices.filter(d => d.status === 'degraded').length,
  maintenance: mockDevices.filter(d => d.status === 'maintenance').length,
};

export const mockAlerts: Alert[] = [
  {
    id: 'alert-001',
    title: 'Camera Offline',
    message: 'CAM-0018 in Classroom 18 has been offline for 2 hours. Analytics processing suspended.',
    severity: 'high',
    deviceId: 'device-018',
    schoolId: 'school-001',
    classroomId: 'classroom-school-001-18',
    timestamp: '2026-03-12T08:15:00Z',
    resolved: false,
    category: 'device',
  },
  {
    id: 'alert-002',
    title: 'Degraded Stream Quality',
    message: 'CAM-0012 is transmitting at degraded quality. Latency: 245ms. Analytics accuracy may be reduced.',
    severity: 'medium',
    deviceId: 'device-012',
    schoolId: 'school-001',
    classroomId: 'classroom-school-001-12',
    timestamp: '2026-03-12T09:30:00Z',
    resolved: false,
    category: 'device',
  },
  {
    id: 'alert-003',
    title: 'Analytics Processing Delayed',
    message: 'AI pipeline processing delay detected for classroom-school-001-07. Results may be 5–10 minutes behind.',
    severity: 'medium',
    schoolId: 'school-001',
    classroomId: 'classroom-school-001-07',
    timestamp: '2026-03-12T10:05:00Z',
    resolved: false,
    category: 'analytics',
  },
  {
    id: 'alert-004',
    title: 'Device Firmware Outdated',
    message: '6 devices are running outdated firmware (v2.x). Schedule update during maintenance window.',
    severity: 'low',
    schoolId: 'school-001',
    timestamp: '2026-03-11T20:00:00Z',
    resolved: false,
    category: 'device',
  },
  {
    id: 'alert-005',
    title: 'Camera Reconnected',
    message: 'CAM-0005 has reconnected and resumed normal analytics processing.',
    severity: 'low',
    deviceId: 'device-005',
    schoolId: 'school-001',
    classroomId: 'classroom-school-001-05',
    timestamp: '2026-03-12T07:45:00Z',
    resolved: true,
    category: 'device',
  },
];
