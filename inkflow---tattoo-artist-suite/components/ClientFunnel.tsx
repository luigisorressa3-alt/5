
import React, { useState } from 'react';
import { BookingRequest, BodyPart, TattooStyle, RequestStatus } from '../types';
import { generateId, calculateComplexityScore, fileToBase64 } from '../utils';

interface ClientFunnelProps {
  onSubmit: (request: BookingRequest) => void;
}

export const ClientFunnel: React.FC<ClientFunnelProps> = ({ onSubmit }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<BookingRequest>>({
    status: RequestStatus.PENDING,
    bodyPart: BodyPart.FOREARM,
    style: TattooStyle.FINE_LINE,
    colorPalette: 'Bianco e Nero',
    availability: [],
    medicalDisclaimer: { allergies: false, medication: false, epilepsy: false, notes: '' },
    images: { reference: null, anatomy: null, surrounding: null }
  });

  const updateField = (field: keyof BookingRequest, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFile = async (type: keyof BookingRequest['images'], file: File | null) => {
    if (!file) return;
    const base64 = await fileToBase64(file);
    setFormData(prev => ({
      ...prev,
      images: { ...prev.images!, [type]: base64 }
    }));
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const complexity = calculateComplexityScore(formData);

  const renderStep = () => {
    switch(step) {
      case 1: return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
          <h2 className="text-4xl font-black text-white uppercase tracking-tighter">La tua Identità</h2>
          <div className="space-y-4">
            <input 
              placeholder="Nome e Cognome" 
              className="w-full bg-[#141414] border border-[#262626] rounded-xl p-4 text-white focus:border-[#D4AF37] outline-none"
              value={formData.clientName || ''}
              onChange={e => updateField('clientName', e.target.value)}
            />
            <input 
              placeholder="Handle Instagram (@...)" 
              className="w-full bg-[#141414] border border-[#262626] rounded-xl p-4 text-white focus:border-[#D4AF37] outline-none"
              value={formData.igHandle || ''}
              onChange={e => updateField('igHandle', e.target.value)}
            />
            <input 
              type="email"
              placeholder="Indirizzo Email" 
              className="w-full bg-[#141414] border border-[#262626] rounded-xl p-4 text-white focus:border-[#D4AF37] outline-none"
              value={formData.email || ''}
              onChange={e => updateField('email', e.target.value)}
            />
          </div>
        </div>
      );
      case 2: return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
          <h2 className="text-4xl font-black text-white uppercase tracking-tighter">Il Concetto</h2>
          <div className="space-y-4">
            <textarea 
              placeholder="Descrivi la tua idea in dettaglio..." 
              className="w-full bg-[#141414] border border-[#262626] rounded-xl p-4 text-white focus:border-[#D4AF37] outline-none h-32 resize-none"
              value={formData.description || ''}
              onChange={e => updateField('description', e.target.value)}
            />
            <div className="grid grid-cols-2 gap-4">
              <select 
                className="w-full bg-[#141414] border border-[#262626] rounded-xl p-4 text-white focus:border-[#D4AF37] outline-none"
                value={formData.bodyPart}
                onChange={e => updateField('bodyPart', e.target.value as BodyPart)}
              >
                {Object.values(BodyPart).map(p => <option key={p} value={p}>{p}</option>)}
              </select>
              <input 
                type="number"
                placeholder="Dimensioni in CM" 
                className="w-full bg-[#141414] border border-[#262626] rounded-xl p-4 text-white focus:border-[#D4AF37] outline-none"
                value={formData.dimensionsCm || ''}
                onChange={e => updateField('dimensionsCm', Number(e.target.value))}
              />
            </div>
          </div>
        </div>
      );
      case 3: return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
          <h2 className="text-4xl font-black text-white uppercase tracking-tighter">Dettagli Tecnici</h2>
          <div className="space-y-4">
            <select 
              className="w-full bg-[#141414] border border-[#262626] rounded-xl p-4 text-white focus:border-[#D4AF37] outline-none"
              value={formData.style}
              onChange={e => updateField('style', e.target.value as TattooStyle)}
            >
              {Object.values(TattooStyle).map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <select 
              className="w-full bg-[#141414] border border-[#262626] rounded-xl p-4 text-white focus:border-[#D4AF37] outline-none"
              value={formData.colorPalette}
              onChange={e => updateField('colorPalette', e.target.value)}
            >
              <option value="Bianco e Nero">Scala di Grigi / Nero</option>
              <option value="Colori">Colori Completi</option>
              <option value="Palette Limitata">Palette Limitata</option>
            </select>
          </div>
          {complexity.warning && (
            <div className="p-4 bg-orange-500/10 border border-orange-500/30 rounded-xl text-orange-500 text-sm">
              <strong>Nota:</strong> {complexity.warning}
            </div>
          )}
        </div>
      );
      case 4: return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
          <h2 className="text-4xl font-black text-white uppercase tracking-tighter">Asset Visivi</h2>
          <p className="text-[#737373] text-sm">Carica file di riferimento per aiutarmi a visualizzare l'anatomia e lo stile.</p>
          <div className="grid grid-cols-1 gap-4">
            {[
              { id: 'reference' as const, label: 'Riferimento Stile', desc: 'Foto dello stile che ti piace' },
              { id: 'anatomy' as const, label: 'Area del Corpo', desc: 'Foto chiara della zona da tatuare' },
              { id: 'surrounding' as const, label: 'Tatuaggi Esistenti', desc: 'Altri tatuaggi vicini (se presenti)' }
            ].map(asset => (
              <div key={asset.id} className="bg-[#141414] border border-[#262626] rounded-xl p-4 flex items-center justify-between">
                <div>
                  <p className="text-white font-bold">{asset.label}</p>
                  <p className="text-[#737373] text-xs">{asset.desc}</p>
                </div>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={e => handleFile(asset.id, e.target.files?.[0] || null)}
                  className="hidden" id={`file-${asset.id}`} 
                />
                <label htmlFor={`file-${asset.id}`} className={`cursor-pointer px-4 py-2 rounded-lg text-xs font-bold uppercase ${formData.images?.[asset.id] ? 'bg-green-500 text-black' : 'bg-[#262626] text-white'}`}>
                  {formData.images?.[asset.id] ? 'Caricato' : 'Seleziona'}
                </label>
              </div>
            ))}
          </div>
        </div>
      );
      case 5: return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
          <h2 className="text-4xl font-black text-white uppercase tracking-tighter">Controlli Finali</h2>
          <div className="space-y-4">
            <p className="text-[#737373] text-sm font-bold uppercase">Disclaimer Medico</p>
            <div className="space-y-2">
              {[
                { key: 'allergies', label: 'Ho allergie (inchiostri, lattice, ecc.)' },
                { key: 'medication', label: 'Assumo farmaci regolarmente' },
                { key: 'epilepsy', label: 'Soffro di epilessia o diabete' }
              ].map(item => (
                <label key={item.key} className="flex items-center gap-3 bg-[#141414] p-3 rounded-xl border border-[#262626]">
                  <input 
                    type="checkbox"
                    className="w-5 h-5 rounded bg-black border-[#262626] text-[#D4AF37]"
                    checked={(formData.medicalDisclaimer as any)[item.key]}
                    onChange={e => updateField('medicalDisclaimer', { ...formData.medicalDisclaimer, [item.key]: e.target.checked })}
                  />
                  <span className="text-white text-sm">{item.label}</span>
                </label>
              ))}
            </div>
            <textarea 
              placeholder="Note sulla salute o giorni preferiti..." 
              className="w-full bg-[#141414] border border-[#262626] rounded-xl p-4 text-white focus:border-[#D4AF37] outline-none h-24 resize-none"
              value={formData.medicalDisclaimer?.notes || ''}
              onChange={e => updateField('medicalDisclaimer', { ...formData.medicalDisclaimer, notes: e.target.value })}
            />
          </div>
        </div>
      );
      default: return null;
    }
  };

  const isFormValid = () => {
    if (step === 1) return !!formData.clientName && !!formData.email;
    if (step === 2) return !!formData.description && !!formData.dimensionsCm;
    if (step === 3) return !!formData.style;
    return true;
  };

  return (
    <div className="max-w-2xl mx-auto py-10 px-4">
      <div className="mb-10 flex gap-2">
        {[1,2,3,4,5].map(i => (
          <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-500 ${step >= i ? 'bg-[#D4AF37]' : 'bg-[#262626]'}`}></div>
        ))}
      </div>

      {renderStep()}

      <div className="flex gap-4 mt-12">
        {step > 1 && (
          <button 
            onClick={prevStep}
            className="flex-1 bg-transparent border border-[#262626] text-white py-4 rounded-2xl font-bold uppercase tracking-widest hover:bg-[#141414] transition-all"
          >
            Indietro
          </button>
        )}
        {step < 5 ? (
          <button 
            disabled={!isFormValid()}
            onClick={nextStep}
            className={`flex-[2] py-4 rounded-2xl font-bold uppercase tracking-widest transition-all ${isFormValid() ? 'bg-[#D4AF37] text-black shadow-lg shadow-[#D4AF37]/10' : 'bg-[#262626] text-[#737373] cursor-not-allowed'}`}
          >
            Prossimo Passo
          </button>
        ) : (
          <button 
            onClick={() => onSubmit({ ...formData, id: generateId(), timestamp: Date.now() } as BookingRequest)}
            className="flex-[2] bg-[#8B0000] text-white py-4 rounded-2xl font-bold uppercase tracking-widest hover:bg-[#a00000] transition-all shadow-lg shadow-[#8B0000]/20"
          >
            Invia Progetto
          </button>
        )}
      </div>
    </div>
  );
};
