/**
 * Student Performance Dashboard
 */

import { ArrowLeft } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { mockStudents, studentWeeklyTrend, studentInsights } from '@/data/mock/students';
import { KPICard, SectionCard, InsightCard, PageHeader, StatusBadge, ScoreBar } from '@/components/ui';
import { TrendLineChart, SubjectBarChart } from '@/components/charts';

export function StudentDetailPage() {
  const { studentId } = useParams();
  const student = mockStudents.find(s => s.id === studentId) ?? mockStudents[0];

  return (
    <div className="pb-4">
      <div className="flex items-center gap-2 mb-4">
        <Link to="/students" className="flex items-center gap-1 text-[12px] text-[#0078D4] hover:underline">
          <ArrowLeft size={13} /> Students
        </Link>
        <span className="text-[#c8c6c4]">/</span>
        <span className="text-[12px] text-[#605e5c]">{student.name}</span>
      </div>

      {/* Student profile card */}
      <div className="card p-4 mb-5 flex items-center gap-5">
        <div className="w-14 h-14 rounded-full bg-[#f3f2f1] border-2 border-[#e1dfdd] flex items-center justify-center shrink-0">
          <span className="text-[18px] font-semibold text-[#605e5c]">{student.avatarInitials}</span>
        </div>
        <div className="flex-1">
          <h2 className="text-[16px] font-semibold text-[#201f1e]">{student.name}</h2>
          <p className="text-[12px] text-[#605e5c] mt-0.5">Grade {student.grade} · Section {student.section} · Class 9A</p>
          <div className="flex items-center gap-3 mt-1.5">
            <div className="text-[11px] text-[#a19f9d]">
              Attendance: <span className="text-[#201f1e] font-medium">{student.attendance}%</span>
            </div>
            <StatusBadge
              label={student.lastLessonStatus.charAt(0).toUpperCase() + student.lastLessonStatus.slice(1)}
              variant={student.lastLessonStatus === 'focused' ? 'success' : student.lastLessonStatus === 'distracted' ? 'warning' : 'neutral'}
              dot
            />
          </div>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        <KPICard label="Attention Score" value={student.attentionScore} unit="/100" change={4} changeDirection="up" color="blue" />
        <KPICard label="Participation Score" value={student.participationScore} unit="/100" change={8} changeDirection="up" color="green" description="improving" />
        <KPICard label="Engagement Index" value={student.engagementIndex} unit="/100" change={2} changeDirection="up" color="teal" />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <SectionCard title="Weekly Attention Trend" subtitle="This week · Daily scores">
          <TrendLineChart data={studentWeeklyTrend} height={200} showParticipation showLegend />
        </SectionCard>

        <SectionCard title="Subject Engagement" subtitle="Student score vs class average">
          <SubjectBarChart data={student.subjectEngagement} height={200} />
        </SectionCard>
      </div>

      {/* Behavior indicators + AI insights */}
      <div className="grid grid-cols-2 gap-4">
        <SectionCard title="Behavior Indicators" subtitle="Session behavioral analytics">
          <div className="space-y-5 py-2">
            {[
              { label: 'Focus', value: student.behaviorIndicators.focus, color: '#0078D4', desc: 'Sustained attention during sessions' },
              { label: 'Distraction', value: student.behaviorIndicators.distraction, color: '#D83B01', desc: 'Off-task behavior frequency', invert: true },
              { label: 'Participation', value: student.behaviorIndicators.participation, color: '#107C10', desc: 'Active involvement in activities' },
            ].map(item => (
              <div key={item.label}>
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <div className="text-[12px] font-semibold text-[#201f1e]">{item.label}</div>
                    <div className="text-[11px] text-[#a19f9d]">{item.desc}</div>
                  </div>
                  <span className="text-[20px] font-semibold" style={{ color: item.color }}>{item.value}</span>
                </div>
                <ScoreBar value={item.value} color={item.color} />
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="AI Learning Insights">
          <div className="space-y-2">
            {studentInsights.map(ins => <InsightCard key={ins.id} insight={ins} compact />)}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
