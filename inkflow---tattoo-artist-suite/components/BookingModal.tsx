
import React, { useState } from 'react';
import { TattooSize, Appointment } from '../types';
import { calculateEndTime, generateId } from '../utils';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (appointment: Appointment) => void;
  selectedDate: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, onSave, selectedDate }) => {
  const [formData, setFormData] = useState({
    clientName: '',
    igHandle: '',
    bodyPart: '',
    description: '',
    size: TattooSize.SMALL,
    startTime: '10:00',
    price: 0,
    isCustom: true
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const endTime = calculateEndTime(formData.startTime, formData.size);
    
    const newAppointment: Appointment = {
      ...formData,
      id: generateId(),
      date: selectedDate,
      endTime,
      tasks: {
        designReady: false,
        stencilPrinted: false,
        depositReceived: false
      }
    };
    
    onSave(newAppointment);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-[#141414] border border-[#262626] rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b border-[#262626] flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">New Booking <span className="text-[#D4AF37] text-sm ml-2">[{selectedDate}]</span></h2>
          <button onClick={onClose} className="text-[#737373] hover:text-white transition-colors">✕</button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#737373] uppercase mb-1">Client Name</label>
              <input 
                required
                className="w-full bg-[#0a0a0a] border border-[#262626] rounded-lg px-4 py-2 text-white focus:border-[#D4AF37] outline-none"
                value={formData.clientName}
                onChange={e => setFormData({...formData, clientName: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#737373] uppercase mb-1">IG Handle</label>
              <input 
                className="w-full bg-[#0a0a0a] border border-[#262626] rounded-lg px-4 py-2 text-white focus:border-[#D4AF37] outline-none"
                placeholder="@username"
                value={formData.igHandle}
                onChange={e => setFormData({...formData, igHandle: e.target.value})}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#737373] uppercase mb-1">Placement</label>
            <input 
              required
              className="w-full bg-[#0a0a0a] border border-[#262626] rounded-lg px-4 py-2 text-white focus:border-[#D4AF37] outline-none"
              placeholder="e.g. Forearm, Ribs"
              value={formData.bodyPart}
              onChange={e => setFormData({...formData, bodyPart: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#737373] uppercase mb-1">Project Size</label>
            <select 
              className="w-full bg-[#0a0a0a] border border-[#262626] rounded-lg px-4 py-2 text-white focus:border-[#D4AF37] outline-none appearance-none"
              value={formData.size}
              onChange={e => setFormData({...formData, size: e.target.value as TattooSize})}
            >
              {Object.values(TattooSize).map(size => <option key={size} value={size}>{size}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#737373] uppercase mb-1">Start Time</label>
              <input 
                type="time"
                required
                className="w-full bg-[#0a0a0a] border border-[#262626] rounded-lg px-4 py-2 text-white focus:border-[#D4AF37] outline-none"
                value={formData.startTime}
                onChange={e => setFormData({...formData, startTime: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#737373] uppercase mb-1">Price (€)</label>
              <input 
                type="number"
                required
                className="w-full bg-[#0a0a0a] border border-[#262626] rounded-lg px-4 py-2 text-white focus:border-[#D4AF37] outline-none"
                value={formData.price}
                onChange={e => setFormData({...formData, price: Number(e.target.value)})}
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#737373] uppercase mb-1">Project Brief</label>
            <textarea 
              className="w-full bg-[#0a0a0a] border border-[#262626] rounded-lg px-4 py-2 text-white focus:border-[#D4AF37] outline-none h-20 resize-none"
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div className="flex items-center gap-2 py-2">
            <input 
              type="checkbox" 
              checked={formData.isCustom} 
              onChange={e => setFormData({...formData, isCustom: e.target.checked})}
              className="w-4 h-4 rounded border-[#262626] bg-[#0a0a0a] text-[#D4AF37]"
            />
            <span className="text-sm text-white">Custom Piece (Requires Design Prep)</span>
          </div>

          <button 
            type="submit" 
            className="w-full bg-[#D4AF37] hover:bg-[#B8962E] text-[#0a0a0a] font-bold py-3 rounded-xl transition-all uppercase tracking-widest mt-4"
          >
            Confirm Appointment
          </button>
        </form>
      </div>
    </div>
  );
};
