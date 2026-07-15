import { Link } from "react-router-dom";
import { MapPin, Phone, Clock, Leaf, Facebook, Instagram, Youtube } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { STORE, whatsappLink, DEFAULT_WHATSAPP_MESSAGE_MR, DEFAULT_WHATSAPP_MESSAGE_EN, BUSINESS_HOURS } from "../utils/constants";
import { categories } from "../data/categories";
import WhatsAppIcon from "./icons/WhatsAppIcon";

export default function Footer() {
  const { lang, t } = useLanguage();
  const year = new Date().getFullYear();
  const hours = lang === "mr" ? BUSINESS_HOURS.mr : BUSINESS_HOURS.en;

  const quickLinks =
    lang === "mr"
      ? [
          { to: "/", label: "मुख्यपान" },
          { to: "/products", label: "उत्पादने" },
          { to: "/about", label: "आमच्याबद्दल" },
          { to: "/gallery", label: "गॅलरी" },
          { to: "/faqs", label: "प्रश्नोत्तरे" },
          { to: "/contact", label: "संपर्क" },
        ]
      : [
          { to: "/", label: "Home" },
          { to: "/products", label: "Products" },
          { to: "/about", label: "About" },
          { to: "/gallery", label: "Gallery" },
          { to: "/faqs", label: "FAQs" },
          { to: "/contact", label: "Contact" },
        ];

  return (
    <footer className="bg-leaf-900 text-cream-100 mt-24">
      <div className="container-page py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="grid place-items-center w-10 h-10 rounded-2xl bg-saffron-400 text-ink-900">
              <Leaf size={20} strokeWidth={2.5} />
            </span>
            <span className="font-display font-bold text-lg">{lang === "mr" ? STORE.nameMr : STORE.nameEn}</span>
          </div>
          <p className="font-marathi text-sm text-cream-200/80 leading-relaxed">
            {lang === "mr"
              ? "गुणवत्तेची खात्री, विश्वासाची परंपरा. ब्रह्मणगावातील तुमचे स्थानिक व विश्वासू किराणा दुकान."
              : "Quality you can trust, a tradition of reliability. Your local, trusted grocery store in Brahmangaon."}
          </p>
          <div className="flex gap-2 mt-5">
            <a href="#" aria-label="Facebook" className="grid place-items-center w-9 h-9 rounded-full bg-leaf-800 hover:bg-saffron-400 hover:text-ink-900 transition-colors">
              <Facebook size={16} />
            </a>
            <a href="#" aria-label="Instagram" className="grid place-items-center w-9 h-9 rounded-full bg-leaf-800 hover:bg-saffron-400 hover:text-ink-900 transition-colors">
              <Instagram size={16} />
            </a>
            <a href="#" aria-label="YouTube" className="grid place-items-center w-9 h-9 rounded-full bg-leaf-800 hover:bg-saffron-400 hover:text-ink-900 transition-colors">
              <Youtube size={16} />
            </a>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h3 className="font-marathi font-semibold text-saffron-300 mb-4">
            {lang === "mr" ? "द्रुत दुवे" : "Quick Links"}
          </h3>
          <ul className="space-y-2">
            {quickLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="font-marathi text-sm text-cream-200/85 hover:text-saffron-300 transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="font-marathi font-semibold text-saffron-300 mb-4">
            {lang === "mr" ? "श्रेणी" : "Categories"}
          </h3>
          <ul className="space-y-2 max-h-40 overflow-hidden">
            {categories.slice(0, 6).map((c) => (
              <li key={c.id}>
                <Link to={`/categories#${c.id}`} className="font-marathi text-sm text-cream-200/85 hover:text-saffron-300 transition-colors">
                  {t(c.name)}
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/categories" className="inline-block mt-2 text-xs font-semibold text-saffron-300 underline underline-offset-2">
            {lang === "mr" ? "सर्व पहा →" : "View all →"}
          </Link>
        </div>

        {/* Contact + hours */}
        <div>
          <h3 className="font-marathi font-semibold text-saffron-300 mb-4">
            {lang === "mr" ? "संपर्क माहिती" : "Contact Info"}
          </h3>
          <ul className="space-y-3 text-sm font-marathi text-cream-200/85">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-saffron-300" />
              <span>{lang === "mr" ? STORE.locationMr : STORE.locationEn}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="shrink-0 text-saffron-300" />
              <a href={`tel:${STORE.phoneTel}`} className="hover:text-saffron-300">
                {STORE.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Clock size={16} className="mt-0.5 shrink-0 text-saffron-300" />
              <span className="space-y-0.5">
                {hours.map((h) => (
                  <span key={h.day} className="block">
                    {h.day}: {h.time}
                  </span>
                ))}
              </span>
            </li>
          </ul>
          <div className="flex gap-2 mt-4">
            <a
              href={whatsappLink(lang === "mr" ? DEFAULT_WHATSAPP_MESSAGE_MR : DEFAULT_WHATSAPP_MESSAGE_EN)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#25D366] text-white text-xs font-semibold"
            >
              <WhatsAppIcon className="w-4 h-4" /> WhatsApp
            </a>
            <a
              href={STORE.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-leaf-700 text-cream-100 text-xs font-semibold"
            >
              <MapPin size={14} /> {lang === "mr" ? "नकाशा" : "Map"}
            </a>
          </div>
        </div>
      </div>

      {/* Map embed */}
      <div className="container-page pb-10">
        <div className="rounded-3xl overflow-hidden shadow-soft border border-leaf-800">
          <iframe
            title="Shiv Kirana Store Map"
            src={STORE.mapsEmbedSrc}
            width="100%"
            height="240"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full grayscale-0"
          />
        </div>
      </div>

      <div className="border-t border-leaf-800">
        <div className="container-page py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-cream-200/70">
          <p className="font-marathi">
            © {year} {lang === "mr" ? STORE.nameMr : STORE.nameEn}.{" "}
            {lang === "mr" ? "सर्व हक्क राखीव." : "All rights reserved."}
          </p>
          <p>
            {lang === "mr" ? "डिझाईन व विकास" : "Designed & developed by"}{" "}
            <span className="font-semibold text-saffron-300">By Ganesh Gore</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
