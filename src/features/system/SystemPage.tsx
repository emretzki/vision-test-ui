/**
 * System Screen - Platform monitoring and settings overview
 */

import { CheckCircle, AlertCircle, Settings, Shield, Bell, Users, Database, Cloud, Activity, type LucideIcon } from 'lucide-react';
import { PageHeader, SectionCard, StatusBadge } from '@/components/ui';

interface ServiceStatus {
  name: string;
  description: string;
  status: 'operational' | 'degraded' | 'down' | 'maintenance';
  latency?: string;
  uptime?: string;
  icon: LucideIcon;
}

const serviceStatuses: ServiceStatus[] = [
  { name: 'AI Processing Pipeline', description: 'Computer vision and attention analytics', status: 'operational', latency: '180ms', uptime: '99.9%', icon: Activity },
  { name: 'Desktop Sync Service', description: 'Local data sync and caching', status: 'operational', latency: '—', uptime: '100%', icon: Database },
  { name: 'Cloud API Gateway', description: 'Backend REST API connection', status: 'operational', latency: '42ms', uptime: '99.8%', icon: Cloud },
  { name: 'Device Communication Layer', description: 'Camera and edge node data stream', status: 'degraded', latency: '320ms', uptime: '97.2%', icon: Activity },
  { name: 'Authentication Service', description: 'SSO and role-based access', status: 'operational', latency: '28ms', uptime: '100%', icon: Shield },
  { name: 'Analytics Data Store', description: 'Historical data persistence', status: 'operational', latency: '65ms', uptime: '99.9%', icon: Database },
];

const statusVariant = (s: ServiceStatus['status']) =>
  s === 'operational' ? 'success' : s === 'degraded' ? 'warning' : s === 'down' ? 'error' : 'neutral';

const auditLog = [
  { action: 'Report exported', user: 'Platform Owner', time: '10:15 AM', type: 'info' },
  { action: 'Camera CAM-0018 went offline', user: 'System', time: '08:15 AM', type: 'warning' },
  { action: 'New teacher account created', user: 'Admin', time: 'Yesterday 4:30 PM', type: 'info' },
  { action: 'AI model updated to v2.4.1', user: 'System', time: 'Yesterday 2:00 AM', type: 'info' },
  { action: 'Bulk student data import completed', user: 'Admin', time: 'Mar 11 9:00 AM', type: 'info' },
];

export function SystemPage() {
  return (
    <div className="pb-4">
      <PageHeader title="System" subtitle="Platform health, service status, and system settings">
        <button className="btn-primary text-[12px] flex items-center gap-1.5">
          <Settings size={13} /> System Settings
        </button>
      </PageHeader>

      {/* Overall system health */}
      <div className="card p-4 mb-5 flex items-center gap-4 border-l-4 border-[#107C10]">
        <CheckCircle size={24} className="text-[#107C10] shrink-0" />
        <div>
          <div className="text-[14px] font-semibold text-[#201f1e]">All Systems Operational</div>
          <div className="text-[12px] text-[#605e5c]">1 service in degraded state · Last checked March 12, 2026 at 10:23 AM</div>
        </div>
        <div className="ml-auto">
          <StatusBadge label="Operational" variant="success" dot />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        {/* Service status */}
        <div className="col-span-2">
          <SectionCard title="Service Status" subtitle="Platform service health overview" noPadding>
            <div className="divide-y divide-[#edebe9]">
              {serviceStatuses.map(service => {
                const Icon = service.icon;
                return (
                  <div key={service.name} className="flex items-center gap-4 px-4 py-3 hover:bg-[#faf9f8] transition-colors">
                    <div className="w-8 h-8 bg-[#f3f2f1] rounded flex items-center justify-center shrink-0">
                      <Icon size={15} className="text-[#605e5c]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[12px] font-semibold text-[#201f1e]">{service.name}</div>
                      <div className="text-[11px] text-[#a19f9d]">{service.description}</div>
                    </div>
                    <div className="text-right shrink-0">
                      {service.latency && <div className="text-[11px] text-[#605e5c]">{service.latency}</div>}
                      {service.uptime && <div className="text-[10px] text-[#a19f9d]">{service.uptime} uptime</div>}
                    </div>
                    <StatusBadge
                      label={service.status.charAt(0).toUpperCase() + service.status.slice(1)}
                      variant={statusVariant(service.status)}
                      dot
                    />
                  </div>
                );
              })}
            </div>
          </SectionCard>
        </div>

        {/* Audit log */}
        <SectionCard title="Activity Log" subtitle="Recent system events">
          <div className="space-y-3">
            {auditLog.map((log, i) => (
              <div key={i} className="flex gap-2.5">
                {log.type === 'warning'
                  ? <AlertCircle size={14} className="text-[#D83B01] shrink-0 mt-0.5" />
                  : <CheckCircle size={14} className="text-[#107C10] shrink-0 mt-0.5" />
                }
                <div>
                  <div className="text-[12px] text-[#201f1e]">{log.action}</div>
                  <div className="text-[10px] text-[#a19f9d]">{log.user} · {log.time}</div>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      {/* Settings sections */}
      <div className="grid grid-cols-2 gap-4">
        {/* Organization settings */}
        <SectionCard title="Organization Settings" subtitle="Platform-wide configuration">
          <div className="space-y-3">
            {([
              { icon: Users as LucideIcon, label: 'User Roles & Permissions', desc: 'Manage platform owner, admin, and teacher roles', badge: '3 roles' },
              { icon: Bell as LucideIcon, label: 'Notification Preferences', desc: 'Configure alert thresholds and delivery methods', badge: null },
              { icon: Shield as LucideIcon, label: 'Privacy & Data Settings', desc: 'Data retention, anonymization, and access controls', badge: 'GDPR' },
              { icon: Database as LucideIcon, label: 'API Connectivity', desc: 'Backend API endpoint configuration', badge: 'Connected' },
            ] as { icon: LucideIcon; label: string; desc: string; badge: string | null }[]).map(item => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="flex items-start gap-3 p-3 rounded border border-[#edebe9] hover:border-[#c8c6c4] hover:bg-[#faf9f8] cursor-pointer transition-all">
                  <div className="w-7 h-7 bg-[#EFF6FC] rounded flex items-center justify-center shrink-0">
                    <Icon size={13} className="text-[#0078D4]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[12px] font-semibold text-[#201f1e]">{item.label}</div>
                    <div className="text-[11px] text-[#a19f9d] mt-0.5">{item.desc}</div>
                  </div>
                  {item.badge && <StatusBadge label={item.badge} variant="info" />}
                </div>
              );
            })}
          </div>
        </SectionCard>

        {/* Desktop integration status */}
        <SectionCard title="Desktop Integration" subtitle="Tauri native integration status">
          <div className="space-y-3">
            <div className="p-3 rounded border border-[#edebe9] bg-[#faf9f8]">
              <div className="flex items-center justify-between mb-2">
                <div className="text-[12px] font-semibold text-[#201f1e]">Tauri Runtime</div>
                <StatusBadge label="Web Mode" variant="info" />
              </div>
              <div className="text-[11px] text-[#a19f9d]">
                Running in browser preview mode. Native Tauri features (notifications, file system, native dialogs) will be available when packaged as a desktop application.
              </div>
            </div>
            {[
              { label: 'Native Notifications', status: 'Pending Tauri', variant: 'neutral' as const },
              { label: 'Local Data Persistence', status: 'localStorage (stub)', variant: 'warning' as const },
              { label: 'Export / Save Dialog', status: 'Pending Tauri', variant: 'neutral' as const },
              { label: 'System Tray Alerts', status: 'Pending Tauri', variant: 'neutral' as const },
              { label: 'Auto-Update', status: 'Pending Tauri', variant: 'neutral' as const },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between py-2 border-b border-[#edebe9] last:border-0">
                <span className="text-[12px] text-[#201f1e]">{item.label}</span>
                <StatusBadge label={item.status} variant={item.variant} />
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
