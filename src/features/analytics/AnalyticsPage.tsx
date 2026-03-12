/**
 * Analytics Hub - Consolidated analytics screens
 */

import { useState } from 'react';
import { Download, BarChart3 } from 'lucide-react';
import { platformTrendData, schoolComparisonData } from '@/data/mock/schools';
import { SectionCard, PageHeader, Tabs, FilterBar } from '@/components/ui';
import { TrendLineChart, ComparisonBarChart } from '@/components/charts';

const tabs = [
  { id: 'trends', label: 'Learning Trends' },
  { id: 'engagement', label: 'Engagement Analysis' },
  { id: 'classroom', label: 'Classroom Comparison' },
  { id: 'teacher', label: 'Teacher Impact' },
  { id: 'cohort', label: 'Student Cohort' },
];

const timeFilters = [
  { value: '7d', label: '7 Days' },
  { value: '30d', label: '30 Days' },
  { value: '90d', label: '90 Days' },
  { value: 'year', label: 'This Year' },
];

export function AnalyticsPage() {
  const [activeTab, setActiveTab] = useState('trends');
  const [timeFilter, setTimeFilter] = useState('30d');

  return (
    <div className="pb-4">
      <PageHeader title="Analytics Hub" subtitle="Consolidated analytics and reporting for the platform">
        <FilterBar filters={timeFilters} activeFilter={timeFilter} onChange={setTimeFilter} label="Period:" />
        <button className="btn-secondary text-[12px] flex items-center gap-1.5">
          <Download size={13} /> Export
        </button>
      </PageHeader>

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      {activeTab === 'trends' && (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-2">
              <SectionCard title="Platform Learning Trend" subtitle="Attention, engagement, and participation over time">
                <TrendLineChart data={platformTrendData} height={240} showParticipation showLegend />
              </SectionCard>
            </div>
            <SectionCard title="Trend Summary" subtitle={`Last ${timeFilter} insights`}>
              <div className="space-y-4 py-2">
                {[
                  { label: 'Peak Attention', value: '86', delta: '+4%', color: '#0078D4', detail: 'Tuesday mornings' },
                  { label: 'Peak Engagement', value: '82', delta: '+2%', color: '#107C10', detail: 'After Q&A sessions' },
                  { label: 'Attention Low', value: '58', delta: '-6%', color: '#D83B01', detail: 'Thursday afternoons' },
                  { label: 'Avg Duration Impact', value: '25m', delta: '', color: '#605e5c', detail: 'Attention drops after' },
                ].map(item => (
                  <div key={item.label} className="flex items-center justify-between py-2 border-b border-[#edebe9] last:border-0">
                    <div>
                      <div className="text-[12px] font-medium text-[#201f1e]">{item.label}</div>
                      <div className="text-[11px] text-[#a19f9d]">{item.detail}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[18px] font-semibold" style={{ color: item.color }}>{item.value}</div>
                      {item.delta && <div className="text-[11px] text-[#605e5c]">{item.delta} vs prev</div>}
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>
        </div>
      )}

      {activeTab === 'engagement' && (
        <div className="space-y-4">
          <SectionCard title="Engagement Analysis" subtitle="Platform-wide engagement patterns">
            <TrendLineChart data={platformTrendData.map(d => ({ ...d, attentionScore: d.engagementScore, engagementScore: d.participationScore }))} height={240} showLegend />
          </SectionCard>
        </div>
      )}

      {activeTab === 'classroom' && (
        <div className="space-y-4">
          <SectionCard title="Classroom Comparison" subtitle="Attention vs engagement for top 12 schools">
            <ComparisonBarChart data={schoolComparisonData} height={280} />
          </SectionCard>
        </div>
      )}

      {activeTab === 'teacher' && (
        <div className="space-y-4">
          <SectionCard title="Teacher Impact Analysis" subtitle="Interaction rate effect on student engagement">
            <div className="flex items-center justify-center py-16 text-center">
              <div>
                <BarChart3 size={40} className="text-[#c8c6c4] mx-auto mb-3" />
                <p className="text-[13px] font-medium text-[#605e5c]">Teacher Impact Analytics</p>
                <p className="text-[11px] text-[#a19f9d] mt-1 max-w-xs">
                  Individual teacher impact analysis with correlation data available in Teacher detail views.
                </p>
              </div>
            </div>
          </SectionCard>
        </div>
      )}

      {activeTab === 'cohort' && (
        <div className="space-y-4">
          <SectionCard title="Student Cohort Analysis" subtitle="Cohort-level performance metrics">
            <div className="grid grid-cols-3 gap-4 py-2">
              {[
                { label: 'High Performers', count: 182, pct: 32, color: '#107C10' },
                { label: 'On Track', count: 298, pct: 53, color: '#0078D4' },
                { label: 'At Risk', count: 84, pct: 15, color: '#D83B01' },
              ].map(cohort => (
                <div key={cohort.label} className="text-center p-6 rounded border border-[#e1dfdd]">
                  <div className="text-[32px] font-semibold mb-1" style={{ color: cohort.color }}>{cohort.count}</div>
                  <div className="text-[12px] font-medium text-[#201f1e]">{cohort.label}</div>
                  <div className="text-[11px] text-[#a19f9d] mt-0.5">{cohort.pct}% of students</div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      )}
    </div>
  );
}
