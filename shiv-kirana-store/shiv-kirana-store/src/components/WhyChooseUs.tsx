import { motion } from "framer-motion";
import { ShieldCheck, Leaf, Wallet, History, Smile, Package, Sparkles, ThumbsUp } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const reasons = [
  { icon: ShieldCheck, mr: "प्रीमियम गुणवत्ता", en: "Premium Quality" },
  { icon: Leaf, mr: "ताजी किराणा", en: "Fresh Grocery" },
  { icon: Wallet, mr: "परवडणारी उत्पादने", en: "Affordable Products" },
  { icon: History, mr: "वर्षानुवर्षे विश्वास", en: "Trusted Since Years" },
  { icon: Smile, mr: "मैत्रीपूर्ण सेवा", en: "Friendly Service" },
  { icon: Package, mr: "मोठी विविधता", en: "Large Variety" },
  { icon: Sparkles, mr: "स्वच्छ दुकान", en: "Clean Store" },
  { icon: ThumbsUp, mr: "ग्राहक समाधान", en: "Customer Satisfaction" },
];

export default function WhyChooseUs() {
  const { lang } = useLanguage();

  return (
    <section className="bg-leaf-50 dark:bg-leaf-900/30 py-20">
      <div className="container-page">
        <div className="text-center mb-12">
          <h2 className="section-heading">
            {lang === "mr" ? "आम्हालाच का निवडावे?" : "Why Choose Us?"}
          </h2>
          <p className="font-marathi text-ink-800/70 dark:text-cream-100/70 mt-3 max-w-xl mx-auto">
            {lang === "mr"
              ? "प्रत्येक ग्राहकाच्या समाधानासाठी आम्ही कटिबद्ध आहोत."
              : "We're committed to every customer's satisfaction, every single day."}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {reasons.map((r, i) => (
            <motion.div
              key={r.en}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="flex flex-col items-center text-center gap-3 bg-white/70 dark:bg-leaf-800/30 rounded-3xl p-5 shadow-card border border-leaf-100 dark:border-leaf-800"
            >
              <span className="grid place-items-center w-12 h-12 rounded-2xl bg-leaf-600 text-cream-50">
                <r.icon size={22} />
              </span>
              <span className="font-marathi font-semibold text-sm text-ink-800 dark:text-cream-100">
                {lang === "mr" ? r.mr : r.en}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
