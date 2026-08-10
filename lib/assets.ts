export type ImageSlot = {
  src: string;
  alt: string;
  title: string;
  description: string;
  width: number;
  height: number;
  objectPosition?: string;
};

export const imageSlots = {
  logo: {
    src: "/logo/pamela-logo-horizontal.png",
    alt: "Logotipo horizontal Pamela Santos Estetica Avancada",
    title: "Logo horizontal da marca",
    description: "Versao horizontal da identidade visual.",
    width: 5103,
    height: 1059
  },
  logoStacked: {
    src: "/logo/pamela-logo-stacked.png",
    alt: "Logotipo empilhado Pamela Santos Estetica Avancada",
    title: "Logo empilhada da marca",
    description: "Versao empilhada da identidade visual.",
    width: 3107,
    height: 1594
  },
  hero: {
    src: "/images/pamela-hero.jpg",
    alt: "Pamela Santos sorrindo, sentada, com roupa vinho",
    title: "Foto principal",
    description: "Pamela sorrindo, sentada, com roupa vinho.",
    width: 853,
    height: 1280,
    objectPosition: "52% 28%"
  },
  schedule: {
    src: "/images/pamela-produtos.jpg",
    alt: "Pamela Santos aplicando sérum com conta-gotas",
    title: "Foto para agendamento",
    description: "Pamela em detalhe com produto profissional.",
    width: 853,
    height: 1280,
    objectPosition: "52% 42%"
  },
  scheduleCutout: {
    src: "/images/pamela-caneta-cutout.png",
    alt: "Pamela Santos segurando caneta de procedimento",
    title: "Pamela com caneta de procedimento",
    description: "Imagem PNG com transparência para card de agendamento.",
    width: 877,
    height: 1280,
    objectPosition: "50% 50%"
  },
  catalog: {
    src: "/images/pamela-microagulhamento.jpg",
    alt: "Pamela Santos com caneta de microagulhamento",
    title: "Foto para catálogo",
    description: "Pamela com caneta de microagulhamento.",
    width: 877,
    height: 1280,
    objectPosition: "50% 34%"
  },
  mentorshipCutout: {
    src: "/images/pamela-seringas-cutout.png",
    alt: "Pamela Santos segurando seringas profissionais",
    title: "Pamela com seringas profissionais",
    description: "Imagem PNG com transparência para card de mentoria.",
    width: 853,
    height: 1280,
    objectPosition: "50% 50%"
  },
  course: {
    src: "/images/pamela-seringas.jpg",
    alt: "Pamela Santos em imagem profissional com seringas",
    title: "Foto para pele bonita",
    description: "Pamela em composição profissional com seringas.",
    width: 853,
    height: 1280,
    objectPosition: "38% 36%"
  },
  editorial: {
    src: "/images/pamela-editorial.jpg",
    alt: "Pamela Santos em composição editorial com produtos de estética",
    title: "Foto editorial",
    description: "Pamela em composição editorial com produtos profissionais.",
    width: 960,
    height: 1280,
    objectPosition: "50% 34%"
  }
} satisfies Record<string, ImageSlot>;
