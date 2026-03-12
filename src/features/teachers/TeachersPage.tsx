/**
 * Teachers List Page
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { mockTeachers } from '@/data/mock/teachers';
import { PageHeader, StatusBadge, ScoreBar, TrendChip } from '@/components/ui';

export function TeachersPage() {
  const [search, setSearch] = useState('');
  const filtered = mockTeachers.filter(t =>
    t.name.toLowerCase().includes(search.toLowerCase()) ||
    t.subjects.some(s => s.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="pb-4">
      <PageHeader title="Teachers" subtitle={`${mockTeachers.length} teaching staff`} />

      <div className="card p-3 mb-4">
        <div className="relative max-w-xs">
          <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#a19f9d]" />
          <input type="text" placeholder="Search by name or subject..." value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-[12px] bg-[#faf9f8] border border-[#e1dfdd] rounded focus:outline-none focus:ring-1 focus:ring-[#0078D4]"
          />
        </div>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-[#faf9f8] border-b border-[#edebe9]">
              {['Teacher', 'Subjects', 'Interaction Rate', 'Coverage', 'Questions/Lesson', 'Response Rate', 'Performance', 'Trend', ''].map(h => (
                <th key={h} className="text-left px-4 py-3 text-[11px] font-semibold text-[#605e5c] uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#edebe9]">
            {filtered.map(t => (
              <tr key={t.id} className="hover:bg-[#faf9f8] transition-colors group">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-[#EFF6FC] flex items-center justify-center shrink-0">
                      <span className="text-[10px] font-semibold text-[#0078D4]">{t.avatarInitials}</span>
                    </div>
                    <div>
                      <div className="text-[12px] font-semibold text-[#201f1e]">{t.name}</div>
                      <div className="text-[10px] text-[#a19f9d]">{t.yearsExperience}y exp</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {t.subjects.slice(0, 2).map(s => (
                      <span key={s} className="px-1.5 py-0.5 text-[10px] bg-[#f3f2f1] text-[#605e5c] rounded">{s}</span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3 text-[12px] text-[#201f1e]">{t.interactionRate}%</td>
                <td className="px-4 py-3 text-[12px] text-[#201f1e]">{t.teacherCoverage}%</td>
                <td className="px-4 py-3 text-[12px] text-[#201f1e]">{t.questionsAskedPerLesson}</td>
                <td className="px-4 py-3 text-[12px] text-[#201f1e]">{t.studentResponseRate}%</td>
                <td className="px-4 py-3 w-28">
                  <div className="text-[12px] font-semibold text-[#201f1e] mb-1">{t.performanceIndex}</div>
                  <ScoreBar value={t.performanceIndex} showLabel={false} />
                </td>
                <td className="px-4 py-3">
                  <TrendChip value={3} direction={t.trend === 'stable' ? 'neutral' : t.trend} />
                </td>
                <td className="px-4 py-3">
                  <Link to={`/teachers/${t.id}`}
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
