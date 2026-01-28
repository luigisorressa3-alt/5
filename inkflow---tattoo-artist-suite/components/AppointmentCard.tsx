
import React from 'react';
import { Appointment, TattooSize } from '../types';
import { SLOT_CONFIG } from '../constants';

interface AppointmentCardProps {
  appointment: Appointment;
  onToggleTask: (id: string, task: keyof Appointment['tasks']) => void;
  onDelete: (id: string) => void;
}

export const AppointmentCard: React.FC<AppointmentCardProps> = ({ appointment, onToggleTask, onDelete }) => {
  const config = SLOT_CONFIG[appointment.size];

  return (
    <div className="bg-[#141414] border border-[#262626] rounded-2xl p-6 mb-4 hover:border-[#D4AF37]/20 transition-all duration-300 group">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#262626] rounded-full flex items-center justify-center text-xl font-bold text-[#D4AF37]">
            {appointment.clientName.charAt(0)}
          </div>
          <div>
            <h3 className="text-lg font-bold text-white group-hover:text-[#D4AF37] transition-colors">
              {appointment.clientName}
            </h3>
            <p className="text-[#737373] text-sm">@{appointment.igHandle}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest ${config.color}`}>
            {appointment.size}
          </span>
          <span className="bg-[#262626] text-[#D4AF37] px-3 py-1 rounded-full text-xs font-bold">
            {appointment.startTime} — {appointment.endTime}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <h4 className="text-[#737373] text-xs uppercase tracking-widest mb-2 font-semibold">Tattoo Details</h4>
          <p className="text-white text-sm mb-1"><span className="text-[#D4AF37]">Placement:</span> {appointment.bodyPart}</p>
          <p className="text-white text-sm"><span className="text-[#D4AF37]">Concept:</span> {appointment.isCustom ? 'Custom Piece' : 'Flash Tattoo'}</p>
          <p className="text-[#737373] text-sm mt-2 italic">"{appointment.description}"</p>
        </div>

        <div>
          <h4 className="text-[#737373] text-xs uppercase tracking-widest mb-2 font-semibold">Artist Prep Checklist</h4>
          <div className="space-y-2">
            {[
              { key: 'designReady' as const, label: 'Design Ready' },
              { key: 'stencilPrinted' as const, label: 'Stencil Printed' },
              { key: 'depositReceived' as const, label: 'Deposit Confirmed' }
            ].map((task) => (
              <label key={task.key} className="flex items-center gap-3 cursor-pointer select-none">
                <input 
                  type="checkbox" 
                  checked={appointment.tasks[task.key]} 
                  onChange={() => onToggleTask(appointment.id, task.key)}
                  className="w-4 h-4 rounded border-[#262626] bg-[#0a0a0a] text-[#D4AF37] focus:ring-[#D4AF37]"
                />
                <span className={`text-sm ${appointment.tasks[task.key] ? 'text-white line-through opacity-50' : 'text-white'}`}>
                  {task.label}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center pt-4 border-t border-[#262626]">
        <div className="text-xl font-bold text-white">
          <span className="text-[#737373] text-xs uppercase block">Fee</span>
          €{appointment.price}
        </div>
        <button 
          onClick={() => onDelete(appointment.id)}
          className="text-[#8B0000] hover:bg-[#8B0000]/10 px-4 py-2 rounded-lg text-sm transition-all font-medium"
        >
          Cancel Appointment
        </button>
      </div>
    </div>
  );
};
