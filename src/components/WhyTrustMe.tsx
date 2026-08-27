import React from 'react';
import { ShieldCheck, UserCheck, Sparkles, Eye, Award, HeartHandshake, LucideIcon } from 'lucide-react';
import { EXPERT_INFO } from '../data/expertData';

const iconMap: Record<string, LucideIcon> = {
  ShieldCheck,
  UserCheck,
  Sparkles,
  Eye,
  Award,
  HeartHandshake
};

export const WhyTrustMe: React.FC = () => {
  return (
    <section id="why-trust-me-section" className="py-12 md:py-16 px-4 bg-[#050505]">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
            Segurança & Transparência
          </span>
          <h2 id="why-trust-title" className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white mt-1">
            Por que confiar o seu rosto e sorriso a mim?
          </h2>
          <p className="text-sm sm:text-base text-gray-400 mt-2">
            Entendo que mexer no rosto e no sorriso exige total confiança. Por isso, meu trabalho é pautado em princípios inegociáveis:
          </p>
        </div>

        {/* 6 Trust Cards Grid */}
        <div id="trust-pillars-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {EXPERT_INFO.trustPillars.map((pillar, index) => {
            const IconComponent = iconMap[pillar.icon] || ShieldCheck;
            return (
              <div
                key={index}
                id={`trust-card-${index + 1}`}
                className="p-5 sm:p-6 rounded-2xl bg-[#111111] border border-[#222222] shadow-sm hover:border-[#D4AF37]/50 transition-all flex flex-col group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#181818] text-[#D4AF37] border border-[#282828] group-hover:border-[#D4AF37]/40 flex items-center justify-center mb-4 transition">
                  <IconComponent className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white mb-2 leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
