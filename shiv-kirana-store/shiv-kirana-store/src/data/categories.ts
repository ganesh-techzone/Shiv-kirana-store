import { IMAGES } from "../utils/images";
import type { Category } from "../types";

export const categories: Category[] = [
  { id: "rice", name: { mr: "तांदूळ", en: "Rice" }, image: IMAGES.rice },
  { id: "sugar", name: { mr: "साखर", en: "Sugar" }, image: IMAGES.sugar },
  { id: "oil", name: { mr: "खाद्यतेल", en: "Cooking Oil" }, image: IMAGES.oil },
  { id: "wheat", name: { mr: "गहू", en: "Wheat" }, image: IMAGES.wheat },
  { id: "atta", name: { mr: "आटा / पीठ", en: "Atta / Flour" }, image: IMAGES.atta },
  { id: "pulses", name: { mr: "डाळी", en: "Pulses" }, image: IMAGES.pulses },
  { id: "spices", name: { mr: "मसाले", en: "Spices" }, image: IMAGES.spicesBowls },
  { id: "chicken-masala", name: { mr: "चिकन मसाला", en: "Chicken Masala" }, image: IMAGES.chickenMasala },
  { id: "mutton-masala", name: { mr: "मटण मसाला", en: "Mutton Masala" }, image: IMAGES.muttonMasala },
  { id: "tea", name: { mr: "चहा", en: "Tea" }, image: IMAGES.tea },
  { id: "coffee", name: { mr: "कॉफी", en: "Coffee" }, image: IMAGES.coffee },
  { id: "biscuits", name: { mr: "बिस्कीट", en: "Biscuits" }, image: IMAGES.biscuits },
  { id: "snacks", name: { mr: "नाश्ता / स्नॅक्स", en: "Snacks" }, image: IMAGES.snacks },
  { id: "chocolates", name: { mr: "चॉकलेट्स", en: "Chocolates" }, image: IMAGES.chocolates },
  { id: "dry-fruits", name: { mr: "सुका मेवा", en: "Dry Fruits" }, image: IMAGES.dryFruits },
  { id: "pickles", name: { mr: "लोणचे", en: "Pickles" }, image: IMAGES.pickles },
  { id: "soap", name: { mr: "साबण", en: "Soap" }, image: IMAGES.soap },
  { id: "shampoo", name: { mr: "शाम्पू", en: "Shampoo" }, image: IMAGES.shampoo },
  { id: "toothpaste", name: { mr: "टूथपेस्ट", en: "Toothpaste" }, image: IMAGES.toothpaste },
  { id: "detergent", name: { mr: "डिटर्जंट", en: "Detergent" }, image: IMAGES.detergent },
  { id: "cleaning", name: { mr: "स्वच्छता साहित्य", en: "Cleaning Products" }, image: IMAGES.cleaning },
  { id: "incense", name: { mr: "उदबत्ती", en: "Incense Sticks" }, image: IMAGES.incense },
  { id: "household", name: { mr: "घरगुती गरजेच्या वस्तू", en: "Household Essentials" }, image: IMAGES.household },
];

export const findCategory = (id: string) => categories.find((c) => c.id === id);
