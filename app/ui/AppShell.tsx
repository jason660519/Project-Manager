'use client';

import type { ReactNode } from 'react';
import { ViewId } from '../../lib/types';
import type { ChatContext } from '../../lib/chat/types';
import { useFontZoomShortcuts } from '../../lib/hooks/useFontZoomShortcuts';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

interface AppShellProps {
  children: ReactNode;
  currentView: ViewId;
  bridgeStatus: 'dry-run' | 'connected' | 'offline' | 'live';
  activeRunCount: number;
  chatContext: ChatContext;
}

export function AppShell({
  children,
  currentView,
  bridgeStatus,
  activeRunCount,
  chatContext,
}: AppShellProps) {
  const isXmux = currentView === 'xmux';
  useFontZoomShortcuts();

  return (
    <main
      className={`${isXmux ? 'h-screen overflow-hidden' : 'min-h-screen'} bg-background text-foreground`}
    >
      <div
        className={`relative grid grid-cols-1 lg:grid-cols-[180px_minmax(0,1fr)] ${
          isXmux ? 'h-full min-h-0 overflow-hidden' : 'min-h-screen'
        }`}
      >
        <Sidebar
          currentView={currentView}
          bridgeStatus={bridgeStatus}
          activeRunCount={activeRunCount}
          chatContext={chatContext}
        />
        <div
          className={`flex min-w-0 flex-col border-l border-border ${
            isXmux ? 'min-h-0 overflow-hidden' : ''
          }`}
        >
          <TopBar currentView={currentView} activeRunCount={activeRunCount} chatContext={chatContext} />
          <div
            className={
              isXmux
                ? 'flex-1 min-h-0 overflow-hidden'
                : 'flex-1 overflow-y-auto px-5 py-5'
            }
          >
            {children}
          </div>
        </div>
      </div>
    </main>
  );
}
