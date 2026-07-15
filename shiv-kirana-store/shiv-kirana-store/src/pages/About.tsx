import { motion } from "framer-motion";
import { Award, Users, Clock3 } from "lucide-react";
import SEO from "../components/SEO";
import LazyImage from "../components/LazyImage";
import WhyChooseUs from "../components/WhyChooseUs";
import { useLanguage } from "../context/LanguageContext";
import { STORE } from "../utils/constants";
import { IMAGES } from "../utils/images";

export default function About() {
  const { lang } = useLanguage();

  return (
    <>
      <SEO
        title={lang === "mr" ? "आमच्याबद्दल" : "About Us"}
        description="शिव किराणा स्टोअर - ब्रह्मणगाव येथील किशोर मोरे यांचे विश्वासू किराणा दुकान. आमची कहाणी जाणून घ्या."
        path="/about"
      />
      <div className="pt-32 pb-20 container-page">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <LazyImage
              src={IMAGES.storeInterior}
              alt={lang === "mr" ? "शिव किराणा स्टोअरचे आतील दृश्य" : "Shiv Kirana Store interior"}
              wrapperClassName="rounded-4xl shadow-soft h-80 sm:h-[420px]"
              className="w-full h-full object-cover"
            />
            <div className="absolute -bottom-6 -right-6 stamp-badge w-28 h-28 bg-cream-50 shadow-soft">
              <span className="text-[11px] leading-tight px-2 text-saffron-500">
                {lang === "mr" ? "विश्वासाची परंपरा" : "TRUSTED SINCE"}
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="font-marathi text-saffron-600 dark:text-saffron-300 font-semibold text-sm">
              {lang === "mr" ? "आमच्याबद्दल" : "About Us"}
            </span>
            <h1 className="section-heading mt-2 mb-5">
              {lang === "mr" ? "शिव किराणा स्टोअरची कहाणी" : "The Story of Shiv Kirana Store"}
            </h1>
            <p className="font-marathi text-ink-800/80 dark:text-cream-100/80 leading-relaxed mb-4">
              {lang === "mr"
                ? `${STORE.locationMr} येथे स्थित शिव किराणा स्टोअर हे परिसरातील एक विश्वासू आणि आपुलकीचे नाव आहे. मालक ${STORE.ownerMr} यांच्या मार्गदर्शनाखाली, आम्ही गुणवत्तापूर्ण किराणा वस्तू वाजवी दरात उपलब्ध करून देण्यासाठी कटिबद्ध आहोत.`
                : `Located in ${STORE.locationEn}, Shiv Kirana Store is a name the community trusts. Under the guidance of owner ${STORE.ownerMr}, we're committed to offering quality groceries at fair prices, with the warmth of a neighbourhood shop.`}
            </p>
            <p className="font-marathi text-ink-800/80 dark:text-cream-100/80 leading-relaxed mb-8">
              {lang === "mr"
                ? "आमचा खास प्रसिद्ध चिकन व मटण मसाला ही आमची ओळख बनली आहे. दैनंदिन गरजेच्या प्रत्येक वस्तूपासून ते खास मसाल्यांपर्यंत, आम्ही प्रत्येक ग्राहकाच्या समाधानासाठी झटतो."
                : "Our signature chicken and mutton masala have become our claim to fame. From everyday essentials to specialty spice blends, we work hard for every customer's satisfaction."}
            </p>

            <div className="grid grid-cols-3 gap-4">
              {[
                { icon: Award, mr: "प्रीमियम गुणवत्ता", en: "Premium Quality" },
                { icon: Users, mr: "हजारो समाधानी ग्राहक", en: "Thousands of Happy Customers" },
                { icon: Clock3, mr: "वर्षानुवर्षांचा अनुभव", en: "Years of Experience" },
              ].map((s) => (
                <div key={s.en} className="text-center">
                  <span className="grid place-items-center w-12 h-12 mx-auto rounded-2xl bg-leaf-100 dark:bg-leaf-800/40 text-leaf-700 dark:text-leaf-300 mb-2">
                    <s.icon size={20} />
                  </span>
                  <p className="font-marathi text-xs font-medium text-ink-800/80 dark:text-cream-100/80">
                    {lang === "mr" ? s.mr : s.en}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <WhyChooseUs />
    </>
  );
}
