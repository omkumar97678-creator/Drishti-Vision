import { SessionStatus } from '../types';

interface OrbVisualizerProps {
  status: SessionStatus;
}

export function OrbVisualizer({ status }: OrbVisualizerProps) {
  // Determine dynamic ring styling and animation classes
  const getRingClasses = () => {
    switch (status) {
      case 'OFFLINE':
        return {
          ring1: 'animate-[breathing_4s_ease-in-out_infinite]',
          ring2: 'animate-[breathing_4s_ease-in-out_infinite_0.5s]',
          ring3: 'animate-[breathing_4s_ease-in-out_infinite_1s]',
          ring4: 'animate-[breathing_4s_ease-in-out_infinite_1.5s]',
          orbClass: 'animate-[breathing_4s_ease-in-out_infinite]',
        };
      case 'CONNECTING':
        return {
          ring1: 'animate-pulse opacity-20 border-yellow-500/20',
          ring2: 'animate-pulse opacity-40 border-yellow-500/30',
          ring3: 'animate-pulse opacity-60 border-yellow-500/40',
          ring4: 'animate-pulse opacity-80 border-yellow-500/50',
          orbClass: 'animate-pulse scale-95 duration-500',
        };
      case 'READY':
        return {
          ring1: 'opacity-50 border-emerald-500/10',
          ring2: 'opacity-60 border-emerald-500/15',
          ring3: 'opacity-70 border-emerald-500/20',
          ring4: 'opacity-80 border-emerald-500/30 border-2',
          orbClass: 'animate-[breathing_6s_ease-in-out_infinite]',
        };
      case 'LISTENING':
        return {
          // Sequential outward ripple
          ring1: 'animate-[ripple_2s_ease-out_infinite]',
          ring2: 'animate-[ripple_2s_ease-out_infinite_0.4s]',
          ring3: 'animate-[ripple_2s_ease-out_infinite_0.8s]',
          ring4: 'animate-[ripple_2s_ease-out_infinite_1.2s]',
          orbClass: 'animate-[pulse-fast_1s_ease-in-out_infinite] scale-102 shadow-[0_0_100px_rgba(34,197,94,0.6)]',
        };
      case 'SPEAKING':
        return {
          ring1: 'animate-[ripple_1.2s_ease-out_infinite] border-amber-500/30 scale-110',
          ring2: 'animate-[ripple_1.2s_ease-out_infinite_0.3s] border-amber-500/40 scale-110',
          ring3: 'animate-[ripple_1.2s_ease-out_infinite_0.6s] border-amber-500/50 scale-110',
          ring4: 'animate-[ripple_1.2s_ease-out_infinite_0.9s] border-amber-500/60 scale-110 border-2',
          orbClass: 'animate-[pulse-intense_0.6s_ease-in-out_infinite]',
        };
      case 'PROCESSING':
        return {
          ring1: 'animate-[spin_8s_linear_infinite] border-dashed border-blue-500/30',
          ring2: 'animate-[spin_12s_linear_infinite_reverse] border-dashed border-blue-500/40',
          ring3: 'opacity-70 border-blue-500/30',
          ring4: 'opacity-90 border-blue-500/50',
          orbClass: 'shadow-[0_0_80px_rgba(59,130,246,0.6)] scale-100',
        };
      default:
        return {
          ring1: '',
          ring2: '',
          ring3: '',
          ring4: '',
          orbClass: '',
        };
    }
  };

  const anims = getRingClasses();

  // Set the source of light gradient based on active status
  const getOrbGradient = () => {
    switch (status) {
      case 'OFFLINE':
        return 'bg-gradient-to-br from-amber-400/80 via-amber-600 to-amber-900';
      case 'CONNECTING':
        return 'bg-gradient-to-br from-yellow-300 via-yellow-500 to-amber-700';
      case 'READY':
      case 'LISTENING':
        return 'bg-gradient-to-br from-emerald-300 via-emerald-500 to-green-800';
      case 'SPEAKING':
        return 'bg-gradient-to-br from-amber-300 via-amber-500 to-amber-800';
      case 'PROCESSING':
        return 'bg-gradient-to-br from-blue-300 via-blue-500 to-indigo-800';
      default:
        return 'bg-gradient-to-br from-amber-300 to-amber-700';
    }
  };

  const getOrbShadow = () => {
    switch (status) {
      case 'OFFLINE':
        return 'shadow-[0_0_60px_rgba(245,158,11,0.2),inset_0_-8px_20px_rgba(180,83,9,0.3)]';
      case 'CONNECTING':
        return 'shadow-[0_0_70px_rgba(234,179,8,0.4),inset_0_-8px_20px_rgba(161,98,7,0.3)]';
      case 'READY':
        return 'shadow-[0_0_80px_rgba(34,197,94,0.4),inset_0_-8px_20px_rgba(21,128,61,0.3)]';
      case 'LISTENING':
        return 'shadow-[0_0_100px_rgba(34,197,94,0.7),_0_0_40px_rgba(34,197,94,0.5),inset_0_-8px_20px_rgba(21,128,61,0.4)]';
      case 'SPEAKING':
        return 'shadow-[0_0_120px_rgba(245,158,11,0.8),_0_0_50px_rgba(245,158,11,0.6),inset_0_-8px_20px_rgba(180,83,9,0.5)]';
      case 'PROCESSING':
        return 'shadow-[0_0_90px_rgba(59,130,246,0.6),_0_0_30px_rgba(59,130,246,0.4),inset_0_-8px_20px_rgba(29,78,216,0.4)]';
      default:
        return 'shadow-[0_0_80px_rgba(245,158,11,0.5)]';
    }
  };

  return (
    <div className="relative w-[320px] h-[320px] my-[60px] mx-auto flex items-center justify-center">
      {/* LAYER 1: 4 Concentric Rings */}
      {/* Ring 1 - 280px */}
      <div 
        className={`absolute w-[280px] h-[280px] rounded-full border border-amber-500/8 transition-all duration-700 ${anims.ring1}`} 
      />

      {/* Ring 2 - 220px */}
      <div 
        className={`absolute w-[220px] h-[220px] rounded-full border border-amber-500/12 transition-all duration-700 ${anims.ring2}`} 
      />

      {/* Ring 3 - 160px */}
      <div 
        className={`absolute w-[160px] h-[160px] rounded-full border border-amber-500/18 transition-all duration-700 ${anims.ring3}`} 
      />

      {/* Ring 4 - 110px */}
      <div 
        className={`absolute w-[110px] h-[110px] rounded-full border border-amber-500/25 transition-all duration-700 ${anims.ring4}`} 
      />

      {/* LAYER 2: The Hero Orb */}
      <div 
        className={`absolute w-[70px] h-[70px] rounded-full transition-all duration-500 flex items-center justify-center ${getOrbGradient()} ${getOrbShadow()} ${anims.orbClass}`}
      >
        {/* Subtle inner glassy gloss accent for 3D realism */}
        <div className="absolute top-[10%] left-[15%] w-[40%] h-[25%] rounded-full bg-white/25 filter blur-[1px] transform rotate-[-15deg]" />
        
        {/* Dynamic micro sound frequencies when active */}
        {status === 'SPEAKING' && (
          <div className="flex gap-0.5 items-center justify-center w-full h-full opacity-65">
            <span className="w-1 h-3 bg-black/40 rounded-full animate-pulse decoration-indigo-400" />
            <span className="w-1 h-5 bg-black/40 rounded-full animate-bounce" />
            <span className="w-1 h-2 bg-black/40 rounded-full animate-pulse" />
          </div>
        )}
      </div>
    </div>
  );
}
