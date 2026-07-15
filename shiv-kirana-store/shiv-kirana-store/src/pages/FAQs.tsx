import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import SEO from "../components/SEO";
import { useLanguage } from "../context/LanguageContext";
import { faqs } from "../data/faqs";

export default function FAQs() {
  const { lang, t } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <>
      <SEO
        title={lang === "mr" ? "प्रश्नोत्तरे" : "FAQs"}
        description="शिव किराणा स्टोअर बद्दल वारंवार विचारले जाणारे प्रश्न - वेळा, स्थान, घरपोच सेवा आणि बरेच काही."
        path="/faqs"
      />
      <div className="pt-32 pb-20 container-page max-w-3xl">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-1.5 text-leaf-600 dark:text-leaf-300 font-marathi font-semibold text-sm bg-leaf-100 dark:bg-leaf-800/40 px-4 py-1.5 rounded-full">
            <HelpCircle size={14} /> {lang === "mr" ? "मदत केंद्र" : "Help Center"}
          </span>
          <h1 className="section-heading mt-4">
            {lang === "mr" ? "वारंवार विचारले जाणारे प्रश्न" : "Frequently Asked Questions"}
          </h1>
        </div>

        <div className="space-y-3">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-2xl bg-white/80 dark:bg-leaf-800/30 border border-leaf-100 dark:border-leaf-800 shadow-card overflow-hidden"
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-3 px-5 py-4 text-left"
                >
                  <span className="font-marathi font-semibold text-ink-800 dark:text-cream-100">
                    {t(faq.question)}
                  </span>
                  <motion.span animate={{ rotate: isOpen ? 180 : 0 }} className="shrink-0 text-leaf-600 dark:text-leaf-300">
                    <ChevronDown size={18} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="font-marathi text-sm text-ink-800/75 dark:text-cream-100/75 px-5 pb-5 leading-relaxed">
                        {t(faq.answer)}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
