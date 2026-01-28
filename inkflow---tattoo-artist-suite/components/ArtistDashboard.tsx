
import React, { useState } from 'react';
import { BookingRequest, RequestStatus, TattooStyle } from '../types';

interface ArtistDashboardProps {
  requests: BookingRequest[];
  onUpdateStatus: (id: string, status: RequestStatus) => void;
}

export const ArtistDashboard: React.FC<ArtistDashboardProps> = ({ requests, onUpdateStatus }) => {
  const [filter, setFilter] = useState<RequestStatus | 'ALL'>('ALL');
  const [styleFilter, setStyleFilter] = useState<TattooStyle | 'ALL'>('ALL');

  const filtered = requests.filter(r => {
    const statusMatch = filter === 'ALL' || r.status === filter;
    const styleMatch = styleFilter === 'ALL' || r.style === styleFilter;
    return statusMatch && styleMatch;
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-4xl font-black text-white uppercase tracking-tighter">Richieste</h2>
          <p className="text-[#737373] text-sm">Valida e approva le proposte di progetto.</p>
        </div>
        <div className="flex gap-2">
          <select 
            className="bg-[#141414] border border-[#262626] text-[#D4AF37] text-xs rounded-lg px-3 py-2 outline-none"
            value={filter}
            onChange={e => setFilter(e.target.value as any)}
          >
            <option value="ALL">Tutti gli Stati</option>
            {Object.values(RequestStatus).map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <select 
            className="bg-[#141414] border border-[#262626] text-[#D4AF37] text-xs rounded-lg px-3 py-2 outline-none"
            value={styleFilter}
            onChange={e => setStyleFilter(e.target.value as any)}
          >
            <option value="ALL">Tutti gli Stili</option>
            {Object.values(TattooStyle).map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filtered.map(req => (
          <div key={req.id} className="bg-[#141414] border border-[#262626] rounded-2xl overflow-hidden hover:border-[#D4AF37]/30 transition-all">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center font-bold text-[#D4AF37]">
                    {req.clientName.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">{req.clientName}</h3>
                    <p className="text-[#D4AF37] text-xs font-mono">@{req.igHandle}</p>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-[10px] font-black tracking-widest uppercase ${
                  req.status === RequestStatus.APPROVED ? 'bg-green-500/10 text-green-500' :
                  req.status === RequestStatus.REJECTED ? 'bg-red-500/10 text-red-500' :
                  'bg-orange-500/10 text-orange-500'
                }`}>
                  {req.status}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm mb-6">
                <div className="space-y-1">
                  <p className="text-[#737373] text-[10px] uppercase font-bold">Progetto</p>
                  <p className="text-white">{req.style} • {req.bodyPart}</p>
                  <p className="text-white font-mono">{req.dimensionsCm}cm • {req.colorPalette}</p>
                </div>
                <div className="md:col-span-2 space-y-1">
                  <p className="text-[#737373] text-[10px] uppercase font-bold">Concept Brief</p>
                  <p className="text-[#737373] italic">"{req.description}"</p>
                </div>
              </div>

              {req.status === RequestStatus.PENDING && (
                <div className="flex gap-3 pt-4 border-t border-[#262626]">
                  <button 
                    onClick={() => onUpdateStatus(req.id, RequestStatus.APPROVED)}
                    className="flex-1 bg-[#D4AF37] text-black text-xs font-bold py-3 rounded-xl uppercase tracking-widest hover:opacity-90 transition-all"
                  >
                    Approva e Richiedi Acconto
                  </button>
                  <button 
                    onClick={() => onUpdateStatus(req.id, RequestStatus.REJECTED)}
                    className="flex-1 border border-[#262626] text-white text-xs font-bold py-3 rounded-xl uppercase tracking-widest hover:bg-white/5 transition-all"
                  >
                    Declina
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="py-20 text-center border-2 border-dashed border-[#262626] rounded-3xl">
            <p className="text-[#737373]">Nessuna richiesta trovata.</p>
          </div>
        )}
      </div>
    </div>
  );
};
