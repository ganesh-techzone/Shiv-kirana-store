import { motion } from "framer-motion";
import { useLanguage } from "../context/LanguageContext";
import type { Category } from "../types";
import LazyImage from "./LazyImage";

interface Props {
  category: Category;
  index?: number;
}

export default function CategoryCard({ category, index = 0 }: Props) {
  const { t } = useLanguage();

  return (
    <motion.div
      id={category.id}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 8) * 0.05 }}
      whileHover={{ y: -6 }}
      className="group rounded-3xl bg-white/80 dark:bg-leaf-800/30 shadow-card overflow-hidden border border-leaf-100 dark:border-leaf-800"
    >
      <div className="relative h-32 sm:h-36">
        <LazyImage
          src={category.image}
          alt={t(category.name)}
          wrapperClassName="w-full h-full"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/50 to-transparent" />
      </div>
      <div className="p-3 text-center">
        <h3 className="font-marathi font-semibold text-sm sm:text-base text-ink-800 dark:text-cream-100">
          {t(category.name)}
        </h3>
      </div>
    </motion.div>
  );
}
