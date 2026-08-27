import React, { useState, useEffect } from 'react';
import { MessageCircle, Sparkles } from 'lucide-react';
import { EXPERT_INFO } from '../data/expertData';

export const StickyMobileCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show after scrolling past the first 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <div
      id="sticky-mobile-cta"
      className="fixed bottom-0 inset-x-0 z-40 p-3 bg-[#0D0D0D]/95 backdrop-blur-xl border-t border-[#222222] shadow-[0_-5px_25px_rgba(0,0,0,0.8)] md:hidden transition-transform duration-300 transform translate-y-0"
    >
      <div className="flex items-center justify-between gap-2.5 max-w-md mx-auto">
        <div className="flex flex-col">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#D4AF37] flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#D4AF37]" />
            1ª Consulta Gratuita
          </span>
          <span className="text-xs font-semibold text-white">
            Dra. Bruna Almeida
          </span>
        </div>

        <a
          id="sticky-whatsapp-btn"
          href={EXPERT_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 max-w-[210px] flex items-center justify-center gap-2 bg-[#D4AF37] hover:bg-[#C4A02D] text-[#050505] font-bold text-xs py-3 px-4 rounded-xl shadow-[0_4px_15px_rgba(212,175,55,0.3)] transition active:scale-95 animate-gold-pulse whitespace-nowrap uppercase tracking-tight"
        >
          <MessageCircle className="w-4 h-4 fill-[#050505] shrink-0" />
          <span>Agendar no WhatsApp</span>
        </a>
      </div>
    </div>
  );
};
