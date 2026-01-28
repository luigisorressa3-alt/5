
import React from 'react';
import { DailyStats } from '../types';
import { formatCurrency } from '../utils';

interface DashboardHeaderProps {
  stats: DailyStats;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({ stats }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-[#141414] border border-[#262626] rounded-2xl p-6 flex flex-col justify-between hover:border-[#D4AF37]/30 transition-all duration-300">
        <span className="text-[#737373] text-sm font-medium uppercase tracking-wider mb-2">Estimated Revenue Today</span>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-[#D4AF37]">{formatCurrency(stats.totalRevenue)}</span>
        </div>
      </div>
      
      <div className="bg-[#141414] border border-[#262626] rounded-2xl p-6 flex flex-col justify-between hover:border-[#D4AF37]/30 transition-all duration-300">
        <span className="text-[#737373] text-sm font-medium uppercase tracking-wider mb-2">Appointments Scheduled</span>
        <span className="text-3xl font-bold text-white">{stats.remainingCount + stats.completedCount}</span>
      </div>

      <div className="bg-[#141414] border border-[#262626] rounded-2xl p-6 flex flex-col justify-between hover:border-[#D4AF37]/30 transition-all duration-300">
        <span className="text-[#737373] text-sm font-medium uppercase tracking-wider mb-2">Studio Status</span>
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full animate-pulse ${stats.remainingCount > 0 ? 'bg-orange-500' : 'bg-green-500'}`}></div>
          <span className="text-lg font-semibold text-white">
            {stats.remainingCount > 0 ? 'Busy Session' : 'Ready for Walk-ins'}
          </span>
        </div>
      </div>
    </div>
  );
};
