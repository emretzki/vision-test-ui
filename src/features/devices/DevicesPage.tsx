/**
 * Devices / Camera Monitoring Page
 */

import { useState } from 'react';
import { Monitor, Wifi, WifiOff, AlertTriangle } from 'lucide-react';
import { mockDevices, mockAlerts, deviceSummary } from '@/data/mock/devices';
import { PageHeader, SectionCard, StatusBadge, KPICard, InsightCard } from '@/components/ui';

export function DevicesPage() {
  const [filter, setFilter] = useState<'all' | 'online' | 'offline' | 'degraded'>('all');
  const filtered = mockDevices.filter(d => filter === 'all' || d.status === filter);
  const unresolvedAlerts = mockAlerts.filter(a => !a.resolved);

  const alertInsights = unresolvedAlerts.map(a => ({
    id: a.id,
    title: a.title,
    description: a.message,
    severity: (a.severity === 'high' || a.severity === 'critical' ? 'warning' : a.severity === 'medium' ? 'info' : 'info') as 'warning' | 'info' | 'positive' | 'critical',
    scope: 'platform' as const,
    timestamp: a.timestamp,
    category: 'system' as const,
  }));

  return (
    <div className="pb-4">
      <PageHeader title="Devices & Cameras" subtitle="Infrastructure monitoring for all classroom devices">
        <button className="btn-secondary text-[12px] flex items-center gap-1.5">
          <Monitor size={13} /> Refresh Status
        </button>
      </PageHeader>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-3 mb-5">
        <KPICard label="Total Devices" value={deviceSummary.total} icon={<Monitor size={15} />} color="blue" changeDirection="neutral" />
        <KPICard label="Online" value={deviceSummary.online} icon={<Wifi size={15} />} color="green" change={0} changeDirection="neutral" description="streaming" />
        <KPICard label="Offline" value={deviceSummary.offline} icon={<WifiOff size={15} />} color="red" changeDirection="neutral" description="need attention" />
        <KPICard label="Degraded" value={deviceSummary.degraded} icon={<AlertTriangle size={15} />} color="orange" changeDirection="neutral" description="reduced quality" />
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        {/* Device table - 2 cols */}
        <div className="col-span-2">
          <SectionCard
            title="Camera & Device List"
            subtitle="All registered devices"
            noPadding
            action={
              <div className="flex items-center bg-[#f3f2f1] rounded p-0.5 gap-0.5">
                {(['all', 'online', 'offline', 'degraded'] as const).map(f => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded transition-all capitalize ${filter === f ? 'bg-white text-[#0078D4] shadow-sm' : 'text-[#605e5c]'}`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            }
          >
            <table className="w-full">
              <thead>
                <tr className="bg-[#faf9f8] border-b border-[#edebe9]">
                  {['Camera ID', 'School', 'Classroom', 'Type', 'Status', 'Latency', 'Stream', 'Last Sync'].map(h => (
                    <th key={h} className="text-left px-4 py-2.5 text-[11px] font-semibold text-[#605e5c] uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#edebe9]">
                {filtered.map(d => (
                  <tr key={d.id} className="hover:bg-[#faf9f8] transition-colors">
                    <td className="px-4 py-2.5">
                      <span className="text-[12px] font-medium font-mono text-[#201f1e]">{d.cameraId}</span>
                    </td>
                    <td className="px-4 py-2.5 text-[11px] text-[#605e5c]">School 01</td>
                    <td className="px-4 py-2.5 text-[11px] text-[#605e5c]">
                      {d.classroomId.split('-').pop()}
                    </td>
                    <td className="px-4 py-2.5">
                      <span className="text-[11px] text-[#605e5c] capitalize">{d.type.replace('_', ' ')}</span>
                    </td>
                    <td className="px-4 py-2.5">
                      <StatusBadge
                        label={d.status.charAt(0).toUpperCase() + d.status.slice(1)}
                        variant={d.status === 'online' ? 'success' : d.status === 'offline' ? 'error' : d.status === 'degraded' ? 'warning' : 'neutral'}
                        dot
                      />
                    </td>
                    <td className="px-4 py-2.5 text-[12px] font-medium font-mono text-[#201f1e]">
                      {d.status === 'offline' ? '—' : `${d.latencyMs}ms`}
                    </td>
                    <td className="px-4 py-2.5">
                      <StatusBadge
                        label={d.streamQuality}
                        variant={d.streamQuality === 'HD' ? 'success' : d.streamQuality === 'SD' ? 'info' : d.streamQuality === 'degraded' ? 'warning' : 'error'}
                      />
                    </td>
                    <td className="px-4 py-2.5 text-[11px] text-[#a19f9d]">
                      {d.status !== 'offline' ? new Date(d.lastSyncAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }) : 'No sync'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SectionCard>
        </div>

        {/* Alerts panel */}
        <SectionCard title="Active Alerts" subtitle={`${unresolvedAlerts.length} unresolved`}>
          <div className="space-y-2">
            {alertInsights.map(ins => <InsightCard key={ins.id} insight={ins} compact />)}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
