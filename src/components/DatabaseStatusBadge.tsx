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
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-mono font-medium border transition-colors ${
        isLive
          ? 'bg-[#0D9488]/10 dark:bg-[#64FFDA]/10 text-[#0D9488] dark:text-[#64FFDA] border-[#0D9488]/30 dark:border-[#64FFDA]/30'
          : 'bg-slate-100 dark:bg-[#112240] text-slate-600 dark:text-[#8892B0] border-slate-200 dark:border-[#233554]'
      }`}
      title={
        isLive
          ? 'Live data queried from Spring Boot 3 + Cloud MySQL 8.0'
          : 'MySQL schema ready — displaying local snapshot while API is waking or offline'
      }
    >
      <Database
        className={`h-3 w-3 ${
          isLive ? 'text-[#0D9488] dark:text-[#64FFDA]' : 'text-slate-400 dark:text-[#8892B0]'
        }`}
      />
      <span>{label || (isLive ? 'MySQL 8.0 Live Connected' : 'MySQL Schema Ready • Snapshot')}</span>
      {isLive && (
        <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488] dark:bg-[#64FFDA] animate-pulse" />
      )}
    </div>
  );
};

export default DatabaseStatusBadge;
