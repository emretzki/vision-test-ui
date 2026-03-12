/**
 * Students List Page
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { mockStudents } from '@/data/mock/students';
import { PageHeader, StatusBadge, ScoreBar, TrendChip } from '@/components/ui';

export function StudentsPage() {
  const [search, setSearch] = useState('');
  const filtered = mockStudents.filter(s => s.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="pb-4">
      <PageHeader title="Students" subtitle={`${mockStudents.length} students in Class 9A`} />

      <div className="card p-3 mb-4">
        <div className="relative max-w-xs">
          <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#a19f9d]" />
          <input type="text" placeholder="Search students..." value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-[12px] bg-[#faf9f8] border border-[#e1dfdd] rounded focus:outline-none focus:ring-1 focus:ring-[#0078D4]"
          />
        </div>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-[#faf9f8] border-b border-[#edebe9]">
              {['Student', 'Attendance', 'Attention', 'Participation', 'Engagement', 'Last Session', 'Trend', ''].map(h => (
                <th key={h} className="text-left px-4 py-3 text-[11px] font-semibold text-[#605e5c] uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#edebe9]">
            {filtered.map(s => (
              <tr key={s.id} className="hover:bg-[#faf9f8] transition-colors group">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-[#f3f2f1] flex items-center justify-center shrink-0">
                      <span className="text-[10px] font-semibold text-[#605e5c]">{s.avatarInitials}</span>
                    </div>
                    <div className="text-[12px] font-semibold text-[#201f1e]">{s.name}</div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="text-[12px] font-medium text-[#201f1e]">{s.attendance}%</div>
                </td>
                <td className="px-4 py-3 w-24">
                  <div className="text-[12px] font-medium text-[#201f1e] mb-1">{s.attentionScore}</div>
                  <ScoreBar value={s.attentionScore} showLabel={false} />
                </td>
                <td className="px-4 py-3 w-24">
                  <div className="text-[12px] font-medium text-[#201f1e] mb-1">{s.participationScore}</div>
                  <ScoreBar value={s.participationScore} color="#107C10" showLabel={false} />
                </td>
                <td className="px-4 py-3 w-24">
                  <div className="text-[12px] font-medium text-[#201f1e] mb-1">{s.engagementIndex}</div>
                  <ScoreBar value={s.engagementIndex} color="#008272" showLabel={false} />
                </td>
                <td className="px-4 py-3">
                  <StatusBadge
                    label={s.lastLessonStatus.charAt(0).toUpperCase() + s.lastLessonStatus.slice(1)}
                    variant={s.lastLessonStatus === 'focused' ? 'success' : s.lastLessonStatus === 'distracted' ? 'warning' : s.lastLessonStatus === 'absent' ? 'error' : 'neutral'}
                    dot
                  />
                </td>
                <td className="px-4 py-3">
                  <TrendChip value={2} direction={s.trend === 'stable' ? 'neutral' : s.trend} />
                </td>
                <td className="px-4 py-3">
                  <Link to={`/students/${s.id}`}
                    className="opacity-0 group-hover:opacity-100 text-[11px] text-[#0078D4] hover:underline flex items-center gap-0.5 transition-opacity">
                    View <ArrowRight size={11} />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
