import { MailOpen, Gift } from 'lucide-react';
import MovingOrnaments from './MovingOrnaments';

interface CoverProps {
  recipientName: string;
  onOpen: () => void;
  backgroundImgUrl: string;
}

export default function Cover({ recipientName, onOpen, backgroundImgUrl }: CoverProps) {
  return (
    <div className="min-h-screen w-full relative flex flex-col items-center justify-between py-12 px-6 overflow-hidden bg-brand-pink-soft text-center select-none">
      {/* Moving gold ornaments and sparkles */}
      <MovingOrnaments />

      {/* Decorative full size premium background with gold frames and jasmine */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-25 filter blur-[0.5px] scale-102 transition-opacity" 
        style={{ backgroundImage: `url(${backgroundImgUrl})` }}
      ></div>

      {/* Elegant Golden Border Frame on the Screen */}
      <div className="absolute inset-4 border border-brand-gold/40 rounded-3xl pointer-events-none z-20">
        {/* Golden corner designs */}
        <div className="absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-brand-gold/60"></div>
        <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-brand-gold/60"></div>
        <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-brand-gold/60"></div>
        <div className="absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-brand-gold/60"></div>
      </div>

      {/* Header Info */}
      <div className="relative z-10 mt-6 space-y-2">
        <span className="text-[11px] font-bold tracking-[0.3em] text-brand-gold-dark uppercase block hover:tracking-[0.35em] transition-all">
          The Wedding of
        </span>
        <div className="w-16 h-[1.5px] bg-brand-gold mx-auto my-3"></div>
      </div>

      {/* Mempelai Main Typography */}
      <div className="relative z-10 my-auto py-6 space-y-4">
        {/* Groom & Bride Script Names */}
        <h1 className="font-script text-6xl md:text-7xl text-brand-pink-dark drop-shadow-sm select-none">
          Rian & Elly
        </h1>
        
        <p className="text-[11px] font-semibold text-gray-500 font-mono tracking-widest uppercase">
          Kamis, 23 Juli 2026
        </p>
      </div>

      {/* Guest Recipient Card */}
      <div className="relative z-10 w-full max-w-sm bg-white/80 backdrop-blur-md border border-brand-gold/20 rounded-3xl p-6 shadow-md mb-8 space-y-4">
        <p className="text-[10px] font-semibold tracking-widest text-gray-400 uppercase font-sans">
          KEPADA YTH. BAPAK/IBU/SAUDARA/I:
        </p>
        
        {/* Render Recipient Name */}
        <div className="py-2.5 px-4 bg-brand-pink-soft/80 border border-brand-pink/10 rounded-2xl inline-block max-w-[90%] truncate">
          <h2 className="font-serif text-xl font-bold text-gray-800 tracking-tight leading-tight">
            {recipientName || 'Tamu Undangan'}
          </h2>
        </div>

        <p className="text-[9px] text-gray-400 italic leading-relaxed">
          *Mohon maaf apabila ada kesalahan pada penulisan nama dan gelar.
        </p>

        {/* Buka Undangan Action Container */}
        <div className="pt-2">
          <button
            id="btn-buka-undangan"
            onClick={onOpen}
            className="w-full bg-gradient-to-r from-brand-pink-dark to-brand-pink border-b-4 border-brand-pink-dark hover:brightness-105 active:border-b-0 active:translate-y-[4px] text-white py-3 px-6 rounded-2xl text-xs font-bold tracking-widest uppercase transition-all duration-150 shadow-md flex items-center justify-center space-x-2 cursor-pointer select-none"
          >
            <MailOpen className="w-4 h-4 animate-pulse" />
            <span>Buka Undangan</span>
          </button>
        </div>
      </div>

      {/* Elegant Footer Details */}
      <div className="relative z-10 text-[9px] text-gray-400 font-mono mt-2 tracking-wider">
        <span>© 2026 Rian & Elly wedding. All rights reserved.</span>
      </div>
    </div>
  );
}
