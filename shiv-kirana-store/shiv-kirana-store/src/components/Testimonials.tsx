import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { Star, Quote } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { testimonials } from "../data/testimonials";

import "swiper/css";
import "swiper/css/pagination";

export default function Testimonials() {
  const { lang, t } = useLanguage();

  return (
    <section className="container-page py-20">
      <div className="text-center mb-12">
        <h2 className="section-heading">
          {lang === "mr" ? "ग्राहकांचे अनुभव" : "What Our Customers Say"}
        </h2>
        <p className="font-marathi text-ink-800/70 dark:text-cream-100/70 mt-3">
          {lang === "mr" ? "आमच्या ग्राहकांच्या मनातील शब्द" : "Straight from the hearts of our shoppers"}
        </p>
      </div>

      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={24}
        slidesPerView={1}
        autoplay={{ delay: 4500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        breakpoints={{
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="!pb-12"
      >
        {testimonials.map((item) => (
          <SwiperSlide key={item.id}>
            <div className="h-full flex flex-col bg-white/80 dark:bg-leaf-800/30 rounded-3xl p-6 shadow-card border border-leaf-100 dark:border-leaf-800">
              <Quote className="text-saffron-400" size={28} />
              <p className="font-marathi text-ink-800 dark:text-cream-100 mt-3 flex-1 leading-relaxed">
                “{t(item.quote)}”
              </p>
              <div className="flex items-center gap-1 mt-4">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <Star key={i} size={14} className="fill-saffron-400 text-saffron-400" />
                ))}
              </div>
              <div className="mt-2">
                <p className="font-marathi font-semibold text-ink-800 dark:text-cream-50">{item.name}</p>
                <p className="text-xs text-ink-800/60 dark:text-cream-100/60 font-marathi">{t(item.location)}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
