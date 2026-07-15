import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { STORE, whatsappLink, DEFAULT_WHATSAPP_MESSAGE_MR, DEFAULT_WHATSAPP_MESSAGE_EN } from "../utils/constants";
import WhatsAppIcon from "./icons/WhatsAppIcon";

/**
 * Floating action buttons fixed to the bottom-right corner.
 * WhatsApp button opens https://wa.me/<number>?text=<prefilled message>
 * in a new tab — works on both desktop (WhatsApp Web) and mobile (WhatsApp app).
 */
export default function FloatingButtons() {
  const { lang } = useLanguage();

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <motion.a
        href={`tel:${STORE.phoneTel}`}
        aria-label={lang === "mr" ? "आत्ताच कॉल करा" : "Call now"}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, type: "spring", stiffness: 260, damping: 18 }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="grid place-items-center w-14 h-14 rounded-full bg-leaf-600 text-cream-50 shadow-soft"
      >
        <Phone size={22} />
      </motion.a>

      <motion.a
        href={whatsappLink(lang === "mr" ? DEFAULT_WHATSAPP_MESSAGE_MR : DEFAULT_WHATSAPP_MESSAGE_EN)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp वर संपर्क करा"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1, y: [0, -6, 0] }}
        transition={{
          scale: { delay: 0.4, type: "spring", stiffness: 260, damping: 18 },
          opacity: { delay: 0.4 },
          y: { delay: 1.2, duration: 2.4, repeat: Infinity, ease: "easeInOut" },
        }}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        className="grid place-items-center w-16 h-16 rounded-full bg-[#25D366] text-white shadow-soft"
      >
        <WhatsAppIcon className="w-7 h-7" />
      </motion.a>
    </div>
  );
}
