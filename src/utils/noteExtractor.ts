import { NoteEntry, NoteType } from '../types';

const ACTIONS = ['karo', 'karein', 'pause karo', 'rotate karo', 'badhao', 'ghatao', 'hatao', 'lagao', 'set karo', 'recommend'];
const WARNINGS = ['urgent', 'critical', 'waste', 'broken', 'pixel', 'band karo', '🔴', 'galat', 'wrong', 'warning', 'spike', 'fatigue'];
const OPPORTUNITIES = ['opportunity', 'scale', 'winner', 'best performing', '⚡', '🟢', 'budget badhao', 'lower', 'higher'];
const METRICS = ['cpa', 'roas', 'ctr', 'cpm', 'frequency', 'conversion', 'spend', 'budget', 'impression share', 'quality score'];

function getTimestamp(): string {
  const now = new Date();
  const hrs = String(now.getHours()).padStart(2, '0');
  const mins = String(now.getMinutes()).padStart(2, '0');
  return `${hrs}:${mins}`;
}

/**
 * Parses and checks a text turn for key performance marketer heuristics.
 * Truncates the text to 180 chars and extracts structured telemetry log insights.
 */
export function analyzeResponseForNotes(text: string): NoteEntry | null {
  if (!text || text.length < 20) return null;

  const lowercase = text.toLowerCase();

  let detectedType: NoteType | null = null;

  if (WARNINGS.some(word => lowercase.includes(word))) {
    detectedType = 'warning';
  } else if (OPPORTUNITIES.some(word => lowercase.includes(word))) {
    detectedType = 'opportunity';
  } else if (ACTIONS.some(word => lowercase.includes(word))) {
    detectedType = 'action';
  } else if (METRICS.some(word => lowercase.includes(word)) && /\d+/.test(lowercase)) {
    detectedType = 'insight';
  }

  if (!detectedType) {
    return null;
  }

  // Truncate to 180 characters per instructions
  const content = text.length > 180 ? text.substring(0, 177) + '...' : text;

  return {
    id: `note-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
    timestamp: getTimestamp(),
    content,
    type: detectedType
  };
}

export function createManualNote(content: string, type: NoteType = 'general'): NoteEntry {
  const truncated = content.length > 180 ? content.substring(0, 177) + '...' : content;
  return {
    id: `note-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
    timestamp: getTimestamp(),
    content: truncated,
    type
  };
}
