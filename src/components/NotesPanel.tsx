import { useState, useRef, FormEvent } from 'react';
import { NoteEntry, NoteType } from '../types';
import { Mic, Download, Plus, Save, X, Lightbulb, AlertTriangle, Play, HelpCircle, CheckCircle } from 'lucide-react';

interface NotesPanelProps {
  notes: NoteEntry[];
  onAddManualNote: (text: string, type: NoteType) => void;
  onSaveLastAI: () => void;
  onDownloadNotes: () => void;
  lastAIResponse: string;
}

export function NotesPanel({
  notes,
  onAddManualNote,
  onSaveLastAI,
  onDownloadNotes,
  lastAIResponse
}: NotesPanelProps) {
  const [showManualForm, setShowManualForm] = useState(false);
  const [newNoteText, setNewNoteText] = useState('');
  const [newNoteType, setNewNoteType] = useState<NoteType>('insight');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const handleSubmitManual = (e: FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;
    onAddManualNote(newNoteText, newNoteType);
    setNewNoteText('');
    setShowManualForm(false);
  };

  const getBorderColorByType = (type: NoteType) => {
    switch (type) {
      case 'insight':
        return 'border-l-[#3B82F6]';
      case 'action':
        return 'border-l-[#F59E0B]';
      case 'warning':
        return 'border-l-[#EF4444]';
      case 'opportunity':
        return 'border-l-[#22C55E]';
      default:
        return 'border-l-slate-400';
    }
  };

  const getBadgeStyleByType = (type: NoteType) => {
    switch (type) {
      case 'insight':
        return { bg: 'bg-[#3B82F6]/10 text-[#3B82F6] border-[#3B82F6]/20', icon: Lightbulb };
      case 'action':
        return { bg: 'bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/20', icon: Play };
      case 'warning':
        return { bg: 'bg-[#EF4444]/15 text-[#EF4444] border-[#EF4444]/25', icon: AlertTriangle };
      case 'opportunity':
        return { bg: 'bg-[#22C55E]/10 text-[#22C55E] border-[#22C55E]/20', icon: CheckCircle };
      default:
        return { bg: 'bg-slate-300/10 text-slate-300 border-slate-300/20', icon: HelpCircle };
    }
  };

  return (
    <div 
      id="notes_panel_root"
      className="flex flex-col flex-1 bg-white/[0.025] backdrop-blur-[24px] border border-white/6 rounded-[32px] p-6 sm:p-10 shadow-[0_8px_60px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.05)] text-slate-100 min-h-[720px] justify-between relative overflow-hidden group hover:border-[#F59E0B]/20 transition-all duration-500"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[150px] bg-amber-500/5 blur-[80px] rounded-full pointer-events-none" />

      {/* 1 & 2. HEADER ROW & DIVIDER */}
      <div className="flex flex-col">
        <div className="flex justify-between items-center mb-5">
          {/* LEFT side */}
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#F59E0B] animate-[pulse_1.5s_infinite] shadow-[0_0_12px_rgba(245,158,11,0.8)]"></span>
            <span className="font-sans font-bold text-sm tracking-[0.2em] uppercase text-[#F8FAFC]">
              TALK-TO-REPORT
            </span>
            <span className="font-mono text-xs font-semibold text-[#F59E0B] tracking-wider ml-1">
              [{notes.length}]
            </span>
          </div>

          {/* RIGHT side */}
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#F8FAFC]/50 border border-white/10 px-3 py-1 rounded-full uppercase">
            NOTES
          </span>
        </div>
        
        <div className="h-[1px] bg-white/6 mb-6" />
      </div>

      {/* 3. SCROLLABLE NOTES CONTENT AREA */}
      <div 
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto mb-6 pr-1 custom-scrollbar max-h-[460px]"
      >
        {/* MANUAL NOTE ENTRY FORM (if visible) */}
        {showManualForm && (
          <form 
            onSubmit={handleSubmitManual}
            className="mb-4 p-4 rounded-xl bg-white/5 border border-[#F59E0B]/30 animate-[fadeInUp_0.3s_ease]"
          >
            <div className="flex justify-between items-center mb-3">
              <span className="font-mono text-[10px] tracking-wider text-[#F59E0B] uppercase">NEW MANUAL MEMO</span>
              <button 
                type="button" 
                onClick={() => setShowManualForm(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            
            <textarea
              required
              rows={2}
              value={newNoteText}
              onChange={(e) => setNewNoteText(e.target.value)}
              placeholder="e.g. Meta LAL conversions increased by 15% after 10% CAC ceiling..."
              className="w-full bg-black/50 border border-white/10 rounded-lg p-2.5 text-xs text-slate-100 focus:outline-none focus:border-[#F59E0B]/50 transition-colors font-sans mb-3"
            />

            <div className="flex justify-between items-center gap-2">
              <div className="flex gap-1.5 overflow-x-auto py-1">
                {(['insight', 'action', 'warning', 'opportunity'] as NoteType[]).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setNewNoteType(type)}
                    className={`px-2 py-1 rounded-md text-[9px] font-mono tracking-wider uppercase border transition-all ${
                      newNoteType === type 
                        ? 'bg-[#F59E0B]/20 border-[#F59E0B] text-[#F59E0B]' 
                        : 'border-white/5 bg-white/[0.02] text-slate-400 hover:text-white'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
              
              <button
                type="submit"
                className="bg-gradient-to-r from-amber-500 to-amber-600 px-3 py-1.5 rounded-lg text-black font-mono text-[10px] font-black uppercase tracking-wider"
              >
                COMMIT
              </button>
            </div>
          </form>
        )}

        {notes.length === 0 ? (
          // EMPTY STATE
          <div className="flex flex-col items-center justify-center py-20 text-center h-full">
            <div className="p-5 rounded-full bg-white/[0.03] border border-white/5 shadow-inner">
              <Mic className="w-10 h-10 text-[#F8FAFC]/25 stroke-[1.5]" />
            </div>
            <h3 className="font-sans font-semibold text-[#F8FAFC]/65 text-[16px] mt-4">
              Drishti se baat karo
            </h3>
            <p className="font-sans text-xs text-[#F8FAFC]/35 mt-1.5 max-w-xs leading-relaxed">
              Important insights yahaan capture hongi
            </p>
          </div>
        ) : (
          // NOTES LIST
          <div className="space-y-2.5">
            {notes.map((note) => {
              const bgBadge = getBadgeStyleByType(note.type);
              const BadgeIcon = bgBadge.icon;
              return (
                <div
                  key={note.id}
                  className={`group bg-white/[0.02] border border-white/5 rounded-2xl p-4 border-l-3 ${getBorderColorByType(note.type)} hover:bg-white/[0.04] hover:translate-x-0.5 transition-all duration-300 animate-[fadeInRight_0.4s_ease]`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-mono text-[10px] text-[#F59E0B]">
                      {note.timestamp}
                    </span>
                    <span className={`inline-flex items-center gap-1 text-[9px] font-mono font-semibold px-2 py-0.5 rounded-full border uppercase ${bgBadge.bg}`}>
                      <BadgeIcon className="w-2.5 h-2.5" />
                      {note.type}
                    </span>
                  </div>
                  <p className="font-sans text-[13px] text-[#F8FAFC]/85 leading-relaxed mt-2.5">
                    {note.content}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 4 & 5. ACTIONS ROW & DOWNLOAD NOTES */}
      <div className="flex flex-col">
        {/* ACTION BUTTONS ROW */}
        <div className="flex gap-2.5 mb-3">
          <button
            onClick={() => setShowManualForm(true)}
            className="flex-1 flex items-center justify-center gap-1.5 h-11 border border-white/8 bg-white/2 hover:border-[#F59E0B]/30 hover:text-[#F59E0B] rounded-xl text-[11px] font-sans font-medium uppercase tracking-[0.15em] transition-all cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            + MANUAL NOTE
          </button>
          
          <button
            onClick={onSaveLastAI}
            disabled={!lastAIResponse}
            className={`flex-1 flex items-center justify-center gap-1.5 h-11 border rounded-xl text-[11px] font-sans font-medium uppercase tracking-[0.15em] transition-all cursor-pointer ${
              lastAIResponse 
                ? 'border-white/8 bg-white/2 hover:border-[#F59E0B]/30 hover:text-[#F59E0B] text-slate-200' 
                : 'border-white/5 bg-transparent text-slate-500 cursor-not-allowed opacity-50'
            }`}
          >
            <Save className="w-3.5 h-3.5" />
            💾 SAVE LAST AI
          </button>
        </div>

        {/* DOWNLOAD BUTTON */}
        <button
          onClick={onDownloadNotes}
          disabled={notes.length === 0}
          className={`w-full h-[52px] rounded-[14px] font-sans font-bold text-xs tracking-[0.2em] uppercase flex items-center justify-center gap-2.5 transition-all duration-300 overflow-hidden cursor-pointer ${
            notes.length > 0
              ? 'bg-gradient-to-r from-amber-500/15 to-amber-600/15 border border-amber-500/35 hover:border-amber-500/60 hover:shadow-[0_8px_24px_rgba(245,158,11,0.2)] hover:-translate-y-0.5 text-[#F59E0B]'
              : 'bg-[#121212]/50 border border-white/5 text-slate-600 cursor-not-allowed opacity-40'
          }`}
        >
          <Download className="w-4 h-4" />
          DOWNLOAD NOTES
        </button>

        {/* 6. FOOTER TEXT */}
        <span className="font-sans text-[10px] text-[#F8FAFC]/30 text-center mt-2">
          Downloads as .txt file
        </span>
      </div>
    </div>
  );
}
