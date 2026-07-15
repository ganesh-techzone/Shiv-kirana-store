import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { IMAGES } from "../utils/images";
import LazyImage from "./LazyImage";

const items = [
  {
    key: "chicken",
    image: IMAGES.chickenMasala,
    titleMr: "प्रसिद्ध चिकन मसाला",
    titleEn: "Famous Chicken Masala",
    descMr: "पारंपरिक पद्धतीने तयार केलेला, खास चवीचा आमचा सर्वात लोकप्रिय मसाला.",
    descEn: "Made the traditional way — our most loved masala blend, known far beyond Brahmangaon.",
  },
  {
    key: "mutton",
    image: IMAGES.muttonMasala,
    titleMr: "प्रसिद्ध मटण मसाला",
    titleEn: "Famous Mutton Masala",
    descMr: "गावरान मसाल्यांचा खास संगम, प्रत्येक जेवणाला खास बनवणारा.",
    descEn: "A rich blend of authentic spices that makes every meal unforgettable.",
  },
];

export default function SpecialHighlight() {
  const { lang } = useLanguage();

  return (
    <section className="container-page py-20">
      <div className="text-center mb-12">
        <span className="inline-flex items-center gap-1.5 text-masala-500 font-marathi font-semibold text-sm bg-masala-500/10 px-4 py-1.5 rounded-full">
          <Flame size={14} /> {lang === "mr" ? "खास वैशिष्ट्य" : "Signature Blend"}
        </span>
        <h2 className="section-heading mt-4">
          {lang === "mr" ? "आमचे खास मसाले" : "Our Signature Masalas"}
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {items.map((item, i) => (
          <motion.div
            key={item.key}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            className="relative rounded-4xl overflow-hidden shadow-soft group h-80 sm:h-96"
          >
            <LazyImage
              src={item.image}
              alt={lang === "mr" ? item.titleMr : item.titleEn}
              wrapperClassName="absolute inset-0"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <h3 className="font-marathi font-bold text-2xl sm:text-3xl text-cream-50">
                {lang === "mr" ? item.titleMr : item.titleEn}
              </h3>
              <p className="font-marathi text-cream-100/85 mt-2 text-sm sm:text-base max-w-sm">
                {lang === "mr" ? item.descMr : item.descEn}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
