/**
 * Reusable UI Components - ClassInsight AI Component Library
 * All components follow Microsoft Fluent design language
 */

import type { ReactNode } from 'react';
import { TrendingUp, TrendingDown, Minus, AlertCircle, CheckCircle, Info, AlertTriangle, ChevronRight } from 'lucide-react';
import clsx from 'clsx';
import type { AIInsight, InsightSeverity } from '@/types';

// ─────────────────────────────────────────────────────────────
// KPI Card
// ─────────────────────────────────────────────────────────────

interface KPICardProps {
  label: string;
  value: string | number;
  unit?: string;
  change?: number;
  changeDirection?: 'up' | 'down' | 'neutral';
  icon?: ReactNode;
  color?: 'blue' | 'green' | 'orange' | 'red' | 'purple' | 'teal';
  description?: string;
}

const colorMap = {
  blue: { bg: 'bg-[#EFF6FC]', text: 'text-[#0078D4]', icon: 'text-[#0078D4]' },
  green: { bg: 'bg-[#DFF6DD]', text: 'text-[#107C10]', icon: 'text-[#107C10]' },
  orange: { bg: 'bg-[#FFF4CE]', text: 'text-[#D83B01]', icon: 'text-[#D83B01]' },
  red: { bg: 'bg-[#FDE7E9]', text: 'text-[#a4262c]', icon: 'text-[#a4262c]' },
  purple: { bg: 'bg-purple-50', text: 'text-purple-700', icon: 'text-purple-600' },
  teal: { bg: 'bg-teal-50', text: 'text-teal-700', icon: 'text-teal-600' },
};

export function KPICard({ label, value, unit, change, changeDirection = 'neutral', icon, color = 'blue', description }: KPICardProps) {
  const colors = colorMap[color];
  return (
    <div className="card card-hover p-4 flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <span className="text-[12px] text-[#605e5c] font-medium uppercase tracking-wider">{label}</span>
        {icon && (
          <div className={clsx('w-8 h-8 rounded flex items-center justify-center', colors.bg)}>
            <span className={colors.icon}>{icon}</span>
          </div>
        )}
      </div>
      <div className="flex items-end gap-2">
        <span className="text-[28px] font-700 font-semibold text-[#201f1e] leading-none">
          {value}
        </span>
        {unit && <span className="text-[14px] text-[#605e5c] mb-0.5">{unit}</span>}
      </div>
      <div className="flex items-center gap-1.5">
        {changeDirection !== 'neutral' && change !== undefined && (
          <TrendChip value={change} direction={changeDirection} />
        )}
        {description && <span className="text-[11px] text-[#a19f9d]">{description}</span>}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Trend Chip (inline metric change indicator)
// ─────────────────────────────────────────────────────────────

interface TrendChipProps {
  value: number;
  direction: 'up' | 'down' | 'neutral';
  positiveIsGood?: boolean;
  size?: 'sm' | 'md';
}

export function TrendChip({ value, direction, positiveIsGood = true, size = 'sm' }: TrendChipProps) {
  const isGood = positiveIsGood ? direction === 'up' : direction === 'down';
  const Icon = direction === 'up' ? TrendingUp : direction === 'down' ? TrendingDown : Minus;

  return (
    <span className={clsx(
      'inline-flex items-center gap-1 rounded px-1.5 py-0.5 font-medium',
      size === 'sm' ? 'text-[10px]' : 'text-[11px]',
      isGood ? 'bg-[#DFF6DD] text-[#107C10]' : direction === 'neutral' ? 'bg-[#f3f2f1] text-[#605e5c]' : 'bg-[#FDE7E9] text-[#a4262c]'
    )}>
      <Icon size={size === 'sm' ? 10 : 12} />
      {Math.abs(value)}%
    </span>
  );
}

// ─────────────────────────────────────────────────────────────
// Status Badge
// ─────────────────────────────────────────────────────────────

type BadgeVariant = 'success' | 'warning' | 'error' | 'info' | 'neutral' | 'live';

interface StatusBadgeProps {
  label: string;
  variant: BadgeVariant;
  dot?: boolean;
}

const badgeStyles: Record<BadgeVariant, string> = {
  success: 'bg-[#DFF6DD] text-[#107C10]',
  warning: 'bg-[#FFF4CE] text-[#D83B01]',
  error: 'bg-[#FDE7E9] text-[#a4262c]',
  info: 'bg-[#EFF6FC] text-[#0078D4]',
  neutral: 'bg-[#f3f2f1] text-[#605e5c]',
  live: 'bg-[#DFF6DD] text-[#107C10]',
};

const dotStyles: Record<BadgeVariant, string> = {
  success: 'bg-[#107C10]',
  warning: 'bg-[#D83B01]',
  error: 'bg-[#a4262c]',
  info: 'bg-[#0078D4]',
  neutral: 'bg-[#a19f9d]',
  live: 'bg-[#107C10] animate-pulse',
};

export function StatusBadge({ label, variant, dot = false }: StatusBadgeProps) {
  return (
    <span className={clsx('inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[11px] font-medium', badgeStyles[variant])}>
      {dot && <span className={clsx('w-1.5 h-1.5 rounded-full shrink-0', dotStyles[variant])} />}
      {label}
    </span>
  );
}

// ─────────────────────────────────────────────────────────────
// Section Card (container with header)
// ─────────────────────────────────────────────────────────────

interface SectionCardProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
  noPadding?: boolean;
}

export function SectionCard({ title, subtitle, children, action, className, noPadding }: SectionCardProps) {
  return (
    <div className={clsx('card', className)}>
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#edebe9]">
        <div>
          <h3 className="text-[13px] font-semibold text-[#201f1e]">{title}</h3>
          {subtitle && <p className="text-[11px] text-[#a19f9d] mt-0.5">{subtitle}</p>}
        </div>
        {action && <div>{action}</div>}
      </div>
      <div className={noPadding ? '' : 'p-4'}>
        {children}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// AI Insight Card
// ─────────────────────────────────────────────────────────────

const insightStyles: Record<InsightSeverity, { border: string; bg: string; icon: typeof AlertCircle; iconColor: string }> = {
  critical: { border: 'border-[#a4262c]', bg: 'bg-[#FDE7E9]', icon: AlertCircle, iconColor: 'text-[#a4262c]' },
  warning: { border: 'border-[#D83B01]', bg: 'bg-[#FFF4CE]', icon: AlertTriangle, iconColor: 'text-[#D83B01]' },
  info: { border: 'border-[#0078D4]', bg: 'bg-[#EFF6FC]', icon: Info, iconColor: 'text-[#0078D4]' },
  positive: { border: 'border-[#107C10]', bg: 'bg-[#DFF6DD]', icon: CheckCircle, iconColor: 'text-[#107C10]' },
};

interface InsightCardProps {
  insight: AIInsight;
  compact?: boolean;
}

export function InsightCard({ insight, compact }: InsightCardProps) {
  const styles = insightStyles[insight.severity];
  const Icon = styles.icon;

  return (
    <div className={clsx(
      'rounded p-3 border-l-4 flex gap-3',
      styles.border,
      styles.bg,
      !compact && 'mb-2'
    )}>
      <Icon size={15} className={clsx('shrink-0 mt-0.5', styles.iconColor)} />
      <div className="min-w-0 flex-1">
        <div className="text-[12px] font-semibold text-[#201f1e] leading-tight">{insight.title}</div>
        <div className="text-[11px] text-[#605e5c] mt-0.5 leading-relaxed">{insight.description}</div>
        {insight.actionLabel && (
          <button className="mt-1.5 text-[11px] text-[#0078D4] font-medium hover:underline flex items-center gap-0.5">
            {insight.actionLabel} <ChevronRight size={11} />
          </button>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Page Header
// ─────────────────────────────────────────────────────────────

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  backHref?: string;
}

export function PageHeader({ title, subtitle, children }: PageHeaderProps) {
  return (
    <div className="flex items-start justify-between mb-5">
      <div>
        <h1 className="text-[20px] font-semibold text-[#201f1e] leading-tight">{title}</h1>
        {subtitle && <p className="text-[12px] text-[#605e5c] mt-1">{subtitle}</p>}
      </div>
      {children && <div className="flex items-center gap-2">{children}</div>}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Score Bar (progress-style metric visualization)
// ─────────────────────────────────────────────────────────────

interface ScoreBarProps {
  value: number;
  max?: number;
  color?: string;
  showLabel?: boolean;
}

export function ScoreBar({ value, max = 100, color = '#0078D4', showLabel = true }: ScoreBarProps) {
  const pct = Math.round((value / max) * 100);
  const barColor = value >= 75 ? '#107C10' : value >= 55 ? '#0078D4' : '#D83B01';

  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-[#e1dfdd] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-300"
          style={{ width: `${pct}%`, backgroundColor: color ?? barColor }}
        />
      </div>
      {showLabel && <span className="text-[11px] text-[#605e5c] font-medium w-7 text-right">{value}</span>}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Empty State
// ─────────────────────────────────────────────────────────────

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      {icon && <div className="text-[#c8c6c4] mb-3">{icon}</div>}
      <div className="text-[14px] font-semibold text-[#605e5c]">{title}</div>
      {description && <div className="text-[12px] text-[#a19f9d] mt-1 max-w-xs">{description}</div>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Simple Tabs
// ─────────────────────────────────────────────────────────────

interface TabItem {
  id: string;
  label: string;
  count?: number;
}

interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (id: string) => void;
}

export function Tabs({ tabs, activeTab, onChange }: TabsProps) {
  return (
    <div className="flex border-b border-[#e1dfdd] mb-5 gap-0">
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={clsx(
            'flex items-center gap-1.5 px-4 py-2.5 text-[13px] font-medium border-b-2 -mb-px transition-colors',
            activeTab === tab.id
              ? 'border-[#0078D4] text-[#0078D4]'
              : 'border-transparent text-[#605e5c] hover:text-[#201f1e] hover:border-[#c8c6c4]'
          )}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span className={clsx(
              'px-1.5 py-0.5 rounded text-[10px] font-semibold',
              activeTab === tab.id ? 'bg-[#EFF6FC] text-[#0078D4]' : 'bg-[#f3f2f1] text-[#a19f9d]'
            )}>
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Filter Bar
// ─────────────────────────────────────────────────────────────

interface FilterOption {
  value: string;
  label: string;
}

interface FilterBarProps {
  filters: FilterOption[];
  activeFilter: string;
  onChange: (value: string) => void;
  label?: string;
}

export function FilterBar({ filters, activeFilter, onChange, label }: FilterBarProps) {
  return (
    <div className="flex items-center gap-2">
      {label && <span className="text-[12px] text-[#605e5c]">{label}</span>}
      <div className="flex items-center bg-[#f3f2f1] rounded p-0.5 gap-0.5">
        {filters.map(filter => (
          <button
            key={filter.value}
            onClick={() => onChange(filter.value)}
            className={clsx(
              'px-3 py-1 text-[12px] font-medium rounded transition-all',
              activeFilter === filter.value
                ? 'bg-white text-[#0078D4] shadow-sm'
                : 'text-[#605e5c] hover:text-[#201f1e]'
            )}
          >
            {filter.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Loading Skeleton
// ─────────────────────────────────────────────────────────────

export function Skeleton({ className }: { className?: string }) {
  return (
    <div className={clsx('animate-pulse bg-[#edebe9] rounded', className)} />
  );
}
