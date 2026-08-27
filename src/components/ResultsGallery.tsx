import React, { useState } from 'react';
import { Maximize2, AlertCircle, Sparkles } from 'lucide-react';
import { EXPERT_INFO } from '../data/expertData';
import { LightboxModal } from './LightboxModal';

export const ResultsGallery: React.FC = () => {
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  const handleOpenLightbox = (index: number) => {
    setSelectedImageIndex(index);
  };

  const handleCloseLightbox = () => {
    setSelectedImageIndex(null);
  };

  return (
    <section id="results-section" className="py-12 md:py-16 px-4 bg-[#050505]">
      <div className="max-w-4xl mx-auto">
        
        {/* Section Title */}
        <div className="text-center max-w-xl mx-auto mb-8">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#141414] border border-[#D4AF37]/40 text-[#D4AF37] text-xs font-semibold uppercase tracking-widest mb-2.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Transformações Reais</span>
          </div>
          <h2 id="results-title" className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white">
            Resultados & Antes e Depois
          </h2>
          <p className="text-sm sm:text-base text-gray-400 mt-2">
            Veja algumas das transformações realizadas com foco em sutileza, harmonia e valorização dos seus traços.
          </p>
        </div>

        {/* Results Grid - 2 cols on mobile, 3 cols on tablet/desktop */}
        <div id="results-grid" className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
          {EXPERT_INFO.results.map((item, index) => (
            <div
              key={item.id}
              id={`result-card-${item.id}`}
              onClick={() => handleOpenLightbox(index)}
              className="group relative bg-[#111111] rounded-2xl overflow-hidden shadow-md hover:shadow-[0_15px_35px_rgba(0,0,0,0.8)] border border-[#222222] hover:border-[#D4AF37]/50 transition-all duration-300 cursor-pointer"
            >
              {/* Image Container */}
              <div className="relative aspect-square sm:aspect-[4/5] bg-[#161616] overflow-hidden">
                <img
                  src={item.url}
                  alt="Resultado do procedimento"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-95"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                {/* Hover Overlay with Zoom Icon */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <div className="p-2.5 rounded-full bg-[#D4AF37] text-[#050505] shadow-lg transform group-hover:scale-110 transition-transform">
                    <Maximize2 className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                </div>

                <div className="absolute top-2 right-2 md:hidden">
                  <span className="p-1.5 rounded-full bg-black/60 text-[#D4AF37] backdrop-blur-xs flex items-center justify-center border border-[#D4AF37]/30">
                    <Maximize2 className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Discreet Disclaimer */}
        <div id="results-disclaimer" className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-gray-500 px-4">
          <AlertCircle className="w-3.5 h-3.5 shrink-0 text-[#D4AF37]" />
          <span>Resultados podem variar de pessoa para pessoa de acordo com características biológicas e anatômicas individuais.</span>
        </div>

      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        isOpen={selectedImageIndex !== null}
        onClose={handleCloseLightbox}
        images={EXPERT_INFO.results}
        currentIndex={selectedImageIndex ?? 0}
        onNavigate={(newIndex) => setSelectedImageIndex(newIndex)}
      />
    </section>
  );
};
