/**
 * Schools List Page
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, SortAsc, Filter, ArrowRight, School as SchoolIcon } from 'lucide-react';
import { mockSchools } from '@/data/mock/schools';
import { PageHeader, StatusBadge, TrendChip, ScoreBar } from '@/components/ui';

export function SchoolsPage() {
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState<'engagement' | 'attention' | 'students'>('engagement');
  const [filterRegion, setFilterRegion] = useState('all');

  const regions = ['all', ...Array.from(new Set(mockSchools.map(s => s.region)))];

  const filteredSchools = mockSchools
    .filter(s => {
      const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.city.toLowerCase().includes(search.toLowerCase());
      const matchRegion = filterRegion === 'all' || s.region === filterRegion;
      return matchSearch && matchRegion;
    })
    .sort((a, b) => {
      if (sortBy === 'engagement') return b.engagementScore - a.engagementScore;
      if (sortBy === 'attention') return b.attentionScore - a.attentionScore;
      return b.studentCount - a.studentCount;
    });

  return (
    <div className="pb-4">
      <PageHeader title="Schools" subtitle={`${mockSchools.length} schools in Apex Education Group`}>
        <button className="btn-primary text-[12px] flex items-center gap-1.5">
          <SchoolIcon size={13} />
          Add School
        </button>
      </PageHeader>

      {/* Filters */}
      <div className="card p-3 mb-4 flex items-center gap-4">
        <div className="relative flex-1 max-w-xs">
          <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#a19f9d]" />
          <input
            type="text"
            placeholder="Search schools or cities..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-[12px] bg-[#faf9f8] border border-[#e1dfdd] rounded focus:outline-none focus:ring-1 focus:ring-[#0078D4]"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter size={13} className="text-[#a19f9d]" />
          <span className="text-[12px] text-[#605e5c]">Region:</span>
          <select
            value={filterRegion}
            onChange={e => setFilterRegion(e.target.value)}
            className="text-[12px] border border-[#e1dfdd] rounded px-2 py-1.5 bg-white text-[#201f1e] focus:outline-none focus:ring-1 focus:ring-[#0078D4]"
          >
            {regions.map(r => <option key={r} value={r}>{r === 'all' ? 'All Regions' : r}</option>)}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <SortAsc size={13} className="text-[#a19f9d]" />
          <span className="text-[12px] text-[#605e5c]">Sort by:</span>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value as typeof sortBy)}
            className="text-[12px] border border-[#e1dfdd] rounded px-2 py-1.5 bg-white text-[#201f1e] focus:outline-none focus:ring-1 focus:ring-[#0078D4]"
          >
            <option value="engagement">Engagement Score</option>
            <option value="attention">Attention Score</option>
            <option value="students">Student Count</option>
          </select>
        </div>

        <span className="text-[11px] text-[#a19f9d] ml-auto">{filteredSchools.length} schools</span>
      </div>

      {/* Schools table */}
      <div className="card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="bg-[#faf9f8] border-b border-[#edebe9]">
              {['School', 'Region', 'Students', 'Teachers', 'Classrooms', 'Attention', 'Engagement', 'Teacher Index', 'Trend', 'Status', ''].map(h => (
                <th key={h} className="text-left px-4 py-3 text-[11px] font-semibold text-[#605e5c] uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#edebe9]">
            {filteredSchools.map((school) => (
              <tr key={school.id} className="hover:bg-[#faf9f8] transition-colors group">
                <td className="px-4 py-3">
                  <div className="text-[12px] font-semibold text-[#201f1e]">{school.name}</div>
                  <div className="text-[11px] text-[#a19f9d]">{school.shortCode} · {school.principalName}</div>
                </td>
                <td className="px-4 py-3 text-[12px] text-[#605e5c]">{school.region}</td>
                <td className="px-4 py-3 text-[12px] text-[#201f1e] font-medium">{school.studentCount.toLocaleString()}</td>
                <td className="px-4 py-3 text-[12px] text-[#201f1e]">{school.teacherCount}</td>
                <td className="px-4 py-3 text-[12px] text-[#201f1e]">{school.classroomCount}</td>
                <td className="px-4 py-3 w-24">
                  <div className="text-[12px] font-semibold text-[#201f1e] mb-1">{school.attentionScore}</div>
                  <ScoreBar value={school.attentionScore} showLabel={false} />
                </td>
                <td className="px-4 py-3 w-24">
                  <div className="text-[12px] font-semibold text-[#201f1e] mb-1">{school.engagementScore}</div>
                  <ScoreBar value={school.engagementScore} color="#107C10" showLabel={false} />
                </td>
                <td className="px-4 py-3 text-[12px] text-[#201f1e]">{school.teacherPerformanceIndex}</td>
                <td className="px-4 py-3">
                  <TrendChip value={Math.round(Math.random() * 6 + 1)} direction={school.trend === 'stable' ? 'neutral' : school.trend} />
                </td>
                <td className="px-4 py-3">
                  <StatusBadge label={school.status === 'active' ? 'Active' : 'Inactive'} variant={school.status === 'active' ? 'success' : 'neutral'} dot />
                </td>
                <td className="px-4 py-3">
                  <Link to={`/schools/${school.id}`}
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
