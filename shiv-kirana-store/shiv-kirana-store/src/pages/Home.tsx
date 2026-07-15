import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SEO from "../components/SEO";
import Hero from "../components/Hero";
import SpiceRibbon from "../components/SpiceRibbon";
import SpecialHighlight from "../components/SpecialHighlight";
import CategoryCard from "../components/CategoryCard";
import WhyChooseUs from "../components/WhyChooseUs";
import Testimonials from "../components/Testimonials";
import { useLanguage } from "../context/LanguageContext";
import { categories } from "../data/categories";

export default function Home() {
  const { lang } = useLanguage();

  return (
    <>
      <SEO
        title={lang === "mr" ? "मुख्यपान" : "Home"}
        description="शिव किराणा स्टोअर - ब्रह्मणगाव, महाराष्ट्र येथील विश्वासू किराणा दुकान. तांदूळ, साखर, तेल, मसाले आणि प्रसिद्ध चिकन व मटण मसाला."
      />
      <Hero />
      <SpiceRibbon />
      <SpecialHighlight />

      <section className="container-page py-20">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <h2 className="section-heading">{lang === "mr" ? "लोकप्रिय श्रेणी" : "Popular Categories"}</h2>
            <p className="font-marathi text-ink-800/70 dark:text-cream-100/70 mt-2">
              {lang === "mr" ? "दैनंदिन गरजेच्या सर्व वस्तू एकाच ठिकाणी" : "Every daily essential, all in one place"}
            </p>
          </div>
          <Link
            to="/categories"
            className="inline-flex items-center gap-1.5 font-marathi font-semibold text-leaf-700 dark:text-leaf-300 hover:gap-2.5 transition-all shrink-0"
          >
            {lang === "mr" ? "सर्व श्रेणी पहा" : "View all categories"} <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5">
          {categories.slice(0, 12).map((cat, i) => (
            <CategoryCard key={cat.id} category={cat} index={i} />
          ))}
        </div>
      </section>

      <SpiceRibbon />
      <WhyChooseUs />
      <Testimonials />
    </>
  );
}
