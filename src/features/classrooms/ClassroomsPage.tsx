/**
 * Classrooms List Page
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { mockClassrooms } from '@/data/mock/classrooms';
import { PageHeader, StatusBadge, ScoreBar } from '@/components/ui';

export function ClassroomsPage() {
  const [search, setSearch] = useState('');
  const filtered = mockClassrooms.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="pb-4">
      <PageHeader title="Classrooms" subtitle={`${mockClassrooms.length} classrooms across the school`} />

      <div className="card p-3 mb-4">
        <div className="relative max-w-xs">
          <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#a19f9d]" />
          <input
            type="text" placeholder="Search classrooms..."
            value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-[12px] bg-[#faf9f8] border border-[#e1dfdd] rounded focus:outline-none focus:ring-1 focus:ring-[#0078D4]"
          />
        </div>
      </div>

      <div className="card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-[#faf9f8] border-b border-[#edebe9]">
              {['Classroom', 'Grade', 'Students', 'Attention', 'Engagement', 'Participation', 'Noise', 'Status', ''].map(h => (
                <th key={h} className="text-left px-4 py-3 text-[11px] font-semibold text-[#605e5c] uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#edebe9]">
            {filtered.map(cls => (
              <tr key={cls.id} className="hover:bg-[#faf9f8] transition-colors group">
                <td className="px-4 py-3">
                  <div className="text-[12px] font-semibold text-[#201f1e]">{cls.name}</div>
                </td>
                <td className="px-4 py-3 text-[12px] text-[#605e5c]">Grade {cls.grade}</td>
                <td className="px-4 py-3 text-[12px] text-[#201f1e]">{cls.studentCount}</td>
                <td className="px-4 py-3 w-28">
                  <div className="text-[12px] font-medium text-[#201f1e] mb-1">{cls.attentionScore}</div>
                  <ScoreBar value={cls.attentionScore} showLabel={false} />
                </td>
                <td className="px-4 py-3 w-28">
                  <div className="text-[12px] font-medium text-[#201f1e] mb-1">{cls.engagementScore}</div>
                  <ScoreBar value={cls.engagementScore} color="#107C10" showLabel={false} />
                </td>
                <td className="px-4 py-3 w-28">
                  <div className="text-[12px] font-medium text-[#201f1e] mb-1">{cls.participationScore}</div>
                  <ScoreBar value={cls.participationScore} color="#D83B01" showLabel={false} />
                </td>
                <td className="px-4 py-3">
                  <StatusBadge
                    label={cls.noiseLevel.charAt(0).toUpperCase() + cls.noiseLevel.slice(1)}
                    variant={cls.noiseLevel === 'low' ? 'success' : cls.noiseLevel === 'medium' ? 'warning' : 'error'}
                  />
                </td>
                <td className="px-4 py-3">
                  <StatusBadge
                    label={cls.status === 'session_live' ? 'Live' : cls.status === 'active' ? 'Active' : 'Inactive'}
                    variant={cls.status === 'session_live' ? 'live' : cls.status === 'active' ? 'success' : 'neutral'}
                    dot
                  />
                </td>
                <td className="px-4 py-3">
                  <Link to={`/classrooms/${cls.id}`}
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
