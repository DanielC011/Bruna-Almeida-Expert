import React, { useState } from 'react';
import { MessageSquareQuote, Star, CheckCircle, Maximize2 } from 'lucide-react';
import { EXPERT_INFO } from '../data/expertData';
import { LightboxModal } from './LightboxModal';

export const FeedbackSection: React.FC = () => {
  const [feedbackModalIndex, setFeedbackModalIndex] = useState<number | null>(null);

  const feedbackImages = EXPERT_INFO.feedbacks.map(f => ({
    url: f.url,
    title: f.patientName || "Depoimento de Paciente",
    subtitle: f.highlight || "Feedback recebido no WhatsApp"
  }));

  return (
    <section id="feedback-section" className="py-12 md:py-14 bg-[#0D0D0D] border-y border-[#1F1F1F] px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-8">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#141414] border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest mb-2">
            <MessageSquareQuote className="w-3.5 h-3.5" />
            <span>Depoimentos Espontâneos</span>
          </div>
          <h2 id="feedback-title" className="text-2xl sm:text-3xl font-serif font-bold text-white">
            O que dizem as minhas pacientes
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mt-1.5">
            Mensagens reais e carinhosas enviadas diretamente no meu WhatsApp após as consultas e procedimentos.
          </p>
        </div>

        {/* 3 WhatsApp Feedbacks Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {EXPERT_INFO.feedbacks.map((item, index) => (
            <div
              key={item.id}
              id={`feedback-card-${item.id}`}
              onClick={() => setFeedbackModalIndex(index)}
              className="bg-[#111111] rounded-2xl overflow-hidden shadow-md hover:shadow-2xl border border-[#222222] hover:border-[#D4AF37]/50 transition duration-300 cursor-pointer flex flex-col group"
            >
              {/* Header with 5 stars & verified patient */}
              <div className="p-3.5 bg-[#141414] border-b border-[#1E1E1E] flex items-center justify-between">
                <div className="flex text-[#D4AF37]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#D4AF37]" />
                  ))}
                </div>
                <div className="flex items-center gap-1 text-[11px] font-semibold text-[#D4AF37]">
                  <CheckCircle className="w-3 h-3 text-[#D4AF37]" />
                  <span>Paciente Verificada</span>
                </div>
              </div>

              {/* Feedback Screenshot Container */}
              <div className="relative aspect-[3/4] bg-[#080808] overflow-hidden flex items-center justify-center p-2">
                <img
                  src={item.url}
                  alt={`Feedback paciente ${index + 1}`}
                  className="w-full h-full object-contain group-hover:scale-102 transition duration-300 brightness-95"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                
                {/* Touch/Hover overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="bg-[#D4AF37] text-[#050505] text-xs font-bold px-3.5 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
                    <Maximize2 className="w-3.5 h-3.5" />
                    Ampliar mensagem
                  </span>
                </div>
              </div>

              {/* Quote Footer */}
              {item.highlight && (
                <div className="p-3 bg-[#141414] border-t border-[#1E1E1E] text-center">
                  <p className="text-xs italic text-gray-300 font-medium leading-snug">
                    {item.highlight}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Reassurance text */}
        <p className="text-center text-xs text-gray-500 mt-6">
          Toque em qualquer imagem para ler a conversa em detalhes.
        </p>

      </div>

      {/* Lightbox for Feedbacks */}
      <LightboxModal
        isOpen={feedbackModalIndex !== null}
        onClose={() => setFeedbackModalIndex(null)}
        images={feedbackImages}
        currentIndex={feedbackModalIndex ?? 0}
        onNavigate={(newIdx) => setFeedbackModalIndex(newIdx)}
      />
    </section>
  );
};
