import React from 'react';
import { HelpCircle, Clock, Shield } from 'lucide-react';
import { WhatsAppButton } from './WhatsAppButton';

export const IntermediateCTA: React.FC = () => {
  return (
    <section id="intermediate-cta-section" className="py-12 md:py-14 bg-gradient-to-br from-[#141414] via-[#0D0D0D] to-[#050505] text-white px-4 relative overflow-hidden border-y border-[#222222]">
      {/* Decorative subtle ambient lights */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-2xl mx-auto text-center relative z-10">
        
        {/* Objection breaker badge */}
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#181818] text-[#D4AF37] text-xs font-semibold uppercase tracking-widest mb-4 border border-[#D4AF37]/30 backdrop-blur-xs">
          <HelpCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>Não sabe por onde começar?</span>
        </div>

        <h2 id="intermediate-cta-title" className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white leading-tight mb-3">
          Tem dúvidas ou receio de ficar artificial?
        </h2>

        <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-lg mx-auto mb-6">
          É exatamente para isso que serve a nossa <span className="text-[#D4AF37] font-semibold">primeira consulta gratuita</span>. Vamos conversar sem pressa, tirar todas as suas dúvidas e entender o que você realmente quer realçar, sem nenhuma obrigação de fechar nada.
        </p>

        {/* Benefits strip */}
        <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-gray-300 mb-7">
          <div className="flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Resposta em poucos minutos</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Sem compromisso financeiro</span>
          </div>
        </div>

        {/* WhatsApp CTA */}
        <WhatsAppButton
          id="intermediate-whatsapp-btn"
          text="Tirar dúvidas e agendar consulta gratuita"
          subtext="Clique para falar direto com a Dra. Bruna no WhatsApp"
          size="lg"
          fullWidth={true}
        />

      </div>
    </section>
  );
};
