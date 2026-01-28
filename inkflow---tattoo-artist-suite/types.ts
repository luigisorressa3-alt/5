
export enum RequestStatus {
  PENDING = 'IN ATTESA',
  APPROVED = 'APPROVATA',
  REJECTED = 'RIFIUTATA'
}

export enum BodyPart {
  UPPER_ARM = 'Braccio Superiore',
  FOREARM = 'Avambraccio',
  THIGH = 'Coscia',
  CALF = 'Polpaccio',
  BACK = 'Schiena (Intera/Parziale)',
  CHEST = 'Petto',
  RIBS = 'Costato',
  HAND_FOOT = 'Mano/Piede',
  NECK_HEAD = 'Collo/Testa'
}

export enum TattooStyle {
  FINE_LINE = 'Fine Line',
  BLACKWORK = 'Blackwork',
  OLD_SCHOOL = 'Old School / Tradizionale',
  REALISTIC = 'Realistico',
  MINIMALIST = 'Minimalista',
  JAPANESE = 'Giapponese / Irezumi',
  ORNAMENTAL = 'Ornamentale'
}

export enum TattooSize {
  SMALL = 'Piccolo',
  MEDIUM = 'Medio',
  LARGE = 'Grande / Intera Giornata'
}

export interface DailyStats {
  totalRevenue: number;
  remainingCount: number;
  completedCount: number;
}

export interface Appointment {
  id: string;
  clientName: string;
  igHandle: string;
  bodyPart: string;
  description: string;
  size: TattooSize;
  startTime: string;
  endTime: string;
  price: number;
  isCustom: boolean;
  date: string;
  tasks: {
    designReady: boolean;
    stencilPrinted: boolean;
    depositReceived: boolean;
  };
}

export interface BookingRequest {
  id: string;
  timestamp: number;
  status: RequestStatus;
  
  clientName: string;
  igHandle: string;
  email: string;
  
  description: string;
  bodyPart: BodyPart;
  dimensionsCm: number;
  
  style: TattooStyle;
  colorPalette: 'Bianco e Nero' | 'Colori';
  
  availability: string[];
  medicalDisclaimer: {
    allergies: boolean;
    medication: boolean;
    epilepsy: boolean;
    notes: string;
  };
  
  images: {
    reference: string | null;
    anatomy: string | null;
    surrounding: string | null;
  };
}
