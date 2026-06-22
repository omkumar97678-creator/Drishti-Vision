import { NoteEntry } from '../types';

/**
 * Downloads notes array as a structured text report.
 * Uses exact DD-MM-YYYY naming protocol for the file output.
 */
export function downloadNotesAsText(notes: NoteEntry[]) {
  if (!notes || notes.length === 0) return;

  const now = new Date();
  const day = String(now.getDate()).padStart(2, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = now.getFullYear();
  const dateStr = `${day}-${month}-${year}`;
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

  // Types checklist
  let insights = 0;
  let opportunities = 0;
  let actions = 0;
  let warnings = 0;
  let generals = 0;

  let fileContent = `==================================================\n`;
  fileContent += `         DRISHTI VISION — SESSION REPORT          \n`;
  fileContent += `==================================================\n`;
  fileContent += `Date: ${dateStr}\n`;
  fileContent += `Time: ${timeStr}\n`;
  fileContent += `Total Captured Memos: ${notes.length}\n`;
  fileContent += `==================================================\n\n`;

  notes.forEach((note, index) => {
    let emoji = '📝';
    switch (note.type) {
      case 'insight':
        emoji = '📊';
        insights++;
        break;
      case 'opportunity':
        emoji = '🟢';
        opportunities++;
        break;
      case 'action':
        emoji = '📝';
        actions++;
        break;
      case 'warning':
        emoji = '🔴';
        warnings++;
        break;
      default:
        emoji = '📋';
        generals++;
        break;
    }

    fileContent += `[${index + 1}] ${emoji} [${note.type.toUpperCase()}] at ${note.timestamp}\n`;
    fileContent += `--------------------------------------------------\n`;
    fileContent += `${note.content}\n\n`;
  });

  fileContent += `==================================================\n`;
  fileContent += `SUMMARY METRICS\n`;
  fileContent += `==================================================\n`;
  fileContent += `📊 Analytics Insights: ${insights}\n`;
  fileContent += `🟢 Multiplier Opportunities: ${opportunities}\n`;
  fileContent += `📝 Corrective Actions: ${actions}\n`;
  fileContent += `🔴 Critical Warnings: ${warnings}\n`;
  fileContent += `📋 General Memos: ${generals}\n`;
  fileContent += `==================================================\n`;
  fileContent += `© DRISHTI OS — VOICE-FIRST ADVERTISING INSIGHT LABS\n`;
  fileContent += `==================================================\n`;

  const blob = new Blob([fileContent], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  
  const element = document.createElement('a');
  element.href = url;
  element.download = `drishti-report-${dateStr}.txt`;
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
  URL.revokeObjectURL(url);
}
