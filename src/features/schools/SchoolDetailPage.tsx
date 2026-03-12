/**
 * School Detail Page - Single school administrator view
 */

import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Users, GraduationCap, BookOpen, Activity, ArrowRight } from 'lucide-react';
import { mockSchools, platformInsights } from '@/data/mock/schools';
import { mockClassrooms } from '@/data/mock/classrooms';
import { mockTeachers } from '@/data/mock/teachers';
import { KPICard, SectionCard, InsightCard, PageHeader, StatusBadge, ScoreBar, TrendChip } from '@/components/ui';
import { TrendLineChart, ComparisonBarChart } from '@/components/charts';

export function SchoolDetailPage() {
  const { schoolId } = useParams();
  const school = mockSchools.find(s => s.id === schoolId) ?? mockSchools[0];
  const classrooms = mockClassrooms.slice(0, 8);
  const teachers = mockTeachers.slice(0, 6);

  const schoolInsights = platformInsights.slice(0, 3).map(i => ({
    ...i,
    scope: 'school' as const,
    scopeId: school.id,
  }));

  const weeklyTrend = Array.from({ length: 7 }, (_, i) => ({
    date: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Mon', 'Tue'][i],
    attentionScore: Math.round(60 + Math.random() * 25),
    engagementScore: Math.round(58 + Math.random() * 27),
  }));

  return (
    <div className="pb-4">
      <div className="flex items-center gap-2 mb-4">
        <Link to="/schools" className="flex items-center gap-1 text-[12px] text-[#0078D4] hover:underline">
          <ArrowLeft size={13} /> Schools
        </Link>
        <span className="text-[#c8c6c4]">/</span>
        <span className="text-[12px] text-[#605e5c]">{school.name}</span>
      </div>

      <PageHeader title={school.name} subtitle={`${school.region} · ${school.city} · Principal: ${school.principalName}`}>
        <StatusBadge label={school.status === 'active' ? 'Active' : 'Inactive'} variant={school.status === 'active' ? 'success' : 'neutral'} dot />
        <button className="btn-primary text-[12px]">Generate Report</button>
      </PageHeader>

      {/* KPIs */}
      <div className="grid grid-cols-5 gap-3 mb-5">
        <KPICard label="Teachers" value={school.teacherCount} icon={<Users size={15} />} color="blue" changeDirection="neutral" description="active staff" />
        <KPICard label="Students" value={school.studentCount.toLocaleString()} icon={<GraduationCap size={15} />} color="green" changeDirection="neutral" description="enrolled" />
        <KPICard label="Classrooms" value={school.classroomCount} icon={<BookOpen size={15} />} color="teal" changeDirection="neutral" />
        <KPICard label="Avg Attention" value={school.attentionScore} unit="/100" change={3} changeDirection="up" color="blue" />
        <KPICard label="Participation Score" value={Math.round(school.engagementScore * 0.9)} unit="/100" change={-2} changeDirection="down" color="orange" />
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        {/* Weekly trend */}
        <div className="col-span-2">
          <SectionCard title="Weekly Learning Trend" subtitle="Attention and engagement this week">
            <TrendLineChart data={weeklyTrend} height={200} showLegend />
          </SectionCard>
        </div>

        {/* AI insights */}
        <SectionCard title="AI Recommendations">
          <div className="space-y-2">
            {schoolInsights.map(ins => <InsightCard key={ins.id} insight={ins} compact />)}
          </div>
        </SectionCard>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        {/* Classroom ranking */}
        <SectionCard title="Classroom Performance" subtitle="By engagement score"
          action={<Link to="/classrooms" className="text-[11px] text-[#0078D4] hover:underline flex items-center gap-0.5">All <ArrowRight size={11} /></Link>}
          noPadding>
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#edebe9]">
                {['Classroom', 'Students', 'Attention', 'Engagement', 'Status'].map(h => (
                  <th key={h} className="text-left px-4 py-2.5 text-[11px] font-medium text-[#605e5c]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edebe9]">
              {classrooms.map(cls => (
                <tr key={cls.id} className="hover:bg-[#faf9f8] transition-colors">
                  <td className="px-4 py-2.5">
                    <Link to={`/classrooms/${cls.id}`} className="text-[12px] font-medium text-[#0078D4] hover:underline">{cls.name}</Link>
                    <div className="text-[10px] text-[#a19f9d]">Grade {cls.grade}</div>
                  </td>
                  <td className="px-4 py-2.5 text-[12px] text-[#201f1e]">{cls.studentCount}</td>
                  <td className="px-4 py-2.5">
                    <div className="text-[12px] font-medium text-[#201f1e]">{cls.attentionScore}</div>
                  </td>
                  <td className="px-4 py-2.5">
                    <div className="text-[12px] font-medium text-[#201f1e] mb-1">{cls.engagementScore}</div>
                    <ScoreBar value={cls.engagementScore} showLabel={false} />
                  </td>
                  <td className="px-4 py-2.5">
                    <StatusBadge
                      label={cls.status === 'session_live' ? 'Live' : cls.status === 'active' ? 'Active' : 'Inactive'}
                      variant={cls.status === 'session_live' ? 'live' : cls.status === 'active' ? 'success' : 'neutral'}
                      dot
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </SectionCard>

        {/* Teacher comparison */}
        <SectionCard title="Teacher Performance" subtitle="Performance index comparison">
          <div className="space-y-3">
            {teachers.map(t => (
              <div key={t.id} className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-full bg-[#EFF6FC] flex items-center justify-center shrink-0">
                  <span className="text-[10px] font-semibold text-[#0078D4]">{t.avatarInitials}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <Link to={`/teachers/${t.id}`} className="text-[12px] font-medium text-[#201f1e] hover:text-[#0078D4] truncate">{t.name}</Link>
                    <span className="text-[11px] font-semibold text-[#605e5c] ml-2 shrink-0">{t.performanceIndex}</span>
                  </div>
                  <ScoreBar value={t.performanceIndex} showLabel={false} />
                </div>
                <TrendChip value={2} direction={t.trend === 'stable' ? 'neutral' : t.trend} />
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
