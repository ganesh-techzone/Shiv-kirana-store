import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Phone, MapPin, User, Clock } from "lucide-react";
import SEO from "../components/SEO";
import WhatsAppIcon from "../components/icons/WhatsAppIcon";
import { useLanguage } from "../context/LanguageContext";
import { STORE, whatsappLink, BUSINESS_HOURS } from "../utils/constants";

interface ContactFormData {
  name: string;
  phone: string;
  message: string;
}

export default function Contact() {
  const { lang } = useLanguage();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm<ContactFormData>();

  const hours = lang === "mr" ? BUSINESS_HOURS.mr : BUSINESS_HOURS.en;

  const onSubmit = (data: ContactFormData) => {
    // Route the enquiry straight into WhatsApp so the owner receives it instantly.
    const composedMessage =
      lang === "mr"
        ? `नमस्कार, माझे नाव ${data.name} आहे (फोन: ${data.phone}).\n${data.message}`
        : `Hello, my name is ${data.name} (Phone: ${data.phone}).\n${data.message}`;

    window.open(whatsappLink(composedMessage), "_blank", "noopener,noreferrer");
    reset();
  };

  return (
    <>
      <SEO
        title={lang === "mr" ? "संपर्क" : "Contact"}
        description="शिव किराणा स्टोअरशी संपर्क साधा - ब्रह्मणगाव, महाराष्ट्र. फोन, व्हॉट्सअॅप किंवा नकाशाद्वारे आमच्याशी जोडले जा."
        path="/contact"
      />
      <div className="pt-32 pb-20 container-page">
        <div className="text-center mb-12">
          <h1 className="section-heading">{lang === "mr" ? "आमच्याशी संपर्क साधा" : "Get in Touch"}</h1>
          <p className="font-marathi text-ink-800/70 dark:text-cream-100/70 mt-3 max-w-lg mx-auto">
            {lang === "mr"
              ? "काही प्रश्न आहेत? आम्हाला कॉल करा, व्हॉट्सअॅप करा किंवा खाली दिलेला फॉर्म भरा."
              : "Have a question? Call us, message on WhatsApp, or fill the form below."}
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Info card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 rounded-4xl bg-leaf-700 text-cream-50 p-8 shadow-soft flex flex-col gap-6"
          >
            <div>
              <h2 className="font-marathi font-bold text-2xl">{lang === "mr" ? STORE.nameMr : STORE.nameEn}</h2>
              <p className="font-marathi text-cream-100/80 mt-1">{lang === "mr" ? STORE.locationMr : STORE.locationEn}</p>
            </div>

            <div className="flex items-start gap-3">
              <User size={18} className="mt-0.5 text-saffron-300 shrink-0" />
              <div>
                <p className="text-xs uppercase tracking-wide text-cream-100/60">{lang === "mr" ? "मालक" : "Owner"}</p>
                <p className="font-marathi font-semibold">{STORE.ownerMr}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone size={18} className="mt-0.5 text-saffron-300 shrink-0" />
              <div>
                <p className="text-xs uppercase tracking-wide text-cream-100/60">{lang === "mr" ? "फोन" : "Phone"}</p>
                <a href={`tel:${STORE.phoneTel}`} className="font-semibold hover:text-saffron-300">
                  {STORE.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock size={18} className="mt-0.5 text-saffron-300 shrink-0" />
              <div>
                <p className="text-xs uppercase tracking-wide text-cream-100/60 mb-1">
                  {lang === "mr" ? "वेळा" : "Hours"}
                </p>
                {hours.map((h) => (
                  <p key={h.day} className="font-marathi text-sm">
                    {h.day}: {h.time}
                  </p>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-2">
              <a
                href={`tel:${STORE.phoneTel}`}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-cream-50 text-leaf-700 font-marathi font-semibold text-sm"
              >
                <Phone size={16} /> {lang === "mr" ? "आत्ताच कॉल करा" : "Call Now"}
              </a>
              <a
                href={whatsappLink(
                  lang === "mr" ? "नमस्कार शिव किराणा स्टोअर, मला माहिती हवी आहे." : "Hello Shiv Kirana Store, I need some information."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] text-white font-marathi font-semibold text-sm"
              >
                <WhatsAppIcon className="w-4 h-4" /> WhatsApp
              </a>
              <a
                href={STORE.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-saffron-400 text-ink-900 font-marathi font-semibold text-sm"
              >
                <MapPin size={16} /> {lang === "mr" ? "गुगल मॅप्समध्ये उघडा" : "Open in Google Maps"}
              </a>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSubmit(onSubmit)}
            className="lg:col-span-3 rounded-4xl bg-white/80 dark:bg-leaf-800/30 p-8 shadow-card border border-leaf-100 dark:border-leaf-800 space-y-5"
          >
            <div>
              <label htmlFor="name" className="font-marathi font-medium text-sm block mb-1.5">
                {lang === "mr" ? "तुमचे नाव" : "Your Name"}
              </label>
              <input
                id="name"
                {...register("name", { required: true })}
                className="w-full rounded-xl border border-leaf-200 dark:border-leaf-700 bg-transparent px-4 py-2.5 font-marathi outline-none focus:border-leaf-500"
                placeholder={lang === "mr" ? "उदा. रमेश जाधव" : "e.g. Ramesh Jadhav"}
              />
              {errors.name && (
                <p className="text-xs text-masala-500 mt-1">{lang === "mr" ? "कृपया नाव टाका" : "Name is required"}</p>
              )}
            </div>

            <div>
              <label htmlFor="phone" className="font-marathi font-medium text-sm block mb-1.5">
                {lang === "mr" ? "फोन नंबर" : "Phone Number"}
              </label>
              <input
                id="phone"
                type="tel"
                {...register("phone", { required: true, minLength: 10 })}
                className="w-full rounded-xl border border-leaf-200 dark:border-leaf-700 bg-transparent px-4 py-2.5 font-marathi outline-none focus:border-leaf-500"
                placeholder="+91 XXXXX XXXXX"
              />
              {errors.phone && (
                <p className="text-xs text-masala-500 mt-1">
                  {lang === "mr" ? "कृपया वैध फोन नंबर टाका" : "Please enter a valid phone number"}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="message" className="font-marathi font-medium text-sm block mb-1.5">
                {lang === "mr" ? "तुमचा संदेश" : "Your Message"}
              </label>
              <textarea
                id="message"
                rows={4}
                {...register("message", { required: true })}
                className="w-full rounded-xl border border-leaf-200 dark:border-leaf-700 bg-transparent px-4 py-2.5 font-marathi outline-none focus:border-leaf-500 resize-none"
                placeholder={lang === "mr" ? "तुमची चौकशी येथे लिहा..." : "Write your enquiry here..."}
              />
              {errors.message && (
                <p className="text-xs text-masala-500 mt-1">{lang === "mr" ? "कृपया संदेश टाका" : "Message is required"}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-leaf-600 hover:bg-leaf-700 text-cream-50 font-marathi font-semibold py-3 transition-colors"
            >
              <WhatsAppIcon className="w-4 h-4" />
              {lang === "mr" ? "WhatsApp वर पाठवा" : "Send via WhatsApp"}
            </button>

            {isSubmitSuccessful && (
              <p className="text-sm text-leaf-600 dark:text-leaf-300 font-marathi text-center">
                {lang === "mr" ? "WhatsApp उघडत आहे…" : "Opening WhatsApp…"}
              </p>
            )}
          </motion.form>
        </div>

        {/* Map */}
        <div className="mt-10 rounded-4xl overflow-hidden shadow-soft border border-leaf-100 dark:border-leaf-800">
          <iframe
            title="Shiv Kirana Store Location"
            src={STORE.mapsEmbedSrc}
            width="100%"
            height="360"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full"
          />
        </div>
      </div>
    </>
  );
}
