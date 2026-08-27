import React, { useState } from 'react';
import { Camera, Heart, Sparkles, MapPin, Maximize2 } from 'lucide-react';
import { EXPERT_INFO } from '../data/expertData';
import { LightboxModal } from './LightboxModal';

export const ExpertInAction: React.FC = () => {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  const expertActionPhotos = [
    {
      url: "https://i.imgur.com/SPSFD2Y.png",
      title: "Atendimento 100% Personalizado",
      caption: "Consultas individuais com tempo para tirar todas as dúvidas e analisar suas queixas."
    },
    {
      url: "https://i.imgur.com/gBeefgE.png",
      title: "Estrutura Segura e Acolhedora",
      caption: "Espaço projetado para o seu conforto na Estr. São Francisco em Taboão da Serra."
    }
  ];

  return (
    <section id="expert-action-section" className="py-12 md:py-16 px-4 bg-[#0D0D0D] border-t border-[#1F1F1F]">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Title */}
        <div className="text-center max-w-xl mx-auto mb-8">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#141414] border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest mb-2">
            <Camera className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Bastidores & Atendimento</span>
          </div>
          <h2 id="expert-action-title" className="text-2xl sm:text-3xl font-serif font-bold text-white">
            Cuidado exclusivo em cada detalhe
          </h2>
          <p className="text-sm text-gray-400 mt-1.5">
            Conheça o espaço onde cuidamos do seu bem-estar, autoestima e saúde.
          </p>
        </div>

        {/* 2 Big Photo Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {expertActionPhotos.map((item, index) => (
            <div
              key={index}
              id={`expert-action-card-${index + 1}`}
              onClick={() => setSelectedPhotoIndex(index)}
              className="group bg-[#111111] rounded-3xl overflow-hidden shadow-md hover:shadow-2xl border border-[#222222] hover:border-[#D4AF37]/50 transition-all duration-300 cursor-pointer flex flex-col"
            >
              {/* Photo */}
              <div className="relative aspect-[4/4] sm:aspect-[4/4.2] overflow-hidden bg-[#161616]">
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover object-top group-hover:scale-103 transition duration-500 brightness-95"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                
                {/* Light gradient & zoom icon */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/70 via-transparent to-transparent pointer-events-none" />
                
                <div className="absolute top-3 right-3">
                  <span className="p-2 rounded-full bg-black/60 backdrop-blur-xs text-[#D4AF37] shadow-md flex items-center justify-center border border-[#D4AF37]/30">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 text-white">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold bg-black/60 backdrop-blur-xs px-3 py-1 rounded-full border border-[#D4AF37]/40 text-[#D4AF37]">
                    <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                    Dra. Bruna Almeida
                  </span>
                </div>
              </div>

              {/* Caption info */}
              <div className="p-5 flex flex-col justify-between">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                    {item.caption}
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-[#D4AF37] font-medium mt-3 pt-3 border-t border-[#1E1E1E]">
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Taboão da Serra - SP</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox for Expert Action Photos */}
      <LightboxModal
        isOpen={selectedPhotoIndex !== null}
        onClose={() => setSelectedPhotoIndex(null)}
        images={expertActionPhotos}
        currentIndex={selectedPhotoIndex ?? 0}
        onNavigate={(newIdx) => setSelectedPhotoIndex(newIdx)}
      />
    </section>
  );
};
