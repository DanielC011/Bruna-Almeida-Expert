import React from 'react';
import { CheckCircle2, Heart, Award, Sparkles } from 'lucide-react';
import { EXPERT_INFO } from '../data/expertData';

export const AboutExpert: React.FC = () => {
  return (
    <section id="about-expert-section" className="py-12 md:py-16 bg-[#0D0D0D] border-y border-[#1F1F1F] px-4">
      <div className="max-w-3xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center md:text-left mb-8">
          <span className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-semibold">
            Autoridade & Cuidado Humano
          </span>
          <h2 id="about-title" className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white mt-1">
            Muito prazer, sou a Dra. Bruna Almeida
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Expert Photo in Clinic */}
          <div className="md:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[280px] md:max-w-none aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border-2 border-[#D4AF37]/40 bg-[#141414]">
              <img
                id="about-expert-photo"
                src={EXPERT_INFO.heroPhotos[1].url}
                alt="Dra. Bruna Almeida no consultório"
                className="w-full h-full object-cover object-center brightness-95"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent p-4 text-white">
                <p className="text-xs font-semibold tracking-wide text-white">Dra. Bruna Almeida</p>
                <p className="text-[11px] text-[#D4AF37]">Taboão da Serra - SP</p>
              </div>
            </div>
          </div>

          {/* 1st Person Copy & Bullets */}
          <div className="md:col-span-7 flex flex-col gap-4 text-gray-300">
            <p className="text-base sm:text-lg leading-relaxed text-gray-200 font-medium">
              Eu acredito que a odontologia e a harmonização facial não devem transformar você em outra pessoa, mas sim <span className="text-[#D4AF37] font-semibold underline decoration-[#D4AF37]/50 decoration-2 underline-offset-4">devolver sua segurança ao sorrir e se olhar no espelho</span>.
            </p>

            <p className="text-sm sm:text-base leading-relaxed text-gray-400">
              Aqui você não é atendido por uma equipe rotativa. Eu acompanho pessoalmente cada etapa da sua consulta — desde a análise detalhada das proporções do seu rosto até o resultado final.
            </p>

            {/* Bullets with differentials */}
            <div className="flex flex-col gap-3 mt-2">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#141414] border border-[#242424] shadow-sm hover:border-[#D4AF37]/40 transition">
                <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-white">Atendimento calmo e humanizado</h4>
                  <p className="text-xs text-gray-400 mt-0.5">Tempo dedicado exclusivamente a entender suas queixas e desejos.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#141414] border border-[#242424] shadow-sm hover:border-[#D4AF37]/40 transition">
                <Sparkles className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-white">Harmonização elegante e sutil</h4>
                  <p className="text-xs text-gray-400 mt-0.5">Respeito à sua anatomia, sem resultados artificiais ou engessados.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#141414] border border-[#242424] shadow-sm hover:border-[#D4AF37]/40 transition">
                <Award className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-white">Avaliação transparente e honesta</h4>
                  <p className="text-xs text-gray-400 mt-0.5">Indico somente o que você realmente precisa para atingir seus objetivos.</p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
