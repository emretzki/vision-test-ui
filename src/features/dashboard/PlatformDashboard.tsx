/**
 * Platform Owner Dashboard
 * Multi-school executive overview for 56 schools
 */

import { useState } from 'react';
import {
  School, Users, GraduationCap, Activity, TrendingUp,
  ArrowRight, BarChart3
} from 'lucide-react';
import { mockSchools, platformTrendData, platformInsights, platformHeatmapData, schoolComparisonData, mockOrganization } from '@/data/mock/schools';
import { KPICard, SectionCard, InsightCard, StatusBadge, PageHeader, TrendChip, ScoreBar } from '@/components/ui';
import { TrendLineChart, ComparisonBarChart, HeatmapBlock } from '@/components/charts';
import { Link } from 'react-router-dom';
import clsx from 'clsx';

export function PlatformDashboard() {
  const [trendFilter, setTrendFilter] = useState<'7d' | '30d' | '90d'>('30d');
  const org = mockOrganization;
  const totalStudents = org.totalStudents.toLocaleString();
  const activeSchools = mockSchools.filter(s => s.status === 'active').length;
  const activeClassrooms = mockSchools.reduce((s, school) => s + school.classroomCount, 0);
  const avgAttention = Math.round(mockSchools.reduce((s, sch) => s + sch.attentionScore, 0) / mockSchools.length);
  const avgEngagement = Math.round(mockSchools.reduce((s, sch) => s + sch.engagementScore, 0) / mockSchools.length);

  const sortedSchools = [...mockSchools].sort((a, b) => b.engagementScore - a.engagementScore).slice(0, 10);

  return (
    <div className="pb-4">
      <PageHeader
        title="Platform Overview"
        subtitle={`${org.name} · ${activeSchools} active schools · Last updated March 12, 2026 at 10:23 AM`}
      >
        <button className="btn-secondary text-[12px] flex items-center gap-1.5">
          <BarChart3 size={13} />
          Export Report
        </button>
        <button className="btn-primary text-[12px] flex items-center gap-1.5">
          <Activity size={13} />
          Live Status
        </button>
      </PageHeader>

      {/* KPI Row */}
      <div className="grid grid-cols-5 gap-3 mb-5">
        <KPICard
          label="Total Schools"
          value={56}
          change={0}
          changeDirection="neutral"
          description="4 inactive"
          icon={<School size={16} />}
          color="blue"
        />
        <KPICard
          label="Active Classrooms"
          value={activeClassrooms.toLocaleString()}
          change={2.4}
          changeDirection="up"
          description="vs last month"
          icon={<Users size={16} />}
          color="teal"
        />
        <KPICard
          label="Total Students"
          value={totalStudents}
          change={1.8}
          changeDirection="up"
          description="enrolled"
          icon={<GraduationCap size={16} />}
          color="green"
        />
        <KPICard
          label="Avg Attention Score"
          value={avgAttention}
          unit="/100"
          change={3.2}
          changeDirection="up"
          description="platform avg"
          color="blue"
        />
        <KPICard
          label="Avg Engagement Score"
          value={avgEngagement}
          unit="/100"
          change={-1.5}
          changeDirection="down"
          description="platform avg"
          color="orange"
        />
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        {/* Trend chart - 2 cols */}
        <div className="col-span-2">
          <SectionCard
            title="Global Learning Trend"
            subtitle="Platform-wide attention, engagement, and participation over time"
            action={
              <div className="flex items-center bg-[#f3f2f1] rounded p-0.5">
                {(['7d', '30d', '90d'] as const).map(f => (
                  <button key={f} onClick={() => setTrendFilter(f)}
                    className={clsx('px-2.5 py-1 text-[11px] font-medium rounded transition-all',
                      trendFilter === f ? 'bg-white text-[#0078D4] shadow-sm' : 'text-[#605e5c]')}>
                    {f}
                  </button>
                ))}
              </div>
            }
          >
            <TrendLineChart data={platformTrendData} height={210} showParticipation showLegend />
          </SectionCard>
        </div>

        {/* AI Insights - 1 col */}
        <SectionCard title="AI Insights" subtitle="Platform-wide intelligence" action={
          <button className="text-[11px] text-[#0078D4] hover:underline">View all</button>
        }>
          <div className="space-y-2">
            {platformInsights.map(insight => (
              <InsightCard key={insight.id} insight={insight} compact />
            ))}
          </div>
        </SectionCard>
      </div>

      {/* Second row */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        {/* School ranking table - 2 cols */}
        <div className="col-span-2">
          <SectionCard title="School Performance Ranking" subtitle="Top 10 schools by engagement score"
            action={<Link to="/schools" className="text-[11px] text-[#0078D4] hover:underline flex items-center gap-0.5">All Schools <ArrowRight size={11} /></Link>}
            noPadding>
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#edebe9]">
                  {['#', 'School', 'Attention', 'Engagement', 'Teacher Index', 'Trend', ''].map(h => (
                    <th key={h} className="text-left px-4 py-2.5 text-[11px] font-medium text-[#605e5c] last:w-16">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#edebe9]">
                {sortedSchools.map((school, i) => (
                  <tr key={school.id} className="hover:bg-[#faf9f8] transition-colors group">
                    <td className="px-4 py-2.5">
                      <span className="text-[12px] font-medium text-[#a19f9d]">{i + 1}</span>
                    </td>
                    <td className="px-4 py-2.5">
                      <div className="text-[12px] font-medium text-[#201f1e]">{school.name}</div>
                      <div className="text-[11px] text-[#a19f9d]">{school.city} · {school.studentCount} students</div>
                    </td>
                    <td className="px-4 py-2.5 w-28">
                      <div className="text-[12px] font-semibold text-[#201f1e] mb-1">{school.attentionScore}</div>
                      <ScoreBar value={school.attentionScore} />
                    </td>
                    <td className="px-4 py-2.5 w-28">
                      <div className="text-[12px] font-semibold text-[#201f1e] mb-1">{school.engagementScore}</div>
                      <ScoreBar value={school.engagementScore} color="#107C10" />
                    </td>
                    <td className="px-4 py-2.5">
                      <div className="text-[12px] text-[#201f1e]">{school.teacherPerformanceIndex}</div>
                    </td>
                    <td className="px-4 py-2.5">
                      <TrendChip
                        value={Math.round(Math.random() * 8 + 1)}
                        direction={school.trend === 'stable' ? 'neutral' : school.trend}
                      />
                    </td>
                    <td className="px-4 py-2.5">
                      <Link to={`/schools/${school.id}`}
                        className="opacity-0 group-hover:opacity-100 text-[11px] text-[#0078D4] hover:underline flex items-center gap-0.5 transition-opacity">
                        View <ArrowRight size={11} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </SectionCard>
        </div>

        {/* Engagement heatmap - 1 col */}
        <SectionCard title="Engagement Heatmap" subtitle="Day × Hour attention patterns (platform avg)">
          <HeatmapBlock data={platformHeatmapData} />
        </SectionCard>
      </div>

      {/* Third row: comparison chart */}
      <div className="grid grid-cols-2 gap-4">
        <SectionCard title="School Comparison" subtitle="Attention vs engagement scores (top 12 schools)">
          <ComparisonBarChart data={schoolComparisonData} height={230} />
        </SectionCard>

        <SectionCard title="Regional Summary" subtitle="Performance by region">
          <div className="divide-y divide-[#edebe9]">
            {['Istanbul', 'Ankara', 'Izmir', 'Bursa', 'Antalya', 'Adana', 'Kocaeli', 'Konya'].map((region, i) => {
              const regionSchools = mockSchools.filter(s => s.region === region);
              const avg = regionSchools.length > 0
                ? Math.round(regionSchools.reduce((s, sc) => s + sc.engagementScore, 0) / regionSchools.length)
                : 65;
              return (
                <div key={region} className="flex items-center gap-3 py-2.5">
                  <span className="text-[12px] text-[#201f1e] w-20 shrink-0">{region}</span>
                  <div className="flex-1">
                    <ScoreBar value={avg} />
                  </div>
                  <span className="text-[11px] font-medium text-[#605e5c] w-8 text-right">{avg}</span>
                  <StatusBadge
                    label={avg >= 75 ? 'Strong' : avg >= 65 ? 'Good' : 'At Risk'}
                    variant={avg >= 75 ? 'success' : avg >= 65 ? 'info' : 'warning'}
                  />
                </div>
              );
            })}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
