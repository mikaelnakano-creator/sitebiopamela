export const siteConfig = {
  name: "Pamela Santos",
  profession: "Estética Avançada",
  tagline: "beleza com propósito",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5565999922174",
  instagram:
    process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
    "https://www.instagram.com/pamelasantos.estetic/",
  instagramHandle: "@pamelasantos.estetic",
  address: {
    street: "Av. Presidente Marques, 1300",
    district: "Santa Helena",
    city: "Cuiabá - MT",
    zip: "78030-440"
  },
  courseUrl: "https://pelebonitasemsegredos.vercel.app/#",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
} as const;

export function createWhatsAppLink(message: string) {
  const number = siteConfig.whatsapp.replace(/\D/g, "");
  const text = encodeURIComponent(message);

  if (!number) {
    return `https://wa.me/?text=${text}`;
  }

  return `https://wa.me/${number}?text=${text}`;
}
