import React, { useEffect, useState } from 'react';

const TABS_STORAGE_KEY = 'chaspik_2pl_active_tabs';
const VISITS_STORAGE_KEY = 'chaspik_2pl_total_visits';
const HEARTBEAT_TTL_MS = 12000;

interface TabMap {
  [tabId: string]: number;
}

function pruneTabs(tabs: TabMap, now: number): TabMap {
  const cleaned: TabMap = {};
  for (const [id, lastSeen] of Object.entries(tabs)) {
    if (now - lastSeen < HEARTBEAT_TTL_MS) {
      cleaned[id] = lastSeen;
    }
  }
  return cleaned;
}

export const OnlineCounter: React.FC = () => {
  const [onlineCount, setOnlineCount] = useState<number>(1);
  const [visitCount, setVisitCount] = useState<number>(1);

  useEffect(() => {
    const tabId = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

    try {
      const currentVisits = Number(localStorage.getItem(VISITS_STORAGE_KEY) || '0');
      const nextVisits = Number.isFinite(currentVisits) ? currentVisits + 1 : 1;
      localStorage.setItem(VISITS_STORAGE_KEY, String(nextVisits));
      setVisitCount(nextVisits);
    } catch {
      setVisitCount(1);
    }

    const syncPresence = (removeSelf = false) => {
      try {
        const now = Date.now();
        const raw = localStorage.getItem(TABS_STORAGE_KEY);
        const parsed: TabMap = raw ? JSON.parse(raw) : {};
        const active = pruneTabs(parsed, now);

        if (removeSelf) {
          delete active[tabId];
        } else {
          active[tabId] = now;
        }

        localStorage.setItem(TABS_STORAGE_KEY, JSON.stringify(active));
        setOnlineCount(Math.max(1, Object.keys(active).length));
      } catch {
        setOnlineCount(1);
      }
    };

    syncPresence(false);

    let channel: BroadcastChannel | null = null;
    if (typeof BroadcastChannel !== 'undefined') {
      channel = new BroadcastChannel('chaspik_2pl_presence');
      channel.onmessage = () => {
        syncPresence(false);
      };
      channel.postMessage({ type: 'join', tabId });
    }

    const intervalId = window.setInterval(() => {
      syncPresence(false);
    }, 5000);

    const handleStorage = (e: StorageEvent) => {
      if (e.key === TABS_STORAGE_KEY) {
        syncPresence(false);
      }
    };

    const handleUnload = () => {
      syncPresence(true);
      channel?.postMessage({ type: 'leave', tabId });
    };

    window.addEventListener('storage', handleStorage);
    window.addEventListener('beforeunload', handleUnload);

    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('beforeunload', handleUnload);
      handleUnload();
      channel?.close();
    };
  }, []);

  return (
    <div className="flex flex-wrap items-center gap-3 text-xs text-paper/65 tabular-nums">
      <span>Онлайн на сайте: {onlineCount}</span>
      <span aria-hidden="true">·</span>
      <span>Открытий: {visitCount}</span>
    </div>
  );
};
