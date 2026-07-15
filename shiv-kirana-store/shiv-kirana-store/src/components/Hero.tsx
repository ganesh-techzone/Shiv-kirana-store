import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { IMAGES } from "../utils/images";

export default function Hero() {
  const { lang } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-end sm:items-center pt-28 pb-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src={IMAGES.heroGrocery}
          alt=""
          className="w-full h-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/60 to-ink-900/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-leaf-900/70 via-transparent to-transparent" />
      </div>

      <div className="container-page relative">
        <div className="max-w-2xl">
          {/* Stamp badge - signature element */}
          <div className="stamp-badge w-28 h-28 sm:w-32 sm:h-32 mb-6 bg-cream-50/10">
            <span className="text-[11px] sm:text-xs leading-tight px-2">
              {lang === "mr" ? "विश्वासाची परंपरा" : "SINCE TRUST"}
            </span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-marathi font-bold text-4xl sm:text-6xl md:text-7xl text-cream-50 text-balance leading-[1.1]"
          >
            शिव किराणा स्टोअर
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-5 font-marathi text-lg sm:text-2xl text-saffron-200 font-medium"
          >
            गुणवत्तेची खात्री • विश्वासाची परंपरा
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-4 font-marathi text-cream-100/85 text-sm sm:text-base max-w-md"
          >
            {lang === "mr"
              ? "ब्रह्मणगाव येथील तुमचे विश्वासू शेजारी दुकान — तांदूळ, मसाले, आणि दैनंदिन गरजेच्या सर्व वस्तू एकाच छताखाली."
              : "Your trusted neighbourhood store in Brahmangaon — rice, spices, and every daily essential under one roof."}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-2xl bg-saffron-400 hover:bg-saffron-500 text-ink-900 font-marathi font-semibold px-6 py-3.5 shadow-soft transition-colors"
            >
              {lang === "mr" ? "उत्पादने पहा" : "View Products"}
              <ArrowRight size={18} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-2xl glass text-cream-50 font-marathi font-semibold px-6 py-3.5 hover:bg-white/20 transition-colors"
            >
              <Phone size={16} />
              {lang === "mr" ? "संपर्क करा" : "Contact Us"}
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
