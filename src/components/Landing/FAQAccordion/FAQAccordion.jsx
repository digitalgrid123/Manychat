import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";

export default function FAQAccordion() {
  const t = useTranslations("faqAccordion");
  const [expanded, setExpanded] = useState(null);

  const faqs = [
    {
      id: 0,
      question: t("faqs.0.question"),
      answer: t("faqs.0.answer"),
    },
    {
      id: 1,
      question: t("faqs.1.question"),
      answer: t("faqs.1.answer"),
    },
    {
      id: 2,
      question: t("faqs.2.question"),
      answer: t("faqs.2.answer"),
    },
    {
      id: 3,
      question: t("faqs.3.question"),
      answer: t("faqs.3.answer"),
    },
  ];

  const toggleExpanded = (id) => {
    setExpanded(expanded === id ? null : id);
  };

  return (
    <section className="py-16 lg:py-24 flex justify-center bg-black text-white">
      <div className="w-full max-w-7xl px-4 md:px-8">
        <div className="mx-auto flex max-w-2xl flex-col justify-center text-center mb-12 md:mb-16">
          <div className="relative w-24 md:w-32 h-24 md:h-32 mx-auto mb-4 md:mb-6">
            <Image
              src="/assets/images/instagram-faq-icon.svg"
              alt="FAQ icon"
              fill
              style={{ objectFit: "contain" }}
            />
          </div>
          <h2 className="text-7xl font-bold tracking-tight font-gravity">
            {t("heading")}
          </h2>
        </div>

        <div className="mx-auto max-w-3xl">
          {faqs.map((faq) => (
            <div key={faq.id} className="border-b border-white/25">
              <button
                onClick={() => toggleExpanded(faq.id)}
                className="flex w-full items-center justify-between text-left py-8 pr-4 group transition-all duration-300 hover:pl-2 font-rooftop"
              >
                <h3 className="text-base md:text-xl font-normal flex-1 group-hover:translate-x-1 transition-transform duration-300">
                  {faq.question}
                </h3>
                <div
                  className={`relative w-5 h-5 ml-4 transition-transform duration-300 ${
                    expanded === faq.id ? "rotate-180" : ""
                  }`}
                >
                  <Image
                    src="/assets/icons/mc-arrow-white.svg"
                    alt="Chevron down"
                    fill
                    style={{ objectFit: "contain" }}
                  />
                </div>
              </button>

              <div
                className={`overflow-hidden transition-[max-height] duration-500 ease-in-out ${
                  expanded === faq.id ? "max-h-96" : "max-h-0"
                }`}
              >
                <div className="pb-8 pr-4 text-white/60 text-base leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
