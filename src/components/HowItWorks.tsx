import React from 'react';
import { ArrowRight, Gift, CalendarCheck, Stethoscope, MessageSquare } from 'lucide-react';
import { EXPERT_INFO } from '../data/expertData';

export const HowItWorks: React.FC = () => {
  const stepIcons = [MessageSquare, CalendarCheck, Stethoscope];

  return (
    <section id="how-it-works-section" className="py-12 md:py-16 px-4 bg-[#050505]">
      <div className="max-w-3xl mx-auto">
        
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#141414] border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest mb-2.5">
            <Gift className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>100% Gratuita e Sem Compromisso</span>
          </div>
          <h2 id="how-it-works-title" className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white">
            Como funciona a sua primeira consulta?
          </h2>
          <p className="text-sm sm:text-base text-gray-400 mt-2">
            Um processo simples, rápido e transparente para você se sentir segura desde o primeiro instante.
          </p>
        </div>

        {/* 3 Steps Vertical / Stack */}
        <div id="steps-container" className="flex flex-col gap-4 sm:gap-6 relative">
          {EXPERT_INFO.steps.map((item, index) => {
            const Icon = stepIcons[index] || MessageSquare;
            return (
              <div
                key={index}
                id={`step-card-${index + 1}`}
                className="relative bg-[#111111] rounded-2xl p-5 sm:p-6 border border-[#222222] shadow-sm hover:border-[#D4AF37]/50 transition flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6"
              >
                {/* Step Number & Icon Badge */}
                <div className="flex items-center gap-3 shrink-0">
                  <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#B89326] text-[#050505] font-serif font-bold text-xl flex items-center justify-center shadow-lg">
                    {item.number}
                  </span>
                  <div className="sm:hidden flex items-center gap-1.5 bg-[#181818] text-[#D4AF37] px-2.5 py-1 rounded-full text-xs font-bold border border-[#2A2A2A]">
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.step}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {/* Status Pill on Desktop */}
                <div className="shrink-0 self-start sm:self-center">
                  <span className="inline-block bg-[#161616] text-[#D4AF37] border border-[#D4AF37]/30 text-[11px] font-semibold px-3.5 py-1 rounded-full whitespace-nowrap">
                    {item.tag}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Reassurance Callout Box */}
        <div className="mt-8 p-4 sm:p-5 rounded-2xl bg-[#111111] border border-[#242424] text-center flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-left">
            <h4 className="text-sm font-bold text-white">Zero pressão de vendas</h4>
            <p className="text-xs text-gray-400">Se você decidir não fazer nenhum procedimento, não tem problema nenhum. O importante é você ter clareza.</p>
          </div>
          <span className="shrink-0 inline-flex items-center text-xs font-bold text-[#050505] bg-[#D4AF37] px-3.5 py-2 rounded-xl shadow-sm">
            Avaliação de Cortesia
          </span>
        </div>

      </div>
    </section>
  );
};
