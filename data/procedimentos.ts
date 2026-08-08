export type Procedure = {
  id: string;
  name: string;
  messageName: string;
  price: string | null;
  priceNote?: string;
  badge?: string;
  description: string;
  includedTitle?: string;
  included?: string[];
  highlight?: string;
};

export type ProcedurePackage = {
  id: string;
  name: string;
  normalValue: string;
  finalValue: string;
  calculation: string;
};

export const procedimentos: Procedure[] = [
  {
    id: "toxina-botulinica",
    name: "Toxina Botulínica",
    messageName: "Toxina Botulínica",
    price: "R$ 799,00",
    priceNote: "por sessão",
    description:
      "Procedimento destinado à suavização de linhas de expressão, buscando preservar uma aparência natural e equilibrada."
  },
  {
    id: "microagulhamento",
    name: "Microagulhamento",
    messageName: "Microagulhamento",
    price: "R$ 319,00",
    priceNote: "por sessão",
    description:
      "Indicado para cicatrizes de acne, manchas e linhas de expressão. Estimula a produção de colágeno e auxilia na melhora da textura da pele."
  },
  {
    id: "limpeza-de-pele-premium",
    name: "Limpeza de Pele Premium",
    messageName: "Limpeza de Pele Premium",
    price: "R$ 210,00",
    priceNote: "por sessão",
    description:
      "A Limpeza de Pele Premium é personalizada para cada paciente e tipo de pele.",
    includedTitle: "O que está incluso?",
    included: [
      "Higienização",
      "Esfoliação",
      "Emoliência",
      "Vapor de Ozônio",
      "Aromaterapia",
      "Extração de Cravos",
      "Máscara Calmante",
      "Tonificação",
      "Alta Frequência",
      "Ledterapia",
      "Proteção Solar"
    ]
  },
  {
    id: "dermaplaning",
    name: "Dermaplaning",
    messageName: "Dermaplaning",
    price: "R$ 99,00",
    priceNote: "por sessão",
    description:
      "Esfoliação superficial que auxilia na remoção de células mortas e melhora a textura e luminosidade da pele."
  },
  {
    id: "peeling-herbal",
    name: "Peeling Herbal",
    messageName: "Peeling Herbal",
    price: "R$ 699,00",
    priceNote: "por sessão",
    description: "Tratamento indicado para melhora da textura da pele, manchas e oleosidade.",
    highlight: "Incluso: Avaliação + Limpeza de Pele + Peeling + Hidratação"
  },
  {
    id: "peeling-perfect-peel-system-clareador",
    name: "Peeling Perfect Peel System Clareador",
    messageName: "Peeling Perfect Peel System Clareador",
    price: "R$ 800,00",
    priceNote: "protocolo",
    badge: "4 sessões",
    description: "Protocolo de tratamento clareador realizado em quatro sessões."
  },
  {
    id: "revitalizacao-facial",
    name: "Revitalização Facial",
    messageName: "Revitalização Facial",
    price: "R$ 159,00",
    priceNote: "por sessão",
    description:
      "Tratamento focado em devolver hidratação, luminosidade e aparência revitalizada à pele."
  },
  {
    id: "enzimas-para-gordura",
    name: "Enzimas para Gordura",
    messageName: "Enzimas para Gordura",
    price: null,
    description: "Procedimento personalizado e definido de acordo com avaliação individual."
  },
  {
    id: "massagem-relaxante",
    name: "Massagem Relaxante",
    messageName: "Massagem Relaxante",
    price: "R$ 239,90",
    priceNote: "por sessão",
    description:
      "Técnica de massagem voltada ao relaxamento e à sensação de bem-estar corporal."
  },
  {
    id: "ventosaterapia",
    name: "Ventosaterapia",
    messageName: "Ventosaterapia",
    price: "R$ 130,00",
    priceNote: "por sessão",
    description:
      "Técnica complementar realizada com ventosas, promovendo relaxamento e cuidado corporal."
  },
  {
    id: "drenagem-linfatica",
    name: "Drenagem Linfática",
    messageName: "Drenagem Linfática",
    price: "R$ 199,00",
    priceNote: "por sessão",
    description:
      "Massagem realizada com movimentos suaves e específicos, direcionada ao cuidado corporal e bem-estar."
  },
  {
    id: "tratamento-cicatrizes-acne",
    name: "Tratamento para Cicatrizes de Acne",
    messageName: "Tratamento para Cicatrizes de Acne",
    price: "R$ 989,00",
    priceNote: "protocolo",
    badge: "4 sessões",
    description:
      "Tratamento intradérmico realizado com ativos, direcionado ao cuidado das cicatrizes de acne."
  }
];

export const pacotes: ProcedurePackage[] = [
  {
    id: "pacote-microagulhamento",
    name: "Microagulhamento",
    normalValue: "R$ 1.276,00",
    calculation: "4 × R$ 319,00",
    finalValue: "R$ 1.020,80"
  },
  {
    id: "pacote-limpeza-premium",
    name: "Limpeza de Pele Premium",
    normalValue: "R$ 840,00",
    calculation: "4 × R$ 210,00",
    finalValue: "R$ 672,00"
  },
  {
    id: "pacote-drenagem-linfatica",
    name: "Drenagem Linfática",
    normalValue: "R$ 796,00",
    calculation: "4 × R$ 199,00",
    finalValue: "R$ 636,80"
  },
  {
    id: "pacote-massagem-relaxante",
    name: "Massagem Relaxante",
    normalValue: "R$ 959,60",
    calculation: "4 × R$ 239,90",
    finalValue: "R$ 767,68"
  },
  {
    id: "pacote-ventosaterapia",
    name: "Ventosaterapia",
    normalValue: "R$ 520,00",
    calculation: "4 × R$ 130,00",
    finalValue: "R$ 416,00"
  }
];
