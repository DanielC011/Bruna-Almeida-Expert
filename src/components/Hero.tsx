import React from 'react';
import { Sparkles, Star, ShieldCheck, MapPin } from 'lucide-react';
import { EXPERT_INFO } from '../data/expertData';
import { WhatsAppButton } from './WhatsAppButton';

export const Hero: React.FC = () => {
  return (
    <section id="hero-section" className="relative pt-6 pb-12 md:pt-10 md:pb-16 px-4 overflow-hidden bg-[#050505]">
      {/* Subtle Gold/Dark Radiant Glow Accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-gradient-to-b from-[#D4AF37]/15 via-[#050505]/30 to-transparent -z-10 blur-3xl pointer-events-none" />

      <div className="max-w-2xl mx-auto flex flex-col items-center text-center">
        
        {/* Top Badge: Exclusive First Free Consultation */}
        <div 
          id="hero-badge"
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#121212] border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest mb-6 shadow-[0_4px_20px_rgba(0,0,0,0.5)]"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Primeira Consulta de Avaliação Gratuita</span>
        </div>

        {/* Big Expert Portrait - Central Attention */}
        <div id="hero-expert-photo-container" className="relative mb-6 group">
          <div className="relative w-56 h-56 sm:w-68 sm:h-68 md:w-76 md:h-76 mx-auto rounded-3xl overflow-hidden shadow-2xl border-2 border-[#D4AF37]/60 bg-[#111] ring-1 ring-[#D4AF37]/20">
            <img
              id="hero-expert-image"
              src={EXPERT_INFO.heroPhotos[0].url}
              alt={EXPERT_INFO.heroPhotos[0].alt}
              className="w-full h-full object-cover object-top transition duration-500 group-hover:scale-105 brightness-95 contrast-105"
              referrerPolicy="no-referrer"
              loading="eager"
            />
            {/* Subtle dark vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/60 via-transparent to-transparent pointer-events-none" />
          </div>

          {/* Floating Trust Pill On Photo */}
          <div 
            id="hero-floating-pill" 
            className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 bg-[#0D0D0D]/95 backdrop-blur-md px-4 py-1.5 rounded-full shadow-xl border border-[#262626] flex items-center gap-2 text-xs font-medium text-gray-200 whitespace-nowrap"
          >
            <div className="flex text-[#D4AF37]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 fill-[#D4AF37]" />
              ))}
            </div>
            <span className="font-semibold text-white">Atendimento Exclusivo</span>
          </div>
        </div>

        {/* 1st Person Headline */}
        <h1 
          id="hero-headline" 
          className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white leading-tight md:leading-tight tracking-tight mt-4 mb-4"
        >
          Eu sou <span className="text-[#D4AF37] italic">Bruna Almeida</span>, especialista em realçar sua beleza natural em Taboão da Serra.
        </h1>

        {/* Subheadline (Benefit & Security Oriented) */}
        <p 
          id="hero-subheadline" 
          className="text-base sm:text-lg text-gray-400 leading-relaxed max-w-lg mb-8"
        >
          Tratamentos faciais e odontológicos planejados com calma, honestidade e precisão. Sem exageros, com foco no que realmente harmoniza o seu rosto.
        </p>

        {/* Main CTA Button */}
        <WhatsAppButton
          id="hero-cta-button"
          text="Agendar primeira consulta gratuita no WhatsApp"
          subtext="Resposta rápida • Sem compromisso"
          size="lg"
          fullWidth={true}
        />

        {/* Quick Micro-Reassurances */}
        <div id="hero-badges-row" className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-4 mt-8 w-full max-w-lg text-left">
          <div className="flex items-center gap-2 p-3 rounded-xl bg-[#111111] border border-[#222222] shadow-sm">
            <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span className="text-xs text-gray-300 font-medium leading-tight">Avaliação 100% individual</span>
          </div>
          <div className="flex items-center gap-2 p-3 rounded-xl bg-[#111111] border border-[#222222] shadow-sm">
            <Sparkles className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span className="text-xs text-gray-300 font-medium leading-tight">Harmonização sutil</span>
          </div>
          <div className="col-span-2 sm:col-span-1 flex items-center justify-center sm:justify-start gap-2 p-3 rounded-xl bg-[#111111] border border-[#222222] shadow-sm">
            <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span className="text-xs text-gray-300 font-medium leading-tight">Taboão da Serra - SP</span>
          </div>
        </div>

      </div>
    </section>
  );
};
