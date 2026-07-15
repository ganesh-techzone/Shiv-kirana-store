import SEO from "../components/SEO";
import { useLanguage } from "../context/LanguageContext";

export default function PrivacyPolicy() {
  const { lang } = useLanguage();

  return (
    <>
      <SEO
        title={lang === "mr" ? "गोपनीयता धोरण" : "Privacy Policy"}
        description="शिव किराणा स्टोअरचे गोपनीयता धोरण."
        path="/privacy-policy"
      />
      <div className="pt-32 pb-20 container-page max-w-3xl">
        <h1 className="section-heading mb-8">{lang === "mr" ? "गोपनीयता धोरण" : "Privacy Policy"}</h1>

        {lang === "mr" ? (
          <div className="font-marathi space-y-5 text-ink-800/85 dark:text-cream-100/85 leading-relaxed">
            <p>
              शिव किराणा स्टोअर ("आम्ही", "आमचे") तुमच्या गोपनीयतेचा आदर करतो. ही वेबसाइट वापरताना तुमच्याकडून
              मिळालेली माहिती (जसे की नाव, फोन नंबर, आणि संदेश) केवळ तुमच्या चौकशीला प्रतिसाद देण्यासाठी वापरली जाते.
            </p>
            <h2 className="text-xl font-bold text-leaf-700 dark:text-leaf-200">आम्ही कोणती माहिती गोळा करतो</h2>
            <p>
              संपर्क फॉर्मद्वारे तुम्ही स्वेच्छेने दिलेली माहिती - नाव, फोन नंबर आणि संदेश - आम्ही गोळा करतो. आम्ही
              कोणतीही आर्थिक माहिती (कार्ड, बँक तपशील) गोळा करत नाही.
            </p>
            <h2 className="text-xl font-bold text-leaf-700 dark:text-leaf-200">माहितीचा वापर</h2>
            <p>
              गोळा केलेली माहिती फक्त तुमच्या चौकशीला उत्तर देण्यासाठी, फोन किंवा व्हॉट्सअॅपद्वारे संपर्क साधण्यासाठी
              वापरली जाते. आम्ही ही माहिती कोणत्याही तिसऱ्या पक्षाला विकत नाही किंवा शेअर करत नाही.
            </p>
            <h2 className="text-xl font-bold text-leaf-700 dark:text-leaf-200">कुकीज</h2>
            <p>
              ही वेबसाइट तुमची भाषा व थीम प्राधान्ये लक्षात ठेवण्यासाठी स्थानिक स्टोरेज वापरते. यामध्ये कोणतीही
              वैयक्तिक ओळख करणारी माहिती साठवली जात नाही.
            </p>
            <h2 className="text-xl font-bold text-leaf-700 dark:text-leaf-200">संपर्क</h2>
            <p>या धोरणाबाबत काही प्रश्न असल्यास, कृपया आमच्याशी फोन किंवा व्हॉट्सअॅपद्वारे संपर्क साधा.</p>
            <p className="text-sm text-ink-800/50 dark:text-cream-100/50 pt-4">शेवटचे अद्ययावत: जुलै २०२६</p>
          </div>
        ) : (
          <div className="space-y-5 text-ink-800/85 dark:text-cream-100/85 leading-relaxed">
            <p>
              Shiv Kirana Store ("we", "our") respects your privacy. Any information you share with us through this
              website (such as your name, phone number, and message) is used solely to respond to your enquiry.
            </p>
            <h2 className="text-xl font-bold text-leaf-700 dark:text-leaf-200">Information We Collect</h2>
            <p>
              We collect information you voluntarily provide through the contact form — your name, phone number, and
              message. We do not collect any financial information such as card or bank details.
            </p>
            <h2 className="text-xl font-bold text-leaf-700 dark:text-leaf-200">How We Use It</h2>
            <p>
              Information collected is used only to respond to your enquiry via phone or WhatsApp. We never sell or
              share your information with third parties.
            </p>
            <h2 className="text-xl font-bold text-leaf-700 dark:text-leaf-200">Cookies</h2>
            <p>
              This website uses local storage to remember your language and theme preferences. No personally
              identifiable information is stored.
            </p>
            <h2 className="text-xl font-bold text-leaf-700 dark:text-leaf-200">Contact</h2>
            <p>If you have questions about this policy, please reach out to us by phone or WhatsApp.</p>
            <p className="text-sm text-ink-800/50 dark:text-cream-100/50 pt-4">Last updated: July 2026</p>
          </div>
        )}
      </div>
    </>
  );
}
