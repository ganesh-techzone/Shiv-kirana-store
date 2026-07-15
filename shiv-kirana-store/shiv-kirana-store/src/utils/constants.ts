export const STORE = {
  nameMr: "शिव किराणा स्टोअर",
  nameEn: "Shiv Kirana Store",
  ownerMr: "किशोर मोरे",
  ownerEn: "Kishor More",
  locationMr: "ब्रह्मणगाव, महाराष्ट्र",
  locationEn: "Brahmangaon, Maharashtra",
  phoneDisplay: "+91 88062 79053",
  phoneTel: "+918806279053",
  whatsappNumber: "918806279053",
  mapsLink: "https://maps.app.goo.gl/krAF2qrbmcaWeoer9?g_st=ic",
  mapsEmbedSrc:
    "https://maps.google.com/maps?q=Brahmangaon,Maharashtra&t=&z=14&ie=UTF8&iwloc=&output=embed",
  developer: "Ganesh Gore",
} as const;

export const whatsappLink = (message: string) =>
  `https://wa.me/${STORE.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const DEFAULT_WHATSAPP_MESSAGE_MR =
  "नमस्कार शिव किराणा स्टोअर, मला उत्पादनांबद्दल माहिती हवी आहे.";

export const DEFAULT_WHATSAPP_MESSAGE_EN =
  "Hello Shiv Kirana Store, I would like information about your products.";

export const BUSINESS_HOURS = {
  mr: [
    { day: "सोमवार - शनिवार", time: "सकाळी ७:०० - रात्री १०:००" },
    { day: "रविवार", time: "सकाळी ८:०० - रात्री ९:००" },
  ],
  en: [
    { day: "Monday - Saturday", time: "7:00 AM - 10:00 PM" },
    { day: "Sunday", time: "8:00 AM - 9:00 PM" },
  ],
} as const;
