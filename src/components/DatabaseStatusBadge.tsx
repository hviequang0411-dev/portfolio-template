import React from 'react';
import { Database } from 'lucide-react';
import type { DataSource } from '../services/portfolioApi';

interface DatabaseStatusBadgeProps {
  source: DataSource;
  label?: string;
}

export const DatabaseStatusBadge: React.FC<DatabaseStatusBadgeProps> = ({ source, label }) => {
  const isLive = source === 'mysql';

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono font-semibold border transition-colors ${
        isLive
          ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/25'
          : 'bg-zinc-100 dark:bg-zinc-900/80 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800'
      }`}
      title={
        isLive
          ? 'Live data queried from Spring Boot 3 + MySQL 8.0 (portfolio_db)'
          : 'MySQL schema ready — displaying local snapshot while backend API is offline'
      }
    >
      <Database className={`h-3 w-3 ${isLive ? 'text-emerald-500' : 'text-cyan-500'}`} />
      <span>{label || (isLive ? 'MySQL 8.0 Connected' : 'MySQL Schema Ready • Local Snapshot')}</span>
      {isLive && <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />}
    </div>
  );
};

export default DatabaseStatusBadge;
