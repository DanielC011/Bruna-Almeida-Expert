import React from 'react';
import { MapPin, MessageCircle } from 'lucide-react';
import { EXPERT_INFO } from '../data/expertData';

export const Header: React.FC = () => {
  return (
    <header id="main-header" className="sticky top-0 z-40 bg-[#050505]/90 backdrop-blur-md border-b border-[#1A1A1A]">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Expert Branding */}
        <div className="flex flex-col">
          <span className="font-serif text-lg md:text-xl font-bold tracking-tight text-white">
            {EXPERT_INFO.title}
          </span>
          <div className="flex items-center gap-1 text-[11px] md:text-xs text-[#9CA3AF]">
            <MapPin className="w-3 h-3 text-[#D4AF37]" />
            <span>Taboão da Serra • SP</span>
          </div>
        </div>

        {/* Quick WhatsApp Link in Header */}
        <a
          id="header-whatsapp-btn"
          href={EXPERT_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 bg-[#121212] hover:bg-[#1A1A1A] text-[#D4AF37] font-semibold text-xs md:text-sm px-3.5 py-2 rounded-full border border-[#D4AF37]/40 transition active:scale-95 shadow-sm"
        >
          <MessageCircle className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37]" />
          <span className="hidden xs:inline font-medium">WhatsApp Direto</span>
          <span className="xs:hidden">WhatsApp</span>
        </a>
      </div>
    </header>
  );
};
