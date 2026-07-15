import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Home, ShoppingBasket } from "lucide-react";
import SEO from "../components/SEO";
import { useLanguage } from "../context/LanguageContext";

export default function NotFound() {
  const { lang } = useLanguage();

  return (
    <>
      <SEO title="404" description="पान सापडले नाही" path="/404" />
      <div className="min-h-screen flex items-center justify-center pt-24 pb-16 container-page">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md"
        >
          <motion.span
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="grid place-items-center w-24 h-24 mx-auto rounded-4xl bg-leaf-100 dark:bg-leaf-800/40 text-leaf-600 dark:text-leaf-300 mb-6"
          >
            <ShoppingBasket size={44} />
          </motion.span>
          <h1 className="font-display font-bold text-6xl text-leaf-700 dark:text-leaf-200 mb-3">404</h1>
          <p className="font-marathi text-lg font-semibold text-ink-800 dark:text-cream-100 mb-2">
            {lang === "mr" ? "अरेरे! हे पान सापडले नाही." : "Oops! This page couldn't be found."}
          </p>
          <p className="font-marathi text-ink-800/70 dark:text-cream-100/70 mb-8">
            {lang === "mr"
              ? "कदाचित हे पान हलवले गेले असेल किंवा अस्तित्वात नसेल. मुख्यपानावर परत जा."
              : "This page may have moved or no longer exists. Let's get you back home."}
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-2xl bg-leaf-600 hover:bg-leaf-700 text-cream-50 font-marathi font-semibold px-6 py-3 transition-colors"
          >
            <Home size={18} />
            {lang === "mr" ? "मुख्यपानावर जा" : "Back to Home"}
          </Link>
        </motion.div>
      </div>
    </>
  );
}
