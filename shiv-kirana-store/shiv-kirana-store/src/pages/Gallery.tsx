import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import SEO from "../components/SEO";
import LazyImage from "../components/LazyImage";
import { useLanguage } from "../context/LanguageContext";
import { galleryImages } from "../data/gallery";

export default function Gallery() {
  const { lang, t } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const close = () => setActiveIndex(null);
  const next = () => setActiveIndex((i) => (i === null ? null : (i + 1) % galleryImages.length));
  const prev = () =>
    setActiveIndex((i) => (i === null ? null : (i - 1 + galleryImages.length) % galleryImages.length));

  return (
    <>
      <SEO
        title={lang === "mr" ? "गॅलरी" : "Gallery"}
        description="शिव किराणा स्टोअरची छायाचित्र गॅलरी - दुकान, शेल्फ, मसाले आणि उत्पादने."
        path="/gallery"
      />
      <div className="pt-32 pb-8 container-page text-center">
        <h1 className="section-heading">{lang === "mr" ? "आमची गॅलरी" : "Our Gallery"}</h1>
        <p className="font-marathi text-ink-800/70 dark:text-cream-100/70 mt-3 max-w-xl mx-auto">
          {lang === "mr" ? "आमच्या दुकानाची व उत्पादनांची झलक" : "A glimpse of our store and products"}
        </p>
      </div>

      <div className="container-page pb-20">
        <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 [column-fill:_balance]">
          {galleryImages.map((img, i) => (
            <motion.button
              key={img.id}
              onClick={() => setActiveIndex(i)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.05 }}
              className="mb-4 w-full break-inside-avoid rounded-3xl overflow-hidden shadow-card group relative block"
              aria-label={t(img.caption)}
            >
              <LazyImage
                src={img.src}
                alt={t(img.caption)}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                <span className="font-marathi text-cream-50 text-xs font-medium">{t(img.caption)}</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-ink-900/90 grid place-items-center p-4"
            role="dialog"
            aria-modal="true"
            onClick={close}
          >
            <button
              onClick={close}
              aria-label={lang === "mr" ? "बंद करा" : "Close"}
              className="absolute top-5 right-5 text-cream-50 grid place-items-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20"
            >
              <X size={22} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label={lang === "mr" ? "मागील" : "Previous"}
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 text-cream-50 grid place-items-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20"
            >
              <ChevronLeft size={22} />
            </button>

            <motion.img
              key={activeIndex}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              onClick={(e) => e.stopPropagation()}
              src={galleryImages[activeIndex].src}
              alt={t(galleryImages[activeIndex].caption)}
              className="max-h-[80vh] max-w-full rounded-2xl shadow-soft object-contain"
            />

            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label={lang === "mr" ? "पुढील" : "Next"}
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 text-cream-50 grid place-items-center w-10 h-10 rounded-full bg-white/10 hover:bg-white/20"
            >
              <ChevronRight size={22} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
