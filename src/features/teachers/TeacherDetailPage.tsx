/**
 * Teacher Performance Dashboard
 */

import { ArrowLeft } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { mockTeachers, teacherInsights, teacherMovementZones, teacherEngagementImpact, teacherTrendData } from '@/data/mock/teachers';
import { KPICard, SectionCard, InsightCard, PageHeader, ScoreBar } from '@/components/ui';
import { TrendLineChart, TeacherImpactChart, TeacherCoverageMap } from '@/components/charts';

export function TeacherDetailPage() {
  const { teacherId } = useParams();
  const teacher = mockTeachers.find(t => t.id === teacherId) ?? mockTeachers[0];

  return (
    <div className="pb-4">
      <div className="flex items-center gap-2 mb-4">
        <Link to="/teachers" className="flex items-center gap-1 text-[12px] text-[#0078D4] hover:underline">
          <ArrowLeft size={13} /> Teachers
        </Link>
        <span className="text-[#c8c6c4]">/</span>
        <span className="text-[12px] text-[#605e5c]">{teacher.name}</span>
      </div>

      {/* Profile header */}
      <div className="card p-4 mb-5 flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-[#EFF6FC] border-2 border-[#bfdbfe] flex items-center justify-center shrink-0">
          <span className="text-[18px] font-semibold text-[#0078D4]">{teacher.avatarInitials}</span>
        </div>
        <div className="flex-1">
          <h2 className="text-[16px] font-semibold text-[#201f1e]">{teacher.name}</h2>
          <p className="text-[12px] text-[#605e5c] mt-0.5">{teacher.subjects.join(' · ')} · {teacher.yearsExperience} years experience</p>
          <p className="text-[11px] text-[#a19f9d]">{teacher.email}</p>
        </div>
        <div>
          <div className="text-[11px] text-[#a19f9d] mb-1">Performance Index</div>
          <div className="text-[28px] font-semibold text-[#0078D4]">{teacher.performanceIndex}</div>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-3 mb-5">
        <KPICard label="Interaction Rate" value={teacher.interactionRate} unit="%" change={5} changeDirection="up" color="blue" />
        <KPICard label="Teacher Coverage" value={teacher.teacherCoverage} unit="%" change={2} changeDirection="up" color="teal" description="of classroom" />
        <KPICard label="Questions / Lesson" value={teacher.questionsAskedPerLesson} change={3} changeDirection="up" color="green" />
        <KPICard label="Student Response Rate" value={teacher.studentResponseRate} unit="%" change={-1} changeDirection="down" color="orange" />
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        {/* Coverage map */}
        <SectionCard title="Teacher Coverage Map" subtitle="Movement coverage by classroom zone">
          <TeacherCoverageMap zones={teacherMovementZones} />
        </SectionCard>

        {/* Engagement impact chart */}
        <div className="col-span-2">
          <SectionCard title="Engagement Impact" subtitle="Correlation between interaction rate and engagement per lesson">
            <TeacherImpactChart data={teacherEngagementImpact} height={220} />
          </SectionCard>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Trend */}
        <SectionCard title="Performance Trend" subtitle="Engagement scores over last 8 weeks">
          <TrendLineChart data={teacherTrendData} height={200} showLegend />
        </SectionCard>

        {/* AI coaching cards */}
        <SectionCard title="AI Coaching Insights">
          <div className="space-y-2">
            {teacherInsights.map(ins => <InsightCard key={ins.id} insight={ins} compact />)}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
