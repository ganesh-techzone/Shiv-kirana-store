import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Search, Phone, Languages, Sun, Moon, Leaf } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import { STORE, whatsappLink, DEFAULT_WHATSAPP_MESSAGE_MR, DEFAULT_WHATSAPP_MESSAGE_EN } from "../utils/constants";
import WhatsAppIcon from "./icons/WhatsAppIcon";

const navItemsMr = [
  { to: "/", label: "मुख्यपान" },
  { to: "/products", label: "उत्पादने" },
  { to: "/categories", label: "श्रेणी" },
  { to: "/gallery", label: "गॅलरी" },
  { to: "/about", label: "आमच्याबद्दल" },
  { to: "/contact", label: "संपर्क" },
];

const navItemsEn = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/categories", label: "Categories" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const { lang, toggleLang } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const navItems = lang === "mr" ? navItemsMr : navItemsEn;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/products?q=${encodeURIComponent(query)}`);
    setSearchOpen(false);
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-glass py-2" : "bg-transparent py-4"
      }`}
    >
      <nav className="container-page flex items-center justify-between gap-3" aria-label="मुख्य नेव्हिगेशन">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2 shrink-0" aria-label="शिव किराणा स्टोअर - मुख्यपान">
          <span className="grid place-items-center w-10 h-10 rounded-2xl bg-leaf-600 text-cream-50 shadow-card">
            <Leaf size={20} strokeWidth={2.5} />
          </span>
          <span className="font-display font-bold leading-tight">
            <span className="block text-lg text-leaf-700 dark:text-leaf-200">
              {lang === "mr" ? STORE.nameMr : STORE.nameEn}
            </span>
            <span className="hidden sm:block text-[11px] font-body font-medium text-saffron-600 dark:text-saffron-300 tracking-wide">
              {lang === "mr" ? "गुणवत्तेची खात्री" : "Quality you can trust"}
            </span>
          </span>
        </NavLink>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-1">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `px-3 py-2 rounded-xl font-marathi text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-leaf-600 text-cream-50"
                      : "text-ink-800 dark:text-cream-100 hover:bg-leaf-100 dark:hover:bg-leaf-800/40"
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setSearchOpen((s) => !s)}
            aria-label={lang === "mr" ? "शोधा" : "Search"}
            className="grid place-items-center w-9 h-9 rounded-full hover:bg-leaf-100 dark:hover:bg-leaf-800/40 text-ink-800 dark:text-cream-100"
          >
            <Search size={18} />
          </button>

          <button
            onClick={toggleLang}
            aria-label="भाषा बदला / Switch language"
            className="hidden sm:flex items-center gap-1 px-2.5 h-9 rounded-full border border-leaf-300 dark:border-leaf-700 text-xs font-semibold text-leaf-700 dark:text-leaf-200 hover:bg-leaf-100 dark:hover:bg-leaf-800/40"
          >
            <Languages size={14} />
            {lang === "mr" ? "EN" : "मर"}
          </button>

          <button
            onClick={toggleTheme}
            aria-label={theme === "light" ? "Dark mode" : "Light mode"}
            className="grid place-items-center w-9 h-9 rounded-full hover:bg-leaf-100 dark:hover:bg-leaf-800/40 text-ink-800 dark:text-cream-100"
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <a
            href={`tel:${STORE.phoneTel}`}
            aria-label={lang === "mr" ? "कॉल करा" : "Call now"}
            className="hidden md:grid place-items-center w-9 h-9 rounded-full bg-leaf-600 text-cream-50 hover:bg-leaf-700 transition-colors"
          >
            <Phone size={16} />
          </a>

          <a
            href={whatsappLink(lang === "mr" ? DEFAULT_WHATSAPP_MESSAGE_MR : DEFAULT_WHATSAPP_MESSAGE_EN)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="hidden md:grid place-items-center w-9 h-9 rounded-full bg-[#25D366] text-white hover:brightness-95 transition-all"
          >
            <WhatsAppIcon className="w-4 h-4" />
          </a>

          <button
            onClick={() => setMenuOpen((m) => !m)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="lg:hidden grid place-items-center w-9 h-9 rounded-full hover:bg-leaf-100 dark:hover:bg-leaf-800/40 text-ink-800 dark:text-cream-100"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Search bar */}
      <AnimatePresence>
        {searchOpen && (
          <motion.form
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            onSubmit={handleSearchSubmit}
            className="container-page overflow-hidden"
          >
            <div className="mt-3 flex items-center gap-2 glass rounded-2xl px-4 py-2 shadow-soft">
              <Search size={18} className="text-leaf-600 shrink-0" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                type="search"
                placeholder={lang === "mr" ? "उत्पादन शोधा उदा. तांदूळ, मसाला..." : "Search products e.g. rice, masala..."}
                className="w-full bg-transparent outline-none py-2 font-marathi text-sm placeholder:text-ink-800/50 dark:text-cream-100"
              />
              <button
                type="submit"
                className="text-sm font-semibold text-leaf-700 dark:text-leaf-300 shrink-0"
              >
                {lang === "mr" ? "शोधा" : "Go"}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden"
          >
            <div className="container-page pt-3 pb-4">
              <ul className="glass rounded-2xl p-2 shadow-soft flex flex-col gap-1">
                {navItems.map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      onClick={() => setMenuOpen(false)}
                      className={({ isActive }) =>
                        `block px-4 py-2.5 rounded-xl font-marathi font-medium ${
                          isActive
                            ? "bg-leaf-600 text-cream-50"
                            : "text-ink-800 dark:text-cream-100 hover:bg-leaf-100 dark:hover:bg-leaf-800/40"
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
                <li className="flex gap-2 px-2 pt-2">
                  <a
                    href={`tel:${STORE.phoneTel}`}
                    className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-leaf-600 text-cream-50 py-2.5 font-medium"
                  >
                    <Phone size={16} /> {lang === "mr" ? "कॉल करा" : "Call"}
                  </a>
                  <a
                    href={whatsappLink(lang === "mr" ? DEFAULT_WHATSAPP_MESSAGE_MR : DEFAULT_WHATSAPP_MESSAGE_EN)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 rounded-xl bg-[#25D366] text-white py-2.5 font-medium"
                  >
                    <WhatsAppIcon className="w-4 h-4" /> WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
