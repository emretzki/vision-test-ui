/**
 * Classroom Live Analytics Dashboard
 * Real-time classroom intelligence screen
 */

import { ArrowLeft, Activity, Video, Wifi, AlertCircle } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { mockClassrooms, classroomInsights, classroomHeatmapData, lessonAttentionTimeline, mockLessonHistory, liveClassroomMetrics } from '@/data/mock/classrooms';
import { KPICard, SectionCard, InsightCard, PageHeader, StatusBadge } from '@/components/ui';
import { AttentionTimelineChart, DonutChart, HeatmapBlock } from '@/components/charts';

export function ClassroomDetailPage() {
  const { classroomId } = useParams();
  const classroom = mockClassrooms.find(c => c.id === classroomId) ?? mockClassrooms[0];
  const metrics = liveClassroomMetrics;

  const focusData = [
    { name: 'High Focus', value: metrics.studentFocusDistribution.high, color: '#107C10' },
    { name: 'Medium Focus', value: metrics.studentFocusDistribution.medium, color: '#0078D4' },
    { name: 'Low Focus', value: metrics.studentFocusDistribution.low, color: '#D83B01' },
  ];

  return (
    <div className="pb-4">
      <div className="flex items-center gap-2 mb-4">
        <Link to="/classrooms" className="flex items-center gap-1 text-[12px] text-[#0078D4] hover:underline">
          <ArrowLeft size={13} /> Classrooms
        </Link>
        <span className="text-[#c8c6c4]">/</span>
        <span className="text-[12px] text-[#605e5c]">{classroom.name}</span>
      </div>

      <PageHeader title={`${classroom.name} — Live Analytics`} subtitle={`Grade ${classroom.grade} · ${classroom.studentCount} students · Teacher: Ahmet Yılmaz`}>
        <StatusBadge label="Live Session" variant="live" dot />
        <button className="btn-secondary text-[12px] flex items-center gap-1.5">
          <Activity size={13} /> Export Session
        </button>
      </PageHeader>

      {/* KPI Row */}
      <div className="grid grid-cols-4 gap-3 mb-5">
        <KPICard label="Attention Score" value={metrics.attentionScore} unit="/100" change={4} changeDirection="up" color="blue" />
        <KPICard label="Participation Score" value={metrics.participationScore} unit="/100" change={-2} changeDirection="down" color="orange" />
        <KPICard label="Noise Level" value={metrics.noiseLevel} unit="dB eq" change={0} changeDirection="neutral" description="medium" color="orange" />
        <KPICard label="Interaction Rate" value={metrics.interactionRate} unit="%" change={8} changeDirection="up" color="green" />
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        {/* Live panel placeholder */}
        <div className="col-span-2">
          <div className="card overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#edebe9]">
              <div>
                <h3 className="text-[13px] font-semibold text-[#201f1e]">Live Classroom Feed</h3>
                <p className="text-[11px] text-[#a19f9d]">AI analytics overlay · Real-time processing</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1 text-[11px] text-[#107C10]">
                  <span className="w-2 h-2 rounded-full bg-[#107C10] animate-pulse" />
                  Recording
                </span>
                <StatusBadge label="HD" variant="info" />
              </div>
            </div>
            <div className="relative bg-[#1a1a2e] aspect-video flex items-center justify-center">
              {/* Placeholder live view */}
              <div className="text-center">
                <Video size={48} className="text-[#3a3a5c] mx-auto mb-3" />
                <p className="text-[13px] text-[#5c5c7a] font-medium">Live Camera Feed</p>
                <p className="text-[11px] text-[#3a3a5c] mt-1">AI overlay · 28 students detected</p>
              </div>

              {/* Zone overlay indicators */}
              <div className="absolute top-4 right-4 space-y-1.5">
                <div className="flex items-center gap-1.5 bg-black/60 rounded px-2 py-1">
                  <Wifi size={11} className="text-[#107C10]" />
                  <span className="text-[10px] text-white">CAM-0001 · 18ms</span>
                </div>
                <div className="flex items-center gap-1.5 bg-black/60 rounded px-2 py-1">
                  <Activity size={11} className="text-[#0078D4]" />
                  <span className="text-[10px] text-white">AI Processing · Normal</span>
                </div>
              </div>

              {/* Attention score overlay */}
              <div className="absolute bottom-4 left-4 bg-black/70 rounded px-3 py-2">
                <div className="text-[10px] text-[#a19f9d] mb-0.5">LIVE ATTENTION</div>
                <div className="text-[24px] font-bold text-white">{metrics.attentionScore}</div>
                <div className="text-[10px] text-[#107C10]">▲ Trending up</div>
              </div>
            </div>
          </div>
        </div>

        {/* AI Insights */}
        <SectionCard title="AI Insights" subtitle="Real-time classroom intelligence">
          <div className="space-y-2">
            {classroomInsights.map(ins => <InsightCard key={ins.id} insight={ins} compact />)}
          </div>
        </SectionCard>
      </div>

      {/* Second row */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        {/* Attention timeline */}
        <div className="col-span-2">
          <SectionCard title="Lesson Attention Timeline" subtitle="Attention score across the session with key moments">
            <AttentionTimelineChart data={lessonAttentionTimeline} height={200} />
            {/* Key moments */}
            <div className="flex items-center gap-4 mt-3 flex-wrap">
              {[
                { label: 'Focus Drop', color: '#D83B01', time: '15m' },
                { label: 'Group Activity', color: '#107C10', time: '22m' },
                { label: 'Noise Spike', color: '#D83B01', time: '28m' },
                { label: 'Refocus', color: '#0078D4', time: '35m' },
                { label: 'Q&A Peak', color: '#107C10', time: '40m' },
              ].map(e => (
                <div key={e.label} className="flex items-center gap-1.5 text-[11px] text-[#605e5c]">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: e.color }} />
                  {e.label} <span className="text-[#a19f9d]">@{e.time}</span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Focus distribution */}
        <SectionCard title="Student Focus Distribution" subtitle="Current session · 28 students">
          <DonutChart data={focusData} height={200} label="students" />
        </SectionCard>
      </div>

      {/* Third row */}
      <div className="grid grid-cols-2 gap-4">
        {/* Heatmap */}
        <SectionCard title="Classroom Attention Heatmap" subtitle="Student attention by seating position">
          <HeatmapBlock data={classroomHeatmapData} />
        </SectionCard>

        {/* Lesson history */}
        <SectionCard title="Recent Lesson History" subtitle="Last 10 sessions" noPadding>
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#edebe9]">
                {['Date', 'Subject', 'Attention', 'Engagement', 'Participation'].map(h => (
                  <th key={h} className="text-left px-4 py-2.5 text-[11px] font-medium text-[#605e5c]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#edebe9]">
              {mockLessonHistory.slice(0, 8).map(lesson => (
                <tr key={lesson.id} className="hover:bg-[#faf9f8] transition-colors">
                  <td className="px-4 py-2.5 text-[11px] text-[#605e5c]">{lesson.date}</td>
                  <td className="px-4 py-2.5 text-[12px] text-[#201f1e]">{lesson.subject}</td>
                  <td className="px-4 py-2.5 text-[12px] font-medium text-[#201f1e]">{lesson.attentionScoreAvg}</td>
                  <td className="px-4 py-2.5 text-[12px] font-medium text-[#201f1e]">{lesson.engagementScoreAvg}</td>
                  <td className="px-4 py-2.5 text-[12px] text-[#201f1e]">{lesson.participationRate}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </SectionCard>
      </div>
    </div>
  );
}
