import React from 'react';
import { MapPin, Instagram, MessageCircle, ExternalLink, Heart } from 'lucide-react';
import { EXPERT_INFO } from '../data/expertData';

export const Footer: React.FC = () => {
  return (
    <footer id="main-footer" className="bg-[#050505] text-gray-400 pt-12 pb-24 md:pb-12 px-4 border-t border-[#1C1C1C]">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        
        {/* Expert Name & Title */}
        <span className="font-serif text-2xl font-bold text-white tracking-tight">
          {EXPERT_INFO.title}
        </span>
        <p className="text-xs sm:text-sm text-[#D4AF37] mt-1 font-medium tracking-wide">
          {EXPERT_INFO.role}
        </p>

        {/* Address with Map Link */}
        <a
          id="footer-maps-link"
          href={EXPERT_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-4 inline-flex items-center gap-2 text-xs sm:text-sm text-gray-300 hover:text-white transition max-w-md bg-[#111111] hover:bg-[#181818] px-4 py-2.5 rounded-xl border border-[#222222]"
        >
          <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 group-hover:scale-110 transition-transform" />
          <span>{EXPERT_INFO.address}</span>
          <ExternalLink className="w-3 h-3 text-gray-500 shrink-0" />
        </a>

        {/* Social / Direct Links */}
        <div className="flex items-center gap-4 mt-6">
          <a
            id="footer-instagram-link"
            href={EXPERT_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#111111] hover:bg-[#E1306C]/20 border border-[#262626] text-xs font-semibold text-gray-200 transition active:scale-95"
          >
            <Instagram className="w-4 h-4 text-[#E1306C]" />
            <span>{EXPERT_INFO.instagramHandle}</span>
          </a>

          <a
            id="footer-whatsapp-link"
            href={EXPERT_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#111111] hover:bg-[#D4AF37]/20 border border-[#262626] text-xs font-semibold text-[#D4AF37] transition active:scale-95"
          >
            <MessageCircle className="w-4 h-4 text-[#D4AF37]" />
            <span>WhatsApp Direto</span>
          </a>
        </div>

        {/* Legal / Notice */}
        <div className="w-full max-w-lg mt-8 pt-6 border-t border-[#1C1C1C] flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-500 gap-2">
          <span>© {new Date().getFullYear()} {EXPERT_INFO.title}. Todos os direitos reservados.</span>
          <span className="flex items-center gap-1">
            Taboão da Serra • SP
          </span>
        </div>

      </div>
    </footer>
  );
};
