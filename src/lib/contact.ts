export const CONTACT = {
  email: "gerencia@oxler.me",
  mediaEmail: "media@oxler.me",
  phoneDisplay: "+57 310 329 1325",
  phoneHref: "tel:+573103291325",
  whatsappNumber: "573103291325",
  nit: "NIT 901.600.934-7",
  site: "https://oxler.ai/",
  academy: "https://www.oxlearning.com.co/",
  educationHub: "https://oxlearninghub.live/",
  ascoSource: "https://ascopubs.org/doi/10.1200/JCO.2024.42.16_suppl.e13783",
};

export const whatsappUrl = (message: string) =>
  `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
