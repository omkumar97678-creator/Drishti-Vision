import { SessionStatus } from '../types';

interface StatusPillProps {
  status: SessionStatus;
}

export function StatusPill({ status }: StatusPillProps) {
  // Setup color configurations
  const getStatusConfig = () => {
    switch (status) {
      case 'OFFLINE':
        return {
          dotBg: 'bg-[#6B7280]',
          dotClass: '',
          textColor: 'text-gray-500',
          label: 'OFFLINE'
        };
      case 'CONNECTING':
        return {
          dotBg: 'bg-[#EAB308]',
          dotClass: 'animate-pulse',
          textColor: 'text-yellow-500',
          label: 'CONNECTING'
        };
      case 'READY':
        return {
          dotBg: 'bg-[#22C55E]',
          dotClass: 'shadow-[0_0_10px_#22C55E]',
          textColor: 'text-green-500',
          label: 'READY'
        };
      case 'LISTENING':
        return {
          dotBg: 'bg-[#22C55E]',
          dotClass: 'animate-pulse shadow-[0_0_12px_#22C55E]',
          textColor: 'text-green-500 font-semibold',
          label: 'LISTENING'
        };
      case 'SPEAKING':
        return {
          dotBg: 'bg-[#F59E0B]',
          dotClass: 'animate-bounce shadow-[0_0_15px_#F59E0B]',
          textColor: 'text-amber-500 font-semibold',
          label: 'SPEAKING'
        };
      case 'PROCESSING':
        return {
          dotBg: 'bg-[#3B82F6]',
          dotClass: 'animate-ping',
          textColor: 'text-blue-500',
          label: 'PROCESSING'
        };
      default:
        return {
          dotBg: 'bg-gray-500',
          dotClass: '',
          textColor: 'text-gray-500',
          label: 'IDLE'
        };
    }
  };

  const config = getStatusConfig();

  return (
    <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/3 border border-white/8 backdrop-blur-md transition-all duration-300">
      <span className="relative flex h-2 w-2">
        {status === 'LISTENING' && (
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
        )}
        {status === 'SPEAKING' && (
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
        )}
        <span className={`relative inline-flex rounded-full h-2 w-2 ${config.dotBg} ${config.dotClass}`}></span>
      </span>
      <span className={`font-mono text-[11px] tracking-[0.2em] uppercase leading-none ${config.textColor}`}>
        {config.label}
      </span>
    </div>
  );
}
