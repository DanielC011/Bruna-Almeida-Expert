import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { EXPERT_INFO } from '../data/expertData';

interface LightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  images: Array<{ url: string; title?: string; subtitle?: string; caption?: string }>;
  currentIndex: number;
  onNavigate: (index: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  isOpen,
  onClose,
  images,
  currentIndex,
  onNavigate
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && currentIndex > 0) onNavigate(currentIndex - 1);
      if (e.key === 'ArrowRight' && currentIndex < images.length - 1) onNavigate(currentIndex + 1);
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, currentIndex, images.length, onClose, onNavigate]);

  if (!isOpen || images.length === 0) return null;

  const currentItem = images[currentIndex] || images[0];

  return (
    <div
      id="lightbox-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 md:p-8 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="lightbox-container"
        className="relative max-w-4xl w-full max-h-[92vh] flex flex-col items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Controls */}
        <div className="w-full flex items-center justify-between text-white/80 mb-3 px-2">
          <span className="text-xs md:text-sm font-medium tracking-widest uppercase text-[#D4AF37]">
            Resultado {currentIndex + 1} de {images.length}
          </span>
          <button
            id="lightbox-close-btn"
            onClick={onClose}
            aria-label="Fechar visualização"
            className="p-2 rounded-full bg-[#1A1A1A] hover:bg-[#2A2A2A] text-white transition-colors cursor-pointer border border-[#333]"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Main Image View */}
        <div className="relative w-full flex items-center justify-center rounded-2xl overflow-hidden bg-[#0A0A0A] border border-[#222]">
          <img
            id="lightbox-current-image"
            src={currentItem.url}
            alt={currentItem.title || "Resultado Dra. Bruna Almeida"}
            className="max-h-[65vh] w-auto object-contain select-none"
            referrerPolicy="no-referrer"
          />

          {/* Prev Button */}
          {currentIndex > 0 && (
            <button
              id="lightbox-prev-btn"
              onClick={() => onNavigate(currentIndex - 1)}
              aria-label="Foto anterior"
              className="absolute left-2 md:left-4 p-2.5 rounded-full bg-[#111111]/90 hover:bg-[#1C1C1C] text-[#D4AF37] border border-[#333] transition cursor-pointer backdrop-blur-sm shadow-lg"
            >
              <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
            </button>
          )}

          {/* Next Button */}
          {currentIndex < images.length - 1 && (
            <button
              id="lightbox-next-btn"
              onClick={() => onNavigate(currentIndex + 1)}
              aria-label="Próxima foto"
              className="absolute right-2 md:right-4 p-2.5 rounded-full bg-[#111111]/90 hover:bg-[#1C1C1C] text-[#D4AF37] border border-[#333] transition cursor-pointer backdrop-blur-sm shadow-lg"
            >
              <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
            </button>
          )}
        </div>

        {/* Lightbox CTA */}
        <div className="w-full mt-4 flex items-center justify-center sm:justify-end px-2">
          <a
            id="lightbox-whatsapp-cta"
            href={EXPERT_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#D4AF37] hover:bg-[#C4A02D] text-[#050505] font-bold text-xs md:text-sm px-5 py-2.5 rounded-full shadow-[0_4px_15px_rgba(212,175,55,0.3)] transition active:scale-95 whitespace-nowrap uppercase tracking-tight"
          >
            <span>Quero um resultado assim</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
