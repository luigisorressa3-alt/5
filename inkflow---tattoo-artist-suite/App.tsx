import React, { useState, useEffect } from 'react';
import { 
  User, Instagram, Phone, Calendar, Upload, Send, 
  ChevronRight, ChevronLeft, LayoutDashboard, PenTool, 
  Trash2, CheckCircle2, AlertCircle, Clock, Euro
} from 'lucide-react';

// --- 1. TIPI E COSTANTI ---
enum RequestStatus { PENDING = 'IN ATTESA', APPROVED = 'APPROVATA', REJECTED = 'RIFIUTATA' }
enum TattooSize { SMALL = 'Piccolo (1h)', MEDIUM = 'Medio (3h)', LARGE = 'Grande (6h+)' }

const COLORS = { gold: '#D4AF37', blood: '#8B0000', dark: '#050505', card: '#0f0f0f' };
const ARTIST_PHONE = '393474184010'; // Cambia con il tuo numero
const CLOUD_NAME = 'dmzxzjy3b'; 
const UPLOAD_PRESET = 'qwonr5tg';

// --- 2. UTILITY ---
const generateId = () => Math.random().toString(36).substr(2, 9);
const formatCurrency = (n: number) => new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(n);

// --- 3. COMPONENTI INTERNI ---

const StatCard = ({ label, value, sub, icon: Icon, color }: any) => (
  <div className="bg-[#0f0f0f] border border-[#1a1a1a] p-6 rounded-[2rem] gold-glow transition-all hover:border-[#D4AF37]/30">
    <div className="flex justify-between items-start mb-4">
      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#555]">{label}</p>
      <Icon size={18} className={color} />
    </div>
    <p className="text-3xl font-black">{value}</p>
    <p className="text-[10px] text-[#444] mt-1 font-bold">{sub}</p>
  </div>
);

// --- 4. APPLICAZIONE PRINCIPALE ---
export default function App() {
  const [view, setView] = useState<'client' | 'artist'>('client');
  const [step, setStep] = useState(1);
  const [requests, setRequests] = useState<any[]>([]);
  const [isUploading, setIsUploading] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: '', instagram: '', phone: '', idea: '',
    dimensions: '', placement: '', availability: '',
    images: { reference: '', anatomy: '' }
  });

  useEffect(() => {
    const saved = localStorage.getItem('inkflow_requests');
    if (saved) setRequests(JSON.parse(saved));
  }, []);

  const saveToLocal = (updated: any[]) => {
    setRequests(updated);
    localStorage.setItem('inkflow_requests', JSON.stringify(updated));
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>, type: string) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(type);
    const data = new FormData();
    data.append('file', file);
    data.append('upload_preset', UPLOAD_PRESET);
    try {
      const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
        method: 'POST', body: data
      });
      const result = await res.json();
      if (result.secure_url) setFormData(prev => ({ ...prev, images: { ...prev.images, [type]: result.secure_url }}));
    } catch (err) {
      alert('Errore caricamento immagine');
    } finally {
      setIsUploading(null);
    }
  };

  const submitBooking = () => {
    const newReq = { ...formData, id: generateId(), timestamp: Date.now(), status: RequestStatus.PENDING };
    const updated = [newReq, ...requests];
    saveToLocal(updated);

    const msg = `*NUOVA RICHIESTA INKFLOW*\n👤 ${formData.name}\n📸 IG: ${formData.instagram}\n💡 Idea: ${formData.idea}\n📍 ${formData.placement}\n🖼️ Ref: ${formData.images.reference || 'Nessuna'}`;
    window.open(`https://wa.me/${ARTIST_PHONE}?text=${encodeURIComponent(msg)}`, '_blank');
    
    alert('Richiesta inviata! L\'artista ti contatterà presto.');
    setStep(1);
    setFormData({ name: '', instagram: '', phone: '', idea: '', dimensions: '', placement: '', availability: '', images: { reference: '', anatomy: '' } });
  };

  const updateStatus = (id: string, status: RequestStatus) => {
    const updated = requests.map(r => r.id === id ? { ...r, status } : r);
    saveToLocal(updated);
  };

  const deleteRequest = (id: string) => {
    if(confirm('Eliminare definitivamente questa richiesta?')) {
      saveToLocal(requests.filter(r => r.id !== id));
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-[#D4AF37] selection:text-black">
      {/* Navbar Switcher */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex bg-black/50 backdrop-blur-xl border border-[#1a1a1a] p-1 rounded-2xl">
        <button onClick={() => setView('client')} className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2 ${view === 'client' ? 'bg-[#D4AF37] text-black' : 'text-[#555] hover:text-white'}`}>
          <PenTool size={14}/> Booking
        </button>
        <button onClick={() => setView('artist')} className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all flex items-center gap-2 ${view === 'artist' ? 'bg-[#D4AF37] text-black' : 'text-[#555] hover:text-white'}`}>
          <LayoutDashboard size={14}/> Studio
        </button>
      </nav>

      {view === 'client' ? (
        <div className="pt-32 pb-20 px-4 flex flex-col items-center">
          <div className="w-full max-w-xl bg-[#0a0a0a] border border-[#111] rounded-[3rem] p-8 md:p-12 gold-glow animate-fade-in">
            {/* Progress Bar */}
            <div className="flex gap-2 mb-12">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-500 ${step >= i ? 'bg-[#D4AF37]' : 'bg-[#1a1a1a]'}`}></div>
              ))}
            </div>

            {step === 1 && (
              <div className="space-y-8">
                <h2 className="text-4xl font-black uppercase tracking-tighter">I tuoi <span className="text-[#D4AF37]">Dati</span></h2>
                <div className="space-y-4">
                  <div className="relative"><User className="absolute left-4 top-4 text-[#D4AF37] w-5 h-5"/><input placeholder="Nome e Cognome" className="w-full bg-black border border-[#1a1a1a] rounded-2xl p-4 pl-12 outline-none focus:border-[#D4AF37] transition-all" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}/></div>
                  <div className="relative"><Instagram className="absolute left-4 top-4 text-[#D4AF37] w-5 h-5"/><input placeholder="Instagram @..." className="w-full bg-black border border-[#1a1a1a] rounded-2xl p-4 pl-12 outline-none focus:border-[#D4AF37]" value={formData.instagram} onChange={e => setFormData({...formData, instagram: e.target.value})}/></div>
                  <div className="relative"><Phone className="absolute left-4 top-4 text-[#D4AF37] w-5 h-5"/><input placeholder="WhatsApp" className="w-full bg-black border border-[#1a1a1a] rounded-2xl p-4 pl-12 outline-none focus:border-[#D4AF37]" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}/></div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8">
                <h2 className="text-4xl font-black uppercase tracking-tighter">L' <span className="text-[#D4AF37]">Idea</span></h2>
                <textarea placeholder="Cosa vorresti tatuarti? Descrivi il soggetto e lo stile..." className="w-full bg-black border border-[#1a1a1a] rounded-2xl p-6 outline-none h-40 focus:border-[#D4AF37]" value={formData.idea} onChange={e => setFormData({...formData, idea: e.target.value})}/>
                <div className="grid grid-cols-2 gap-4">
                  <input placeholder="Dimens. (cm)" type="number" className="bg-black border border-[#1a1a1a] rounded-2xl p-4 outline-none focus:border-[#D4AF37]" value={formData.dimensions} onChange={e => setFormData({...formData, dimensions: e.target.value})}/>
                  <input placeholder="Zona corpo" className="bg-black border border-[#1a1a1a] rounded-2xl p-4 outline-none focus:border-[#D4AF37]" value={formData.placement} onChange={e => setFormData({...formData, placement: e.target.value})}/>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-8">
                <h2 className="text-4xl font-black uppercase tracking-tighter">Foto <span className="text-[#D4AF37]">Ref</span></h2>
                <div className="space-y-4">
                  {[ {id: 'reference', label: 'Esempi di stile'}, {id: 'anatomy', label: 'Foto zona da tatuare'} ].map(f => (
                    <div key={f.id} className="flex items-center justify-between bg-black border border-[#1a1a1a] p-5 rounded-2xl">
                      <span className="text-[10px] font-black uppercase tracking-widest text-[#555]">{f.label}</span>
                      <label className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase cursor-pointer transition-all ${formData.images[f.id as keyof typeof formData.images] ? 'bg-green-500 text-black' : 'bg-[#D4AF37] text-black hover:scale-105'}`}>
                        {isUploading === f.id ? 'Loading...' : formData.images[f.id as keyof typeof formData.images] ? 'Caricata ✓' : 'Scegli File'}
                        <input type="file" className="hidden" onChange={e => handleFileUpload(e, f.id)}/>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-8">
                <h2 className="text-4xl font-black uppercase tracking-tighter">Ultimo <span className="text-[#D4AF37]">Step</span></h2>
                <p className="text-[#555] text-sm">Inserisci le tue disponibilità generali (es. "Sempre Lunedì e Martedì") e premi invia.</p>
                <textarea placeholder="Disponibilità..." className="w-full bg-black border border-[#1a1a1a] rounded-2xl p-6 outline-none h-32 focus:border-[#D4AF37]" value={formData.availability} onChange={e => setFormData({...formData, availability: e.target.value})}/>
              </div>
            )}

            <div className="mt-12 flex gap-4">
              {step > 1 && <button onClick={() => setStep(step-1)} className="p-5 bg-[#111] rounded-2xl hover:bg-[#1a1a1a] transition-all"><ChevronLeft/></button>}
              <button 
                onClick={() => step < 4 ? setStep(step+1) : submitBooking()}
                disabled={step === 1 && !formData.name}
                className={`flex-1 p-5 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${formData.name ? 'bg-white text-black hover:scale-[1.02]' : 'bg-[#111] text-[#333] cursor-not-allowed'}`}
              >
                {step === 4 ? 'Invia Progetto' : 'Avanti'} <ChevronRight size={18}/>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="pt-32 pb-20 px-6 max-w-6xl mx-auto animate-fade-in">
          {/* Dashboard Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
            <StatCard label="Nuove Richieste" value={requests.filter(r => r.status === RequestStatus.PENDING).length} sub="In attesa di risposta" icon={Clock} color="text-orange-500" />
            <StatCard label="Approvate" value={requests.filter(r => r.status === RequestStatus.APPROVED).length} sub="Pronti per deposito" icon={CheckCircle2} color="text-green-500" />
            <StatCard label="Totale Lead" value={requests.length} sub="Richieste storiche" icon={User} color="text-[#D4AF37]" />
            <StatCard label="Booking Rate" value={requests.length ? Math.round((requests.filter(r => r.status === RequestStatus.APPROVED).length / requests.length) * 100) + '%' : '0%'} sub="Efficienza studio" icon={AlertCircle} color="text-blue-500" />
          </div>

          <div className="flex justify-between items-end mb-10">
            <h2 className="text-5xl font-black uppercase tracking-tighter">Richieste <span className="text-[#D4AF37]">Live</span></h2>
          </div>

          <div className="grid grid-cols-1 gap-6">
            {requests.map(req => (
              <div key={req.id} className="bg-[#0a0a0a] border border-[#111] rounded-[2.5rem] p-8 hover:border-[#D4AF37]/30 transition-all group flex flex-col md:flex-row gap-8">
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 bg-[#111] rounded-2xl flex items-center justify-center font-black text-[#D4AF37] border border-[#1a1a1a]">{req.name.charAt(0)}</div>
                      <div>
                        <h3 className="text-xl font-bold">{req.name}</h3>
                        <p className="text-[#D4AF37] text-xs font-bold uppercase tracking-widest">@{req.instagram}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                       <button onClick={() => updateStatus(req.id, RequestStatus.APPROVED)} className={`p-3 rounded-xl border border-[#1a1a1a] hover:bg-green-500 hover:text-black transition-all ${req.status === RequestStatus.APPROVED ? 'bg-green-500 text-black' : ''}`}><CheckCircle2 size={18}/></button>
                       <button onClick={() => deleteRequest(req.id)} className="p-3 rounded-xl border border-[#1a1a1a] hover:bg-red-500 hover:text-black transition-all"><Trash2 size={18}/></button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    <div><p className="text-[10px] text-[#444] font-black uppercase mb-1">Dettagli</p><p className="text-sm">{req.dimensions}cm • {req.placement}</p></div>
                    <div><p className="text-[10px] text-[#444] font-black uppercase mb-1">Stato</p><p className={`text-xs font-bold ${req.status === RequestStatus.APPROVED ? 'text-green-500' : 'text-orange-500'}`}>{req.status}</p></div>
                    <div className="col-span-2 md:col-span-1"><p className="text-[10px] text-[#444] font-black uppercase mb-1">Idea</p><p className="text-xs text-[#777] italic">"{req.idea}"</p></div>
                  </div>
                </div>

                <div className="flex gap-2 items-center">
                   {req.images.reference && <img src={req.images.reference} className="w-24 h-24 object-cover rounded-3xl border border-[#1a1a1a] hover:scale-110 transition-all cursor-zoom-in" />}
                   {req.images.anatomy && <img src={req.images.anatomy} className="w-24 h-24 object-cover rounded-3xl border border-[#1a1a1a] hover:scale-110 transition-all cursor-zoom-in" />}
                </div>
              </div>
            ))}
            {requests.length === 0 && (
              <div className="py-20 text-center border-2 border-dashed border-[#111] rounded-[3rem]">
                <p className="text-[#333] font-black uppercase tracking-widest text-xs">Ancora nessuna richiesta ricevuta.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
