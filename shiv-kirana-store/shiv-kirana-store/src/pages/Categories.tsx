import SEO from "../components/SEO";
import CategoryCard from "../components/CategoryCard";
import SpiceRibbon from "../components/SpiceRibbon";
import { useLanguage } from "../context/LanguageContext";
import { categories } from "../data/categories";

export default function Categories() {
  const { lang } = useLanguage();

  return (
    <>
      <SEO
        title={lang === "mr" ? "श्रेणी" : "Categories"}
        description="शिव किराणा स्टोअरमधील सर्व उत्पादन श्रेणी - तांदूळ, मसाले, तेल, स्वच्छता साहित्य आणि बरेच काही."
        path="/categories"
      />
      <div className="pt-32 pb-8 container-page text-center">
        <h1 className="section-heading">{lang === "mr" ? "उत्पादन श्रेणी" : "Product Categories"}</h1>
        <p className="font-marathi text-ink-800/70 dark:text-cream-100/70 mt-3 max-w-xl mx-auto">
          {lang === "mr"
            ? "आमच्या दुकानात उपलब्ध असलेल्या सर्व श्रेणी येथे पहा."
            : "Browse every category available at our store."}
        </p>
      </div>

      <div className="container-page pb-20">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5">
          {categories.map((cat, i) => (
            <CategoryCard key={cat.id} category={cat} index={i} />
          ))}
        </div>
      </div>

      <SpiceRibbon />
    </>
  );
}
