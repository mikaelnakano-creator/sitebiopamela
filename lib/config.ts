export const siteConfig = {
  name: "Pamela Santos",
  profession: "Estética Avançada",
  tagline: "beleza com propósito",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
  address: "",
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
