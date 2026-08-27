export interface ResultItem {
  id: string;
  url: string;
  category?: 'harmonizacao' | 'odonto' | 'geral';
  title: string;
  subtitle?: string;
}

export interface FeedbackItem {
  id: string;
  url: string;
  patientName?: string;
  highlight?: string;
}

export interface ExpertGalleryItem {
  id: string;
  url: string;
  title: string;
  caption: string;
}

export const EXPERT_INFO = {
  name: "Bruna Almeida",
  title: "Dra. Bruna Almeida",
  role: "Odontologia & Harmonização Facial",
  cro: "Cirurgiã-Dentista",
  address: "Estr. São Francisco, 2008 - Sala 1912 - Jardim Wanda, Taboão da Serra - SP",
  whatsappUrl: "https://api.whatsapp.com/send?phone=5511975205748&text=Oiii!%20Gostaria%20de%20agendar%20uma%20consulta.%0A%0A",
  whatsappNumber: "(11) 97520-5748",
  instagramUrl: "https://www.instagram.com/odonto.brunaalmeida?igsi=OXNoZ2hvcWo2aTlo",
  instagramHandle: "@odonto.brunaalmeida",
  googleMapsUrl: "https://maps.google.com/?q=Estr.+S%C3%A3o+Francisco,+2008+-+Sala+1912+-+Jardim+Wanda,+Tabo%C3%A3o+da+Serra",
  
  // Hero and About Expert Photos
  heroPhotos: [
    {
      url: "https://i.imgur.com/SPSFD2Y.png",
      alt: "Dra. Bruna Almeida - Odontologia & Harmonização Facial em Taboão da Serra"
    },
    {
      url: "https://i.imgur.com/gBeefgE.png",
      alt: "Dra. Bruna Almeida no consultório"
    }
  ],

  // Bastidores / Expert in action
  expertPhotos: [
    {
      id: "expert-1",
      url: "https://i.imgur.com/SPSFD2Y.png",
      title: "Atendimento 100% Personalizado",
      caption: "Cada paciente é único. Meu compromisso é ouvir suas queixas com calma e atenção."
    },
    {
      id: "expert-2",
      url: "https://i.imgur.com/gBeefgE.png",
      title: "Consultório Acolhedor",
      caption: "Espaço pensado para seu conforto, segurança e privacidade em Taboão da Serra."
    }
  ] as ExpertGalleryItem[],

  // Provas sociais / Antes e depois / Resultados reais
  // Fácil de adicionar mais links futuramente
  results: [
    {
      id: "res-1",
      url: "https://i.imgur.com/DdZVRlq.png",
      category: "harmonizacao",
      title: "Preenchimento Labial & Contorno",
      subtitle: "Volume sutil, hidratação e naturalidade"
    },
    {
      id: "res-2",
      url: "https://i.imgur.com/exaqHwr.png",
      category: "harmonizacao",
      title: "Harmonização Facial",
      subtitle: "Realce dos traços e rejuvenescimento"
    },
    {
      id: "res-3",
      url: "https://i.imgur.com/w53gQHE.png",
      category: "harmonizacao",
      title: "Definição de Ângulo & Perfil",
      subtitle: "Harmonia e proporção anatômica"
    },
    {
      id: "res-4",
      url: "https://i.imgur.com/PJ9zpKk.png",
      category: "harmonizacao",
      title: "Escultura Labial Elegante",
      subtitle: "Simetria e acabamento impecável"
    },
    {
      id: "res-5",
      url: "https://i.imgur.com/m1c8y6n.png",
      category: "odonto",
      title: "Transformação do Sorriso",
      subtitle: "Estética dental e saúde integrada"
    },
    {
      id: "res-6",
      url: "https://i.imgur.com/ZETXAAD.png",
      category: "harmonizacao",
      title: "Tratamento Facial Global",
      subtitle: "Efeito lifting sem exageros"
    },
    {
      id: "res-7",
      url: "https://i.imgur.com/2U5UFHT.png",
      category: "harmonizacao",
      title: "Preenchimento e Hidratação",
      subtitle: "Lábios desenhados com elegância"
    },
    {
      id: "res-8",
      url: "https://i.imgur.com/qeVAxYh.png",
      category: "odonto",
      title: "Harmonia Dental & Facial",
      subtitle: "Integração entre sorriso e face"
    },
    {
      id: "res-9",
      url: "https://i.imgur.com/qBPFmSr.png",
      category: "harmonizacao",
      title: "Realce de Traços Naturais",
      subtitle: "Resultados elegantes e duradouros"
    },
    {
      id: "res-10",
      url: "https://i.imgur.com/lO4PpXY.png",
      category: "harmonizacao",
      title: "Restauração de Volume",
      subtitle: "Suavização de linhas e frescor"
    },
    {
      id: "res-11",
      url: "https://i.imgur.com/zcofRTa.png",
      category: "harmonizacao",
      title: "Contorno & Projeção",
      subtitle: "Proporções áureas faciais"
    },
    {
      id: "res-12",
      url: "https://i.imgur.com/VIeg7xr.png",
      category: "harmonizacao",
      title: "Planejamento Facial Completo",
      subtitle: "Segurança e precisão técnica"
    }
  ] as ResultItem[],

  // Fotos de feedback reais de pacientes no WhatsApp
  feedbacks: [
    {
      id: "fb-1",
      url: "https://i.imgur.com/5Se3twO.png",
      patientName: "Paciente atendida",
      highlight: "“Ficou perfeito, amei o resultado e todo o cuidado!”"
    },
    {
      id: "fb-2",
      url: "https://i.imgur.com/9s6nLEm.png",
      patientName: "Paciente atendida",
      highlight: "“Autoestima renovada! Atendimento maravilhoso.”"
    },
    {
      id: "fb-3",
      url: "https://i.imgur.com/hnVOefq.png",
      patientName: "Paciente atendida",
      highlight: "“Super atenciosa, delicada e profissional.”"
    }
  ] as FeedbackItem[],

  // Diferenciais do bloco "Por que confiar em mim"
  trustPillars: [
    {
      title: "Avaliação 100% Honesta e Sem Pressa",
      desc: "Analiso detalhadamente suas necessidades anatômicas. Se um procedimento não for indicado para você, serei a primeira a dizer.",
      icon: "ShieldCheck"
    },
    {
      title: "Atendimento Exclusivo Comigo",
      desc: "Do primeiro 'olá' até o pós-procedimento, é comigo que você fala e realiza seu tratamento. Sem intermediários ou trocas de profissional.",
      icon: "UserCheck"
    },
    {
      title: "Naturalidade Acima de Tudo",
      desc: "O melhor procedimento é aquele que ninguém percebe que você fez — todos apenas reparam como você está mais descansada e radiante.",
      icon: "Sparkles"
    },
    {
      title: "Clareza Total e Sem Surpresas",
      desc: "Explico cada detalhe, passo a passo, valores e o que esperar de forma transparente antes de qualquer decisão.",
      icon: "Eye"
    },
    {
      title: "Produtos de Padrão Ouro",
      desc: "Utilizo apenas as marcas globais mais renomadas e com rigorosos registros na ANVISA para máxima durabilidade e biossegurança.",
      icon: "Award"
    },
    {
      title: "Ambiente Seguro e Confortável",
      desc: "Consultório exclusivo na Estr. São Francisco (Taboão da Serra), projetado para você se sentir à vontade, segura e relaxada.",
      icon: "HeartHandshake"
    }
  ],

  // 3 Passos da Primeira Consulta Gratuita
  steps: [
    {
      number: "01",
      step: "Passo 1",
      title: "Toque no botão e fale no WhatsApp",
      desc: "Você será direcionada diretamente para o meu WhatsApp com uma mensagem rápida pronta para envio.",
      tag: "Leva 10 segundos"
    },
    {
      number: "02",
      step: "Passo 2",
      title: "Escolha o melhor dia e horário",
      desc: "Definimos o momento mais conveniente na sua rotina para uma visita tranquila ao meu consultório.",
      tag: "Horários flexíveis"
    },
    {
      number: "03",
      step: "Passo 3",
      title: "Avaliação completa e personalizada",
      desc: "Tomamos um café, converso com você, entendo seus desejos e faço um plano sob medida para o seu rosto e sorriso.",
      tag: "Gratuita e sem compromisso"
    }
  ]
};
