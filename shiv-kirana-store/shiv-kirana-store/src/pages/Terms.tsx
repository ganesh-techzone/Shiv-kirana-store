import SEO from "../components/SEO";
import { useLanguage } from "../context/LanguageContext";

export default function Terms() {
  const { lang } = useLanguage();

  return (
    <>
      <SEO
        title={lang === "mr" ? "नियम व अटी" : "Terms & Conditions"}
        description="शिव किराणा स्टोअरचे नियम व अटी."
        path="/terms-and-conditions"
      />
      <div className="pt-32 pb-20 container-page max-w-3xl">
        <h1 className="section-heading mb-8">{lang === "mr" ? "नियम व अटी" : "Terms & Conditions"}</h1>

        {lang === "mr" ? (
          <div className="font-marathi space-y-5 text-ink-800/85 dark:text-cream-100/85 leading-relaxed">
            <p>
              या वेबसाइटला भेट देऊन आणि वापरून, तुम्ही खालील नियम व अटी मान्य करता. कृपया ही वेबसाइट वापरण्यापूर्वी
              काळजीपूर्वक वाचा.
            </p>
            <h2 className="text-xl font-bold text-leaf-700 dark:text-leaf-200">उत्पादन माहिती</h2>
            <p>
              वेबसाइटवर दाखवलेली उत्पादन नावे व चित्रे केवळ माहितीसाठी आहेत. किंमती व उपलब्धता दुकानात बदलू शकते.
              अचूक माहितीसाठी कृपया दुकानाला भेट द्या किंवा संपर्क साधा.
            </p>
            <h2 className="text-xl font-bold text-leaf-700 dark:text-leaf-200">अचूकता</h2>
            <p>
              आम्ही अचूक माहिती देण्याचा प्रयत्न करतो, परंतु उत्पादनांची उपलब्धता व तपशील वेळोवेळी बदलू शकतात
              याची आम्ही हमी देत नाही.
            </p>
            <h2 className="text-xl font-bold text-leaf-700 dark:text-leaf-200">बाह्य दुवे</h2>
            <p>
              ही वेबसाइट गुगल मॅप्स व व्हॉट्सअॅपसारख्या तृतीय-पक्ष सेवांशी जोडलेली आहे. या सेवांच्या स्वतःच्या
              अटी व शर्ती लागू होतात.
            </p>
            <h2 className="text-xl font-bold text-leaf-700 dark:text-leaf-200">बदल</h2>
            <p>आम्ही या अटींमध्ये वेळोवेळी बदल करण्याचा अधिकार राखून ठेवतो.</p>
            <p className="text-sm text-ink-800/50 dark:text-cream-100/50 pt-4">शेवटचे अद्ययावत: जुलै २०२६</p>
          </div>
        ) : (
          <div className="space-y-5 text-ink-800/85 dark:text-cream-100/85 leading-relaxed">
            <p>
              By visiting and using this website, you agree to the following terms and conditions. Please read them
              carefully before using this site.
            </p>
            <h2 className="text-xl font-bold text-leaf-700 dark:text-leaf-200">Product Information</h2>
            <p>
              Product names and images shown on this website are for informational purposes only. Pricing and
              availability may vary in-store. Please visit or contact the store for accurate details.
            </p>
            <h2 className="text-xl font-bold text-leaf-700 dark:text-leaf-200">Accuracy</h2>
            <p>
              We strive to keep information accurate, but we do not guarantee that product availability and details
              will always be up to date.
            </p>
            <h2 className="text-xl font-bold text-leaf-700 dark:text-leaf-200">External Links</h2>
            <p>
              This website links to third-party services such as Google Maps and WhatsApp. These services have their
              own terms and conditions.
            </p>
            <h2 className="text-xl font-bold text-leaf-700 dark:text-leaf-200">Changes</h2>
            <p>We reserve the right to modify these terms at any time.</p>
            <p className="text-sm text-ink-800/50 dark:text-cream-100/50 pt-4">Last updated: July 2026</p>
          </div>
        )}
      </div>
    </>
  );
}
