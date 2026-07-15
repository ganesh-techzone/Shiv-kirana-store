import { useLanguage } from "../context/LanguageContext";

const wordsMr = [
  "तांदूळ", "•", "हळद", "•", "मसाला", "•", "जिरे", "•", "मिरची", "•", "चहा", "•",
  "साखर", "•", "डाळी", "•", "तेल", "•", "धणे", "•", "गरम मसाला", "•", "सुका मेवा", "•",
];
const wordsEn = [
  "RICE", "•", "TURMERIC", "•", "MASALA", "•", "CUMIN", "•", "CHILLI", "•", "TEA", "•",
  "SUGAR", "•", "PULSES", "•", "OIL", "•", "CORIANDER", "•", "GARAM MASALA", "•", "DRY FRUITS", "•",
];

/**
 * The page's signature element: an infinite dotted ribbon of shelf staples,
 * styled like a hand-lettered grocer's chalkboard strip. Appears between
 * sections to echo the store's own shelves rather than a generic divider.
 */
export default function SpiceRibbon() {
  const { lang } = useLanguage();
  const words = lang === "mr" ? wordsMr : wordsEn;
  const doubled = [...words, ...words];

  return (
    <div
      className="relative overflow-hidden bg-masala-500 py-3 border-y-4 border-dashed border-saffron-300/60"
      aria-hidden="true"
    >
      <div className="marquee-track">
        {doubled.map((w, i) => (
          <span
            key={i}
            className={`mx-4 shrink-0 font-marathi text-sm sm:text-base font-bold tracking-wide ${
              w === "•" ? "text-saffron-200/70" : "text-cream-50"
            }`}
          >
            {w}
          </span>
        ))}
      </div>
    </div>
  );
}
