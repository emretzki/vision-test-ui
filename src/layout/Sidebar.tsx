/**
 * Sidebar Navigation
 * Microsoft Azure Portal style - persistent left nav with icons + labels
 */

import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  School,
  BookOpen,
  Users,
  GraduationCap,
  BarChart3,
  Monitor,
  Settings,
} from 'lucide-react';
import clsx from 'clsx';

interface NavItem {
  label: string;
  path: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const navItems: NavItem[] = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { label: 'Schools', path: '/schools', icon: School },
  { label: 'Classrooms', path: '/classrooms', icon: BookOpen },
  { label: 'Teachers', path: '/teachers', icon: Users },
  { label: 'Students', path: '/students', icon: GraduationCap },
  { label: 'Analytics', path: '/analytics', icon: BarChart3 },
  { label: 'Devices', path: '/devices', icon: Monitor },
  { label: 'System', path: '/system', icon: Settings },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <nav
      className="flex flex-col bg-white border-r border-[#e1dfdd] h-full"
      style={{ width: '220px', minWidth: '220px' }}
      aria-label="Main navigation"
    >
      {/* Brand / Logo area */}
      <div className="flex items-center gap-2.5 px-4 h-12 border-b border-[#e1dfdd] shrink-0">
        <div className="w-7 h-7 rounded bg-[#0078D4] flex items-center justify-center shrink-0">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect x="2" y="2" width="5" height="5" rx="1" fill="white" />
            <rect x="9" y="2" width="5" height="5" rx="1" fill="rgba(255,255,255,0.65)" />
            <rect x="2" y="9" width="5" height="5" rx="1" fill="rgba(255,255,255,0.65)" />
            <rect x="9" y="9" width="5" height="5" rx="1" fill="rgba(255,255,255,0.4)" />
          </svg>
        </div>
        <div>
          <div className="font-semibold text-[13px] text-[#201f1e] leading-tight">ClassInsight</div>
          <div className="text-[10px] text-[#0078D4] font-medium leading-tight tracking-wide">AI Platform</div>
        </div>
      </div>

      {/* Nav items */}
      <div className="flex-1 overflow-y-auto py-2">
        <ul className="space-y-0.5 px-2" role="list">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.path === '/dashboard'
                ? location.pathname === '/dashboard' || location.pathname === '/'
                : location.pathname.startsWith(item.path);

            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={clsx(
                    'flex items-center gap-3 px-3 py-2 rounded text-[13px] font-medium transition-all duration-100 select-none',
                    isActive
                      ? 'bg-[#EFF6FC] text-[#0078D4] border-l-2 border-[#0078D4] pl-[10px]'
                      : 'text-[#323130] hover:bg-[#f3f2f1] hover:text-[#201f1e] border-l-2 border-transparent'
                  )}
                >
                  <Icon size={16} className="shrink-0" />
                  <span>{item.label}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Bottom: version / org info */}
      <div className="px-4 py-3 border-t border-[#e1dfdd] shrink-0">
        <div className="text-[11px] text-[#a19f9d]">Apex Education Group</div>
        <div className="text-[10px] text-[#c8c6c4]">56 Schools · v1.0.0-beta</div>
      </div>
    </nav>
  );
}
