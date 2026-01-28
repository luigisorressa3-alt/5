
import { BookingRequest, BodyPart, TattooStyle, TattooSize } from './types';
import { SLOT_CONFIG } from './constants';

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(amount);
};

export const getTodayDateString = () => new Date().toISOString().split('T')[0];

export const saveRequests = (requests: BookingRequest[]) => {
  try {
    localStorage.setItem('inkflow_requests', JSON.stringify(requests));
  } catch (e) {
    console.error("Errore durante il salvataggio", e);
  }
};

export const loadRequests = (): BookingRequest[] => {
  const saved = localStorage.getItem('inkflow_requests');
  return saved ? JSON.parse(saved) : [];
};

export const generateId = () => Math.random().toString(36).substr(2, 9);

export const calculateComplexityScore = (request: Partial<BookingRequest>): { sessions: number; warning: string | null } => {
  let sessions = 1;
  let warning = null;

  if (request.bodyPart === BodyPart.BACK || (request.dimensionsCm && request.dimensionsCm > 100)) {
    sessions = 3;
    warning = "Progetto su larga scala rilevato. Saranno necessarie più sessioni da un'intera giornata.";
  } else if (request.style === TattooStyle.REALISTIC && (request.dimensionsCm && request.dimensionsCm > 15)) {
    sessions = 2;
    warning = "Il realismo ad alto dettaglio richiede solitamente almeno due sessioni per garantire la qualità.";
  }

  return { sessions, warning };
};

export const calculateEndTime = (startTime: string, size: TattooSize): string => {
  const [hours, minutes] = startTime.split(':').map(Number);
  const duration = SLOT_CONFIG[size]?.duration || 60;
  
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  date.setMinutes(date.getMinutes() + duration);
  
  const h = String(date.getHours()).padStart(2, '0');
  const m = String(date.getMinutes()).padStart(2, '0');
  return `${h}:${m}`;
};

export const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });
};
