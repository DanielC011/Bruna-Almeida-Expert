import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutExpert } from './components/AboutExpert';
import { ResultsGallery } from './components/ResultsGallery';
import { FeedbackSection } from './components/FeedbackSection';
import { WhyTrustMe } from './components/WhyTrustMe';
import { IntermediateCTA } from './components/IntermediateCTA';
import { HowItWorks } from './components/HowItWorks';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { StickyMobileCTA } from './components/StickyMobileCTA';

export default function App() {
  return (
    <div id="landing-page-root" className="min-h-screen bg-[#050505] text-[#E5E7EB] flex flex-col antialiased selection:bg-[#D4AF37] selection:text-[#050505]">
      {/* Top Header */}
      <Header />

      {/* Main High-Converting Landing Flow */}
      <main className="grow">
        {/* 1. HERO - Primeira Dobra */}
        <Hero />

        {/* 2. QUEM SOU EU - Autoridade Pessoal */}
        <AboutExpert />

        {/* 3. RESULTADOS REAIS - Prova Visual Forte & Antes/Depois */}
        <ResultsGallery />

        {/* Prova Social Complementar: Feedbacks reais no WhatsApp */}
        <FeedbackSection />

        {/* 4. POR QUE CONFIAR EM MIM - Diferenciais */}
        <WhyTrustMe />

        {/* 5. CTA INTERMEDIÁRIO - Quebra de Objeções */}
        <IntermediateCTA />

        {/* 6. COMO FUNCIONA A PRIMEIRA CONSULTA - 3 Passos */}
        <HowItWorks />

        {/* 7. CTA FINAL - Decisão & Urgência Elegante */}
        <FinalCTA />
      </main>

      {/* 8. RODAPÉ SIMPLES */}
      <Footer />

      {/* Mobile Sticky CTA Bar for High Conversion */}
      <StickyMobileCTA />
    </div>
  );
}
