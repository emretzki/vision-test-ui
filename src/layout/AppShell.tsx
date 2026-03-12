/**
 * AppShell - Root desktop layout
 * Provides: persistent sidebar + top bar + scrollable content area
 * Designed for desktop-first (1280px+) usage
 */

import type { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="flex h-screen bg-[#f3f2f1] overflow-hidden">
      {/* Left sidebar - always visible on desktop */}
      <Sidebar />

      {/* Main content column */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Top command bar */}
        <TopBar />

        {/* Scrollable page area */}
        <main
          id="main-content"
          className="flex-1 overflow-y-auto overflow-x-hidden"
          style={{ background: 'var(--color-bg-app)' }}
        >
          <div className="min-h-full px-6 py-5">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
