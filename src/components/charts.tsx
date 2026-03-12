/**
 * Chart Components - ClassInsight AI
 * Power BI-style enterprise chart wrappers using Recharts
 * All charts are reusable, correctly typed, and use the platform color palette.
 */

import {
  LineChart, Line, BarChart, Bar, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, PieChart, Pie, Cell, LabelList,
  ReferenceLine
} from 'recharts';

// ─── Design Tokens ───────────────────────────────────────────
const CHART_COLORS = {
  blue: '#0078D4',
  green: '#107C10',
  orange: '#D83B01',
  teal: '#008272',
  purple: '#5C2D91',
  gray: '#a19f9d',
  lightBlue: '#71afe5',
  lightGreen: '#55b153',
};

const CHART_FONT = { fontFamily: '"Inter", "Segoe UI", sans-serif', fontSize: 11 };

// ─── Shared Tooltip ──────────────────────────────────────────
const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-[#e1dfdd] rounded shadow-lg px-3 py-2 text-[11px]">
      <p className="font-semibold text-[#201f1e] mb-1">{label}</p>
      {payload.map((entry, i) => (
        <div key={i} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: entry.color }} />
          <span className="text-[#605e5c]">{entry.name}:</span>
          <span className="font-medium text-[#201f1e]">{entry.value}</span>
        </div>
      ))}
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// Multi-Line Chart (Attention / Engagement / Participation)
// ─────────────────────────────────────────────────────────────

interface TrendLineChartProps {
  data: Array<{ date: string; attentionScore: number; engagementScore: number; participationScore?: number }>;
  height?: number;
  showParticipation?: boolean;
  showLegend?: boolean;
}

export function TrendLineChart({ data, height = 200, showParticipation = false, showLegend = true }: TrendLineChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 4, right: 16, bottom: 0, left: -10 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#edebe9" />
        <XAxis dataKey="date" tick={CHART_FONT} tickLine={false} axisLine={{ stroke: '#e1dfdd' }} />
        <YAxis domain={[40, 100]} tick={CHART_FONT} tickLine={false} axisLine={false} />
        <Tooltip content={<CustomTooltip />} />
        {showLegend && <Legend iconType="circle" iconSize={8} wrapperStyle={CHART_FONT} />}
        <Line type="monotone" dataKey="attentionScore" name="Attention" stroke={CHART_COLORS.blue} strokeWidth={2} dot={false} />
        <Line type="monotone" dataKey="engagementScore" name="Engagement" stroke={CHART_COLORS.green} strokeWidth={2} dot={false} />
        {showParticipation && (
          <Line type="monotone" dataKey="participationScore" name="Participation" stroke={CHART_COLORS.orange} strokeWidth={2} dot={false} strokeDasharray="4 2" />
        )}
      </LineChart>
    </ResponsiveContainer>
  );
}

// ─────────────────────────────────────────────────────────────
// Bar Chart - School Comparison
// ─────────────────────────────────────────────────────────────

interface ComparisonBarChartProps {
  data: Array<{ schoolName: string; attentionScore: number; engagementScore: number }>;
  height?: number;
}

export function ComparisonBarChart({ data, height = 220 }: ComparisonBarChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: -10 }} barCategoryGap="30%">
        <CartesianGrid strokeDasharray="3 3" stroke="#edebe9" vertical={false} />
        <XAxis dataKey="schoolName" tick={CHART_FONT} tickLine={false} axisLine={{ stroke: '#e1dfdd' }} />
        <YAxis domain={[0, 100]} tick={CHART_FONT} tickLine={false} axisLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <Legend iconType="circle" iconSize={8} wrapperStyle={CHART_FONT} />
        <Bar dataKey="attentionScore" name="Attention" fill={CHART_COLORS.blue} radius={[3, 3, 0, 0]} />
        <Bar dataKey="engagementScore" name="Engagement" fill={CHART_COLORS.teal} radius={[3, 3, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

// ─────────────────────────────────────────────────────────────
// Area Chart - Attention Timeline
// ─────────────────────────────────────────────────────────────

interface AttentionTimelineChartProps {
  data: Array<{ minute: number; attention: number; label?: string }>;
  height?: number;
}

export function AttentionTimelineChart({ data, height = 180 }: AttentionTimelineChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <AreaChart data={data} margin={{ top: 4, right: 16, bottom: 0, left: -10 }}>
        <defs>
          <linearGradient id="attentionGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={CHART_COLORS.blue} stopOpacity={0.15} />
            <stop offset="95%" stopColor={CHART_COLORS.blue} stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#edebe9" />
        <XAxis dataKey="minute" tick={CHART_FONT} tickLine={false} axisLine={{ stroke: '#e1dfdd' }}
          tickFormatter={(v) => `${v}m`} />
        <YAxis domain={[30, 100]} tick={CHART_FONT} tickLine={false} axisLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <ReferenceLine y={70} stroke="#edebe9" strokeDasharray="4 2" label={{ value: 'Target', fontSize: 10, fill: '#a19f9d' }} />
        <Area type="monotone" dataKey="attention" name="Attention" stroke={CHART_COLORS.blue} strokeWidth={2}
          fill="url(#attentionGrad)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

// ─────────────────────────────────────────────────────────────
// Donut Chart - Student Focus Distribution
// ─────────────────────────────────────────────────────────────

interface DonutChartProps {
  data: Array<{ name: string; value: number; color: string }>;
  height?: number;
  label?: string;
}

export function DonutChart({ data, height = 200, label }: DonutChartProps) {
  const total = data.reduce((s, d) => s + d.value, 0);
  return (
    <div className="relative">
      <ResponsiveContainer width="100%" height={height}>
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius="58%" outerRadius="80%"
            dataKey="value" paddingAngle={2}>
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip formatter={(value) => [`${value} students`, '']} />
        </PieChart>
      </ResponsiveContainer>
      {/* Center label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-[22px] font-semibold text-[#201f1e]">{total}</span>
        <span className="text-[10px] text-[#a19f9d]">{label ?? 'students'}</span>
      </div>
      {/* Legend */}
      <div className="flex justify-center gap-4 mt-1">
        {data.map((entry, i) => (
          <div key={i} className="flex items-center gap-1.5 text-[11px] text-[#605e5c]">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
            {entry.name}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Subject Engagement Bar Chart (horizontal)
// ─────────────────────────────────────────────────────────────

interface SubjectBarChartProps {
  data: Array<{ subject: string; score: number; classAverage: number }>;
  height?: number;
}

export function SubjectBarChart({ data, height = 200 }: SubjectBarChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} layout="vertical" margin={{ top: 0, right: 24, bottom: 0, left: 0 }} barCategoryGap="30%">
        <CartesianGrid strokeDasharray="3 3" stroke="#edebe9" horizontal={false} />
        <XAxis type="number" domain={[0, 100]} tick={CHART_FONT} tickLine={false} axisLine={false} />
        <YAxis type="category" dataKey="subject" tick={CHART_FONT} tickLine={false} axisLine={false} width={100} />
        <Tooltip content={<CustomTooltip />} />
        <Legend iconType="circle" iconSize={8} wrapperStyle={CHART_FONT} />
        <Bar dataKey="score" name="Student Score" fill={CHART_COLORS.blue} radius={[0, 3, 3, 0]}>
          <LabelList dataKey="score" position="right" style={{ ...CHART_FONT, fill: '#201f1e' }} />
        </Bar>
        <Bar dataKey="classAverage" name="Class Average" fill={CHART_COLORS.lightBlue} radius={[0, 3, 3, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

// ─────────────────────────────────────────────────────────────
// Teacher Impact Bar Chart
// ─────────────────────────────────────────────────────────────

interface TeacherImpactChartProps {
  data: Array<{ lesson: string; interactionRate: number; engagementScore: number }>;
  height?: number;
}

export function TeacherImpactChart({ data, height = 200 }: TeacherImpactChartProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data} margin={{ top: 4, right: 8, bottom: 0, left: -10 }} barCategoryGap="30%">
        <CartesianGrid strokeDasharray="3 3" stroke="#edebe9" vertical={false} />
        <XAxis dataKey="lesson" tick={CHART_FONT} tickLine={false} axisLine={{ stroke: '#e1dfdd' }} />
        <YAxis domain={[0, 100]} tick={CHART_FONT} tickLine={false} axisLine={false} />
        <Tooltip content={<CustomTooltip />} />
        <Legend iconType="circle" iconSize={8} wrapperStyle={CHART_FONT} />
        <Bar dataKey="interactionRate" name="Interaction Rate" fill={CHART_COLORS.blue} radius={[3, 3, 0, 0]} />
        <Bar dataKey="engagementScore" name="Engagement" fill={CHART_COLORS.green} radius={[3, 3, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

// ─────────────────────────────────────────────────────────────
// Heatmap Block (CSS-based, not SVG)
// ─────────────────────────────────────────────────────────────

interface HeatmapBlockProps {
  data: Array<{ row: string; col: string; value: number }>;
  title?: string;
}

function getHeatColor(value: number): string {
  if (value >= 80) return '#0078D4';       // High - Azure blue
  if (value >= 70) return '#71afe5';       // Good - light blue
  if (value >= 58) return '#FFF4CE';       // Medium - yellow
  return '#fde7e9';                         // Low - red tint
}

function getHeatTextColor(value: number): string {
  return value >= 70 ? 'white' : '#201f1e';
}

export function HeatmapBlock({ data }: HeatmapBlockProps) {
  const rows = [...new Set(data.map(d => d.row))];
  const cols = [...new Set(data.map(d => d.col))];

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-[11px]">
        <thead>
          <tr>
            <th className="text-left px-2 py-1 text-[#a19f9d] font-medium w-28"></th>
            {cols.map(col => (
              <th key={col} className="text-center px-1 py-1 text-[#605e5c] font-medium whitespace-nowrap">{col}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(row => (
            <tr key={row}>
              <td className="px-2 py-1 text-[#605e5c] font-medium text-right whitespace-nowrap">{row}</td>
              {cols.map(col => {
                const cell = data.find(d => d.row === row && d.col === col);
                const value = cell?.value ?? 0;
                return (
                  <td key={col} className="px-1 py-0.5">
                    <div
                      className="rounded text-center px-1 py-1.5 font-semibold transition-colors"
                      style={{ backgroundColor: getHeatColor(value), color: getHeatTextColor(value), minWidth: 36 }}
                    >
                      {value}
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {/* Legend */}
      <div className="flex items-center gap-3 mt-3 px-2">
        <span className="text-[10px] text-[#a19f9d]">Score:</span>
        {[{ label: '80+', color: '#0078D4', text: 'white' }, { label: '70–79', color: '#71afe5', text: 'white' }, { label: '58–69', color: '#FFF4CE', text: '#201f1e' }, { label: '<58', color: '#fde7e9', text: '#201f1e' }].map(item => (
          <div key={item.label} className="flex items-center gap-1">
            <span className="w-5 h-3 rounded" style={{ backgroundColor: item.color }} />
            <span className="text-[10px] text-[#605e5c]">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Teacher Coverage Zone Map (CSS grid visualization)
// ─────────────────────────────────────────────────────────────

interface CoverageZone {
  zone: string;
  coverage: number;
}

export function TeacherCoverageMap({ zones }: { zones: CoverageZone[] }) {
  const grid = [
    [zones[0], zones[1], zones[2]],
    [zones[3], zones[4], zones[5]],
    [zones[6], zones[7], zones[8]],
  ];

  return (
    <div className="space-y-1">
      {/* Classroom label */}
      <div className="text-[11px] text-[#a19f9d] text-center mb-2">Classroom Overview (Whiteboard at top)</div>
      <div className="border-2 border-[#e1dfdd] rounded p-1 space-y-1">
        <div className="text-center text-[10px] text-[#a19f9d] bg-[#f3f2f1] rounded py-0.5">▬▬ WHITEBOARD ▬▬</div>
        {grid.map((row, ri) => (
          <div key={ri} className="grid grid-cols-3 gap-1">
            {row.map((zone) => {
              const pct = zone?.coverage ?? 0;
              const bg = pct >= 75 ? '#0078D4' : pct >= 50 ? '#71afe5' : pct >= 30 ? '#FFF4CE' : '#fde7e9';
              const fg = pct >= 60 ? 'white' : '#201f1e';
              return (
                <div key={zone?.zone}
                  className="rounded p-2 text-center transition-colors"
                  style={{ backgroundColor: bg, color: fg }}
                >
                  <div className="text-[11px] font-semibold">{pct}%</div>
                  <div className="text-[9px] opacity-80 leading-tight mt-0.5">{zone?.zone?.replace(' ', '\n')}</div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
