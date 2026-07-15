import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, X } from "lucide-react";
import SEO from "../components/SEO";
import CategoryCard from "../components/CategoryCard";
import { useLanguage } from "../context/LanguageContext";
import { useDebounce } from "../hooks/useDebounce";
import { products } from "../data/products";
import { categories } from "../data/categories";

export default function Products() {
  const { lang, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const debouncedQuery = useDebounce(query, 200);

  useEffect(() => {
    const q = searchParams.get("q");
    if (q) setQuery(q);
  }, [searchParams]);

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCategory = activeCategory === "all" || p.categoryId === activeCategory;
      const matchesQuery =
        debouncedQuery.trim() === "" ||
        p.name.mr.includes(debouncedQuery) ||
        p.name.en.toLowerCase().includes(debouncedQuery.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, debouncedQuery]);

  const clearSearch = () => {
    setQuery("");
    setSearchParams({});
  };

  return (
    <>
      <SEO
        title={lang === "mr" ? "उत्पादने" : "Products"}
        description="शिव किराणा स्टोअरमधील सर्व उत्पादने - तांदूळ, मसाले, तेल, डाळी आणि दैनंदिन गरजेच्या वस्तू."
        path="/products"
      />
      <div className="pt-32 pb-20 container-page">
        <div className="text-center mb-10">
          <h1 className="section-heading">{lang === "mr" ? "आमची उत्पादने" : "Our Products"}</h1>
          <p className="font-marathi text-ink-800/70 dark:text-cream-100/70 mt-3 max-w-lg mx-auto">
            {lang === "mr"
              ? "किंमतींबाबत माहितीसाठी कृपया दुकानात भेट द्या किंवा आम्हाला कॉल/व्हॉट्सअॅप करा."
              : "For pricing details, please visit the store or reach us via call/WhatsApp."}
          </p>
        </div>

        {/* Search */}
        <div className="max-w-xl mx-auto mb-8">
          <div className="flex items-center gap-2 glass rounded-2xl px-4 py-3 shadow-soft">
            <Search size={18} className="text-leaf-600 shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              type="search"
              placeholder={lang === "mr" ? "उत्पादन शोधा..." : "Search products..."}
              className="w-full bg-transparent outline-none font-marathi text-sm placeholder:text-ink-800/50 dark:text-cream-100"
            />
            {query && (
              <button onClick={clearSearch} aria-label="Clear search" className="text-ink-800/50 dark:text-cream-100/50">
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Category filter chips */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-4 py-1.5 rounded-full text-sm font-marathi font-medium transition-colors ${
              activeCategory === "all"
                ? "bg-leaf-600 text-cream-50"
                : "bg-leaf-100 dark:bg-leaf-800/40 text-ink-800 dark:text-cream-100"
            }`}
          >
            {lang === "mr" ? "सर्व" : "All"}
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveCategory(c.id)}
              className={`px-4 py-1.5 rounded-full text-sm font-marathi font-medium transition-colors ${
                activeCategory === c.id
                  ? "bg-leaf-600 text-cream-50"
                  : "bg-leaf-100 dark:bg-leaf-800/40 text-ink-800 dark:text-cream-100"
              }`}
            >
              {t(c.name)}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 font-marathi text-ink-800/60 dark:text-cream-100/60"
          >
            {lang === "mr"
              ? "कोणतेही उत्पादन सापडले नाही. कृपया दुसरा शब्द वापरून पहा."
              : "No products found. Please try a different search term."}
          </motion.div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-5">
            {filtered.map((p, i) => (
              <CategoryCard
                key={p.id}
                category={{ id: p.id, name: p.name, image: p.image }}
                index={i}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}
