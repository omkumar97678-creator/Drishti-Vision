import { useState } from 'react';
import { SessionStatus } from '../types';
import { Terminal, X, ShieldAlert, Cpu, Radio, Award } from 'lucide-react';

interface DebugBarProps {
  status: SessionStatus;
  isMuted: boolean;
  isScreenSharing: boolean;
}

export function DebugBar({ status, isMuted, isScreenSharing }: DebugBarProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Derive debug state configurations
  const getDebugConfig = () => {
    switch (status) {
      case 'OFFLINE':
        return {
          dotBg: 'bg-neutral-500',
          textColor: 'text-neutral-400',
          label: 'DRISHTI DEBUG · IDLE',
          dotClass: ''
        };
      case 'CONNECTING':
        return {
          dotBg: 'bg-yellow-500',
          textColor: 'text-yellow-400',
          label: 'DRISHTI DEBUG · NEURAL COUPLING',
          dotClass: 'animate-pulse'
        };
      case 'READY':
        return {
          dotBg: 'bg-emerald-500',
          textColor: 'text-emerald-400',
          label: 'DRISHTI DEBUG · COGNITIVE ENERGISED',
          dotClass: 'shadow-[0_0_8px_#10B981]'
        };
      case 'LISTENING':
        return {
          dotBg: 'bg-green-500',
          textColor: 'text-green-400',
          label: 'DRISHTI DEBUG · USER AUDIO CAPTURING',
          dotClass: 'animate-ping'
        };
      case 'SPEAKING':
        return {
          dotBg: 'bg-amber-500',
          textColor: 'text-amber-400',
          label: 'DRISHTI DEBUG · INTELLECT OUTSTREAMING',
          dotClass: 'animate-bounce shadow-[0_0_8px_#F59E0B]'
        };
      case 'PROCESSING':
        return {
          dotBg: 'bg-blue-500',
          textColor: 'text-blue-400',
          label: 'DRISHTI DEBUG · ANALYTICAL COMPILATION',
          dotClass: 'animate-spin'
        };
      default:
        return {
          dotBg: 'bg-neutral-500',
          textColor: 'text-neutral-400',
          label: 'DRISHTI DEBUG · IDLE',
          dotClass: ''
        };
    }
  };

  const config = getDebugConfig();

  // Simulated backend logs to enrich the overlay experience
  const getTelemetryLogs = () => {
    return [
      { t: "06:22:36", s: "SYS", m: "Booting DRISHTI OS kernel components... [OK]" },
      { t: "06:22:38", s: "NET", m: "Coupling socket bridge on Port 3000... [ACTIVE]" },
      { t: "06:22:39", s: "VOX", m: "Initializing high-frequency acoustic filter." },
      { t: "06:22:42", s: "GPU", m: "Tensor processing units online. Neural Sync prepared." },
      ...(status !== 'OFFLINE' ? [
        { t: "06:23:01", s: "INT", m: "Session start command authenticated by user." },
        { t: "06:23:02", s: "SYS", m: `Active Session Status: ${status}` },
        { t: "06:23:03", s: "VOX", m: `Microphone Mute State: ${isMuted ? "MUTED" : "UNMUTED"}` },
        { t: "06:23:04", s: "SCR", m: `Screen Sharing Stream Capture: ${isScreenSharing ? "BOUND" : "UNBOUND"}` }
      ] : [])
    ];
  };

  return (
    <>
      {/* Small floating action bar */}
      <div 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-5 right-5 z-40 bg-black/90 border border-white/8 rounded-full px-4 py-2 flex items-center gap-2 hover:bg-neutral-900/90 hover:border-amber-500/35 transition-all duration-300 cursor-pointer shadow-[0_4px_24px_rgba(0,0,0,0.6)] group"
      >
        <span className="relative flex h-1.5 w-1.5">
          <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${config.dotBg} ${config.dotClass}`}></span>
        </span>
        <span className="font-mono text-[10px] tracking-[0.15em] text-neutral-400 group-hover:text-amber-500 transition-colors uppercase leading-none">
          {config.label}
        </span>
      </div>

      {/* Debug console telemetry overlay modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-[#0D0D0D] border border-white/10 rounded-2xl w-full max-w-lg p-6 flex flex-col shadow-[0_20px_50px_rgba(0,0,0,0.9)] relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-700"></div>
            
            {/* Header */}
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-amber-500" />
                <span className="font-mono text-xs uppercase text-slate-100 tracking-widest">DRISHTI DEEP TELEMETRY LOGGER</span>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1 rounded bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Description metrics */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="bg-white/[0.02] border border-white/5 p-3 rounded-xl flex flex-col items-center">
                <Radio className="w-4 h-4 text-blue-400 mb-1" />
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Session</span>
                <span className="text-xs font-mono font-medium text-slate-200 mt-0.5">{status}</span>
              </div>
              <div className="bg-white/[0.02] border border-white/5 p-3 rounded-xl flex flex-col items-center">
                <Cpu className="w-4 h-4 text-amber-400 mb-1" />
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Acoustic</span>
                <span className="text-xs font-mono font-medium text-slate-200 mt-0.5">{isMuted ? "Muted" : "Active"}</span>
              </div>
              <div className="bg-white/[0.02] border border-white/5 p-3 rounded-xl flex flex-col items-center">
                <Award className="w-4 h-4 text-emerald-400 mb-1" />
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">Viewport</span>
                <span className="text-xs font-mono font-medium text-slate-200 mt-0.5">{isScreenSharing ? "Shared" : "None"}</span>
              </div>
            </div>

            {/* Terminal logs list */}
            <div className="bg-black/90 rounded-xl p-4 flex-1 font-mono text-[11px] leading-relaxed text-slate-400 border border-white/5 overflow-y-auto max-h-[220px]">
              {getTelemetryLogs().map((item, id) => (
                <div key={id} className="mb-2 flex gap-2">
                  <span className="text-amber-500 bg-amber-500/10 px-1 rounded text-[9px]">{item.t}</span>
                  <span className="text-blue-400">[{item.s}]</span>
                  <span className="text-slate-300 flex-1">{item.m}</span>
                </div>
              ))}
              <div className="text-amber-500/60 transition-pulse animate-pulse">
                $ Listening for local performance marketing streams... _
              </div>
            </div>

            {/* Close button */}
            <button
              onClick={() => setIsOpen(false)}
              className="mt-4 w-full bg-white/5 border border-white/10 hover:bg-white/10 text-slate-200 rounded-xl py-2.5 font-mono text-xs tracking-wider uppercase transition-all"
            >
              CLOSE CORE PORTAL
            </button>
          </div>
        </div>
      )}
    </>
  );
}
