import { useState } from 'react';
import { DrishtiCard } from './components/DrishtiCard';
import { NotesPanel } from './components/NotesPanel';
import { DebugBar } from './components/DebugBar';
import { useGeminiSession } from './hooks/useGeminiSession';
import { downloadNotesAsText } from './utils/downloadNotes';
import { analyzeResponseForNotes, createManualNote } from './utils/noteExtractor';
import { NoteEntry, NoteType } from './types';
import { HelpCircle, Download, DoorOpen } from 'lucide-react';

export default function App() {
  const [notes, setNotes] = useState<NoteEntry[]>([]);

  // Trigger callback when complete turn text accumulates
  const handleDrishtiResponse = (text: string) => {
    const note = analyzeResponseForNotes(text);
    if (note) {
      setNotes((prev) => [note, ...prev]);
    }
  };

  const {
    status,
    isMuted,
    isScreenSharing,
    lastResponse,
    startSession,
    endSession,
    toggleMute,
    toggleScreenShare
  } = useGeminiSession(handleDrishtiResponse);

  // Dialog status state to verify downloading before session termination
  const [showExitDialog, setShowExitDialog] = useState(false);

  const handleEndSessionClick = () => {
    if (notes.length > 0) {
      setShowExitDialog(true);
    } else {
      endSession();
    }
  };

  const confirmExitWithDownload = () => {
    downloadNotesAsText(notes);
    setNotes([]);
    endSession();
    setShowExitDialog(false);
  };

  const confirmExitWithoutDownload = () => {
    setNotes([]);
    endSession();
    setShowExitDialog(false);
  };

  const handleAddManualNote = (text: string, type: NoteType) => {
    const note = createManualNote(text, type);
    setNotes((prev) => [note, ...prev]);
  };

  const handleSaveLastAI = () => {
    if (lastResponse) {
      const note = createManualNote(lastResponse, 'insight');
      setNotes((prev) => [note, ...prev]);
    }
  };

  return (
    <div id="drishti_app_canvas" className="min-h-screen w-full bg-[#0A0A0A] text-slate-100 flex items-center justify-center p-4 sm:p-6 md:p-10 relative overflow-x-hidden font-sans select-none selection:bg-[#F59E0B]/30 selection:text-white">
      {/* Background orange glow radial decoration */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[400px] bg-gradient-to-b from-[#F59E0B]/[0.08] to-transparent rounded-full filter blur-[120px] pointer-events-none" />

      {/* Decorative tiny grid lines for professional engineering UI tone */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-80" />

      {/* Main Responsive Grid Layout Container */}
      <main className="w-full max-w-[1400px] mx-auto flex flex-col md:flex-row gap-6 items-stretch">
        
        {/* Drishti Card - Bigger scale on desktop */}
        <div className="flex-1 lg:flex-[1.4] flex flex-col min-h-[720px]">
          <DrishtiCard
            status={status}
            isMuted={isMuted}
            isScreenSharing={isScreenSharing}
            onStartSession={startSession}
            onEndSession={handleEndSessionClick}
            onToggleMute={toggleMute}
            onToggleScreenShare={toggleScreenShare}
            lastAIResponse={lastResponse}
          />
        </div>

        {/* Notes Report Panel */}
        <div className="flex-1 lg:flex-1 flex flex-col min-h-[500px] md:min-h-[720px]">
          <NotesPanel
            notes={notes}
            onAddManualNote={handleAddManualNote}
            onSaveLastAI={handleSaveLastAI}
            onDownloadNotes={() => downloadNotesAsText(notes)}
            lastAIResponse={lastResponse}
          />
        </div>

      </main>

      {/* Diagnostic telemetry panel at bottom right */}
      <DebugBar 
        status={status} 
        isMuted={isMuted} 
        isScreenSharing={isScreenSharing} 
      />

      {/* Glassmorphic prompt modal when closing session with elements inside */}
      {showExitDialog && (
        <div id="exit_dialog" className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-[#0F0F0F] border border-[#F59E0B]/30 rounded-[24px] w-full max-w-md p-6 sm:p-8 flex flex-col text-center relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
            {/* Ambient accent stripe on modal top */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-red-600 via-amber-500 to-amber-600"></div>
            
            <div className="mx-auto p-4 rounded-full bg-amber-500/5 border border-amber-500/20 mb-5">
              <HelpCircle className="w-8 h-8 text-amber-500 animate-[breathing_3s_ease-in-out_infinite]" />
            </div>

            <h2 className="font-sans font-bold text-xl uppercase tracking-wider text-slate-100 mb-2">
              Download notes pehle?
            </h2>
            <p className="font-sans text-sm text-slate-400 mb-6 leading-relaxed">
              You have captured <strong className="text-amber-500">{notes.length} critical marketing recommendations</strong>. Ending this session will purge current cached intelligence reports. Let's archive them first!
            </p>

            <div className="flex flex-col gap-2.5">
              <button
                onClick={confirmExitWithDownload}
                className="w-full h-12 bg-[#F59E0B] hover:bg-amber-400 text-black font-sans font-bold text-xs tracking-wider rounded-xl uppercase flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer shadow-lg"
              >
                <Download className="w-4 h-4" />
                Download Report & Exit
              </button>

              <button
                onClick={confirmExitWithoutDownload}
                className="w-full h-12 bg-white/5 border border-white/10 hover:bg-red-500/10 hover:border-red-500/30 hover:text-red-400 text-slate-300 font-sans font-bold text-xs tracking-wider rounded-xl uppercase flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer"
              >
                <DoorOpen className="w-4 h-4" />
                Discard & Purge Systems
              </button>

              <button
                onClick={() => setShowExitDialog(false)}
                className="w-full h-12 bg-transparent text-slate-500 hover:text-white font-sans text-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                Keep Analyzing
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
