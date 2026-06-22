export type SessionStatus = 'OFFLINE' | 'CONNECTING' | 'READY' | 'LISTENING' | 'SPEAKING' | 'PROCESSING';

export type NoteType = 'insight' | 'action' | 'warning' | 'opportunity' | 'general';

export interface NoteEntry {
  id: string;
  timestamp: string;  // "HH:MM:SS" / "HH:MM"
  content: string;
  type: NoteType;
}
