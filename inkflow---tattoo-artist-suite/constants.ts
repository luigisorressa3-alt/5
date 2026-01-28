
import { TattooSize } from './types';

export const COLORS = {
  background: '#0a0a0a',
  card: '#141414',
  border: '#262626',
  gold: '#D4AF37',
  blood: '#8B0000',
  muted: '#737373'
};

export const SLOT_CONFIG = {
  [TattooSize.SMALL]: { duration: 60, color: 'bg-emerald-500/10 text-emerald-500' },
  [TattooSize.MEDIUM]: { duration: 180, color: 'bg-blue-500/10 text-blue-500' },
  [TattooSize.LARGE]: { duration: 360, color: 'bg-amber-500/10 text-amber-500' }
};

export const BUFFER_TIME_MINS = 30;
