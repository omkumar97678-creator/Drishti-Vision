import { useEffect, useState } from 'react';
import { SessionStatus } from '../types';
import { StatusPill } from './StatusPill';
import { OrbVisualizer } from './OrbVisualizer';
import { Play, Mic, MicOff, Monitor, MonitorOff, Square, Zap } from 'lucide-react';

interface DrishtiCardProps {
  status: SessionStatus;
  isMuted: boolean;
  isScreenSharing: boolean;
  onStartSession: () => void;
  onEndSession: () => void;
  onToggleMute: () => void;
  onToggleScreenShare: () => void;
  lastAIResponse?: string;
}

export function DrishtiCard({
  status,
  isMuted,
  isScreenSharing,
  onStartSession,
  onEndSession,
  onToggleMute,
  onToggleScreenShare,
  lastAIResponse
}: DrishtiCardProps) {
  const [clockTime, setClockTime] = useState<string>('00:00:00');

  // Real-time footer clock updating every second
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hrs = String(now.getHours()).padStart(2, '0');
      const mins = String(now.getMinutes()).padStart(2, '0');
      const secs = String(now.getSeconds()).padStart(2, '0');
      setClockTime(`${hrs}:${mins}:${secs}`);
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Determine user instructions text below orb
  const getInstructions = () => {
    switch (status) {
      case 'OFFLINE':
        return 'Click below to start your session with Drishti';
      case 'CONNECTING':
        return 'Establishing quantum telemetry channel...';
      case 'READY':
        return 'Ready. Speak clearly to outline your ad campaigns.';
      case 'LISTENING':
        return 'Ambient channels listening for voice data...';
      case 'SPEAKING':
        return 'Drishti: streaming core optimization advice...';
      case 'PROCESSING':
        return 'Correlating CAC overlays and compiling results...';
      default:
        return 'Click below to start your session with Drishti';
    }
  };

  return (
    <div 
      id="drishti_card_root" 
      className="flex flex-col flex-[1.4] bg-white/[0.025] backdrop-blur-[24px] border border-white/6 rounded-[32px] p-6 sm:p-10 shadow-[0_8px_60px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.05)] text-slate-100 min-h-[720px] justify-between relative overflow-hidden group hover:border-[#F59E0B]/20 transition-all duration-500"
    >
      {/* Absolute top glowing backdrop ambient effect */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[350px] h-[150px] bg-amber-500/5 blur-[80px] rounded-full pointer-events-none" />

      {/* 1. HEADER SECTION */}
      <div className="flex flex-col items-center">
        <div className="flex items-center gap-3">
          <h1 className="font-sans font-extrabold text-[#F8FAFC] tracking-[-0.02em] text-4xl sm:text-[48px] uppercase">
            Drishti
          </h1>
          <span className="font-sans font-normal italic text-[#F59E0B] text-4xl sm:text-[48px] lowercase">
            vision
          </span>
        </div>
        <p className="font-mono text-[11px] tracking-[0.3em] text-[#F8FAFC]/40 uppercase mt-3 text-center">
          AI PERFORMANCE MARKETING CO-PILOT
        </p>
      </div>

      {/* 2. STATUS PILL */}
      <div className="flex justify-center mt-6">
        <StatusPill status={status} />
      </div>

      {/* 3. CENTER ORB VISUALIZER */}
      <div className="my-1 flex-1 flex items-center justify-center">
        <OrbVisualizer status={status} />
      </div>

      {/* Dynamic Voice Output Bar when talking */}
      {status !== 'OFFLINE' && lastAIResponse && (
        <div className="w-full max-w-sm mx-auto mb-6 p-4 rounded-xl bg-amber-500/5 border border-amber-500/10 backdrop-blur-sm animate-[fadeInUp_0.4s_ease-out] text-center">
          <span className="font-mono text-[9px] text-amber-500 uppercase tracking-widest block mb-1">Drishti AudioStream</span>
          <p className="font-sans text-xs text-slate-300 leading-relaxed italic">
            "{lastAIResponse}"
          </p>
        </div>
      )}

      {/* 4. INSTRUCTION TEXT */}
      <div className="text-center font-sans text-sm text-[#F8FAFC]/50 mb-6 px-4">
        {getInstructions()}
      </div>

      {/* 5. PRIMARY ACTION BUTTON / CONTROLS ROW */}
      <div className="w-full px-2 sm:px-[40px] mb-8">
        {status === 'OFFLINE' ? (
          <button
            onClick={onStartSession}
            id="start_session_btn"
            className="w-full h-16 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black font-sans font-bold text-sm tracking-[0.2em] uppercase flex items-center justify-center gap-3 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-1 active:translate-y-0 cursor-pointer shadow-[0_8px_32px_rgba(245,158,11,0.3),inset_0_1px_0_rgba(255,255,255,0.25)] hover:shadow-[0_12px_40px_rgba(245,158,11,0.5)] animate-[glow-pulse_3s_ease-in-out_infinite]"
          >
            <Play className="w-4 h-4 text-black fill-current" />
            START NEURAL SYNC
          </button>
        ) : (
          <div className="flex gap-3 justify-center w-full">
            {/* MIC toggling */}
            <button
              onClick={onToggleMute}
              id="mic_toggle_btn"
              className={`flex-1 flex flex-col justify-center items-center gap-1.5 h-16 rounded-xl border transition-all duration-300 backdrop-blur-sm cursor-pointer ${
                isMuted 
                  ? 'border-red-500/20 bg-red-500/5 text-red-400 hover:border-red-500/40' 
                  : 'border-white/8 bg-white/2 hover:border-[#F59E0B]/20 hover:text-[#F59E0B]'
              }`}
            >
              {isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              <span className="font-mono text-[9px] tracking-[0.15em] font-semibold uppercase">
                {isMuted ? 'UNMUTE MIC' : 'MIC ACTIVE'}
              </span>
            </button>

            {/* Screenshare toggling */}
            <button
              onClick={onToggleScreenShare}
              id="screenshare_toggle_btn"
              className={`flex-1 flex flex-col justify-center items-center gap-1.5 h-16 rounded-xl border transition-all duration-300 backdrop-blur-sm cursor-pointer ${
                isScreenSharing 
                  ? 'border-amber-500 bg-amber-500/10 text-[#F59E0B]' 
                  : 'border-white/8 bg-white/2 hover:border-[#F59E0B]/20 hover:text-[#F59E0B]'
              }`}
            >
              {isScreenSharing ? <MonitorOff className="w-4 h-4" /> : <Monitor className="w-4 h-4" />}
              <span className="font-mono text-[9px] tracking-[0.15em] font-semibold uppercase">
                {isScreenSharing ? 'STOP SHARE' : 'SHARE VIEW'}
              </span>
            </button>

            {/* End Session */}
            <button
              onClick={onEndSession}
              id="end_session_btn"
              className="flex-1 flex flex-col justify-center items-center gap-1.5 h-16 rounded-xl border border-red-500/30 bg-red-500/10 text-red-500 hover:bg-red-500/20 hover:border-red-500/50 hover:text-red-400 transition-all duration-300 backdrop-blur-sm cursor-pointer"
            >
              <Square className="w-4 h-4 fill-current" />
              <span className="font-mono text-[9px] tracking-[0.15em] font-semibold uppercase">
                END SYNC
              </span>
            </button>
          </div>
        )}
      </div>

      {/* 6. FOOTER */}
      <div className="flex row items-center justify-between pt-6 border-t border-white/4">
        <span className="font-mono text-[11px] text-[#F8FAFC]/30 tracking-[0.2em] uppercase">
          DRISHTI OS v1.0
        </span>
        <div className="flex items-center gap-2">
          <Zap className="w-3 md:w-3.5 h-3 md:h-3.5 text-amber-500 animate-pulse fill-current" />
          <span className="font-mono text-[11px] text-[#F8FAFC]/40 tracking-widest">
            {clockTime}
          </span>
        </div>
      </div>
    </div>
  );
}
