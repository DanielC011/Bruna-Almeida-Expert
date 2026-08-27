import React from 'react';
import { Calendar, Sparkles, CheckCircle2, MessageCircle, Clock } from 'lucide-react';
import { EXPERT_INFO } from '../data/expertData';
import { WhatsAppButton } from './WhatsAppButton';

export const FinalCTA: React.FC = () => {
  return (
    <section id="final-cta-section" className="py-14 md:py-20 px-4 bg-gradient-to-b from-[#050505] via-[#0E0E0E] to-[#141414] relative overflow-hidden border-t border-[#1F1F1F]">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-80 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-2xl mx-auto text-center relative z-10">
        
        {/* Scarcity / Direct Callout */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#161616] border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest mb-5 shadow-lg">
          <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Agenda Aberta para Novos Pacientes</span>
        </div>

        {/* Strong Final Headline */}
        <h2 id="final-cta-headline" className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-white leading-tight mb-4">
          Dê o primeiro passo para o sorriso e rosto dos seus sonhos.
        </h2>

        {/* Reinforcement */}
        <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-lg mx-auto mb-6">
          Venha tomar um café comigo em Taboão da Serra e descubra o que um planejamento feito sob medida pode fazer pela sua autoestima.
        </p>

        {/* Highlights Checklist */}
        <div className="inline-flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-xs sm:text-sm text-gray-300 font-medium mb-8">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
            <span>1ª Consulta 100% Gratuita</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
            <span>Sem compromisso</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
            <span>Atendimento com a Dra. Bruna</span>
          </div>
        </div>

        {/* Big WhatsApp CTA Button */}
        <WhatsAppButton
          id="final-cta-whatsapp-btn"
          text="Agendar primeira consulta gratuita no WhatsApp"
          subtext="Clique agora • Atendimento rápido"
          size="lg"
          fullWidth={true}
        />

      </div>
    </section>
  );
};
