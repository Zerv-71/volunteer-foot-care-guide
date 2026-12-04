export type FontScale = 'normal' | 'large' | 'xlarge';

export interface ChecklistItem {
  id: string;
  label: string;
  detail: string;
}

export interface FigureCaptionPart {
  label: string;
  text: string;
  tone?: 'good' | 'bad' | 'neutral';
}

export interface FigureAsset {
  id: string;
  title: string;
  src: string;
  alt: string;
  captions?: FigureCaptionPart[];
}

export interface VideoResource {
  embedUrl: string;
  watchUrl: string;
  title: string;
  description: string;
  buttonLabel: string;
}

export interface RecoveryTimerStep {
  id: string;
  title: string;
  durationSeconds: number;
  instruction: string;
  caution: string;
}

export interface RedFlagQuestion {
  id: string;
  category: 'urgent' | 'subacute';
  label: string;
  detail: string;
}

export interface EvidenceReference {
  id: string;
  category: string;
  citation: string;
  summary: string;
  url: string;
}
