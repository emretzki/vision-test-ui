/**
 * TopBar - Global command bar
 * Azure Portal / Microsoft 365 Admin Center style
 * Contains: breadcrumbs, global search, notifications, org context, profile
 */

import { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Search, Bell, ChevronRight, ChevronDown, User, Building2 } from 'lucide-react';
import clsx from 'clsx';

// Build breadcrumbs from current route
function useBreadcrumbs(): { label: string; href?: string }[] {
  const location = useLocation();
  const parts = location.pathname.split('/').filter(Boolean);
  const crumbs: { label: string; href?: string }[] = [{ label: 'Home', href: '/' }];

  const labelMap: Record<string, string> = {
    dashboard: 'Dashboard',
    schools: 'Schools',
    classrooms: 'Classrooms',
    teachers: 'Teachers',
    students: 'Students',
    analytics: 'Analytics',
    devices: 'Devices',
    system: 'System',
  };

  let currentPath = '';
  parts.forEach((part, i) => {
    currentPath += `/${part}`;
    const isId = part.startsWith('school-') || part.startsWith('classroom-') || part.startsWith('teacher-') || part.startsWith('student-');
    const label = isId ? `Detail` : (labelMap[part] ?? part);
    crumbs.push({ label, href: i < parts.length - 1 ? currentPath : undefined });
  });

  return crumbs;
}

export function TopBar() {
  const breadcrumbs = useBreadcrumbs();
  const [searchValue, setSearchValue] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header
      className="flex items-center justify-between bg-white border-b border-[#e1dfdd] shrink-0 px-4"
      style={{ height: '48px', minHeight: '48px' }}
    >
      {/* Left: Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-[12px] text-[#605e5c] select-none">
        {breadcrumbs.map((crumb, i) => (
          <span key={i} className="flex items-center gap-1">
            {i > 0 && <ChevronRight size={12} className="text-[#c8c6c4]" />}
            {crumb.href ? (
              <Link to={crumb.href} className="hover:text-[#0078D4] transition-colors duration-100">
                {crumb.label}
              </Link>
            ) : (
              <span className="text-[#201f1e] font-medium">{crumb.label}</span>
            )}
          </span>
        ))}
      </nav>

      {/* Center: Global Search */}
      <div className="flex-1 max-w-sm mx-8">
        <div className="relative">
          <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#a19f9d]" />
          <input
            type="text"
            placeholder="Search schools, classrooms, teachers..."
            value={searchValue}
            onChange={e => setSearchValue(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 text-[12px] bg-[#faf9f8] border border-[#e1dfdd] rounded text-[#201f1e] placeholder-[#a19f9d] focus:outline-none focus:ring-1 focus:ring-[#0078D4] focus:border-[#0078D4] transition-all"
          />
        </div>
      </div>

      {/* Right: actions cluster */}
      <div className="flex items-center gap-1">
        {/* Organization context */}
        <button
          className="flex items-center gap-1.5 px-3 py-1.5 text-[12px] text-[#605e5c] hover:bg-[#f3f2f1] rounded transition-colors"
          aria-label="Switch organization scope"
        >
          <Building2 size={13} className="text-[#0078D4]" />
          <span className="font-medium text-[#201f1e]">Apex Education Group</span>
          <ChevronDown size={11} className="text-[#a19f9d]" />
        </button>

        {/* Role badge */}
        <span className="px-2 py-0.5 text-[10px] font-medium bg-[#EFF6FC] text-[#0078D4] rounded-sm border border-[#bfdbfe]">
          Platform Owner
        </span>

        {/* Divider */}
        <div className="w-px h-5 bg-[#e1dfdd] mx-1" />

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}
            className={clsx(
              'relative p-2 rounded text-[#605e5c] hover:bg-[#f3f2f1] transition-colors',
              notifOpen && 'bg-[#f3f2f1]'
            )}
            aria-label="Notifications"
          >
            <Bell size={16} />
            <span className="absolute top-1 right-1 w-2 h-2 bg-[#a4262c] rounded-full border border-white" />
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-full mt-1 w-80 bg-white border border-[#e1dfdd] rounded-lg shadow-lg z-50">
              <div className="px-4 py-3 border-b border-[#e1dfdd]">
                <div className="font-semibold text-[13px] text-[#201f1e]">Notifications</div>
              </div>
              <div className="divide-y divide-[#edebe9]">
                {[
                  { text: 'CAM-0018 offline in School 01', time: '2m ago', dot: 'bg-[#a4262c]' },
                  { text: 'Engagement alert: Class 7A dropped', time: '18m ago', dot: 'bg-[#D83B01]' },
                  { text: 'Weekly report ready for review', time: '1h ago', dot: 'bg-[#0078D4]' },
                ].map((n, i) => (
                  <div key={i} className="flex items-start gap-2.5 px-4 py-3 hover:bg-[#faf9f8] cursor-pointer">
                    <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${n.dot}`} />
                    <div>
                      <p className="text-[12px] text-[#201f1e]">{n.text}</p>
                      <p className="text-[11px] text-[#a19f9d] mt-0.5">{n.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-4 py-2 border-t border-[#e1dfdd]">
                <button className="text-[12px] text-[#0078D4] hover:underline">View all notifications</button>
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}
            className={clsx(
              'flex items-center gap-2 px-2 py-1 rounded text-[#605e5c] hover:bg-[#f3f2f1] transition-colors',
              profileOpen && 'bg-[#f3f2f1]'
            )}
            aria-label="User profile"
          >
            <div className="w-6 h-6 rounded-full bg-[#0078D4] flex items-center justify-center">
              <span className="text-[10px] font-semibold text-white">PO</span>
            </div>
            <span className="text-[12px] font-medium text-[#201f1e]">Platform Owner</span>
            <ChevronDown size={11} className="text-[#a19f9d]" />
          </button>

          {profileOpen && (
            <div className="absolute right-0 top-full mt-1 w-56 bg-white border border-[#e1dfdd] rounded-lg shadow-lg z-50">
              <div className="px-4 py-3 border-b border-[#e1dfdd]">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#0078D4] flex items-center justify-center">
                    <span className="text-[11px] font-semibold text-white">PO</span>
                  </div>
                  <div>
                    <div className="text-[12px] font-semibold text-[#201f1e]">Platform Owner</div>
                    <div className="text-[11px] text-[#a19f9d]">admin@apexedu.com</div>
                  </div>
                </div>
              </div>
              <div className="py-1">
                {['My Profile', 'Organization Settings', 'Help & Support'].map(item => (
                  <button key={item} className="flex items-center gap-2.5 w-full px-4 py-2 text-[12px] text-[#201f1e] hover:bg-[#f3f2f1] transition-colors text-left">
                    <User size={13} className="text-[#605e5c]" />
                    {item}
                  </button>
                ))}
              </div>
              <div className="border-t border-[#e1dfdd] py-1">
                <button className="flex items-center gap-2.5 w-full px-4 py-2 text-[12px] text-[#a4262c] hover:bg-[#FDE7E9] transition-colors text-left">
                  Sign Out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
