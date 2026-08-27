import React from 'react';
import { MessageCircle } from 'lucide-react';
import { EXPERT_INFO } from '../data/expertData';

interface WhatsAppButtonProps {
  id?: string;
  text?: string;
  subtext?: string;
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  className?: string;
  pulse?: boolean;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  id = "whatsapp-cta-button",
  text = "Agendar primeira consulta gratuita no WhatsApp",
  subtext = "Resposta rápida • Sem compromisso",
  size = "lg",
  fullWidth = true,
  className = "",
  pulse = true
}) => {
  const sizeClasses = {
    sm: "py-3 px-5 text-sm",
    md: "py-3.5 px-6 text-base",
    lg: "py-4 px-7 text-base sm:text-lg"
  };

  return (
    <div className={`flex flex-col items-center ${fullWidth ? 'w-full' : ''} ${className}`}>
      <a
        id={id}
        href={EXPERT_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`group relative flex items-center justify-center gap-3 bg-[#D4AF37] hover:bg-[#C4A02D] text-[#050505] font-bold rounded-2xl shadow-[0_10px_30px_rgba(212,175,55,0.25)] hover:shadow-[0_14px_40px_rgba(212,175,55,0.4)] transition-all duration-300 transform active:scale-98 cursor-pointer ${fullWidth ? 'w-full max-w-md sm:max-w-lg' : ''} ${sizeClasses[size]} ${pulse ? 'animate-gold-pulse' : ''}`}
      >
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-black/15 group-hover:bg-black/25 transition-colors">
          <MessageCircle className="w-5 h-5 fill-[#050505] stroke-[#050505]" />
        </div>
        <span className="text-center font-bold tracking-wide uppercase text-xs sm:text-sm">
          {text}
        </span>
      </a>

      {subtext && (
        <div className="flex items-center gap-2 mt-2.5 text-xs text-[#9CA3AF] font-medium tracking-wide">
          <span className="w-2 h-2 rounded-full bg-[#D4AF37] inline-block animate-ping" />
          <span>{subtext}</span>
        </div>
      )}
    </div>
  );
};
