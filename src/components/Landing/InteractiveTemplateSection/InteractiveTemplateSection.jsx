import Button from "@/components/common/Button/Button";
import React, { useState } from "react";
import { useTranslations } from "next-intl";

export default function InteractiveTemplateSection() {
  const t = useTranslations("interactiveTemplates");

  const templates = [
    {
      id: 1,
      title: t("templates.0.title"),
      description: t("templates.0.description"),
      video:
        "https://mccdn.me/martcdn/next-lp/contents/creators-b/templates_05.mp4",
      webm: "https://mccdn.me/martcdn/next-lp/contents/creators-b/templates_05.webm",
    },
    {
      id: 2,
      title: t("templates.1.title"),
      description: t("templates.1.description"),
      video:
        "https://mccdn.me/martcdn/next-lp/contents/creators-b/templates_05.mp4",
      webm: "https://mccdn.me/martcdn/next-lp/contents/creators-b/templates_05.webm",
    },
    {
      id: 3,
      title: t("templates.2.title"),
      description: t("templates.2.description"),
      video:
        "https://mccdn.me/martcdn/next-lp/contents/creators-b/templates_05.mp4",
      webm: "https://mccdn.me/martcdn/next-lp/contents/creators-b/templates_05.webm",
    },
    {
      id: 4,
      title: t("templates.3.title"),
      description: t("templates.3.description"),
      video:
        "https://mccdn.me/martcdn/next-lp/contents/creators-b/templates_05.mp4",
      webm: "https://mccdn.me/martcdn/next-lp/contents/creators-b/templates_05.webm",
    },
    {
      id: 5,
      title: t("templates.4.title"),
      description: t("templates.4.description"),
      video:
        "https://mccdn.me/martcdn/next-lp/contents/creators-b/templates_05.mp4",
      webm: "https://mccdn.me/martcdn/next-lp/contents/creators-b/templates_05.webm",
    },
  ];

  const [activeTemplate, setActiveTemplate] = useState(templates[0]);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleTemplateClick = (template) => {
    if (template.id !== activeTemplate.id) {
      setIsAnimating(true);
      setTimeout(() => {
        setActiveTemplate(template);
        setIsAnimating(false);
      }, 300);
    }
  };

  return (
    <>
      <div className="w-full flex items-center justify-center p-4 ">
        <div className="w-full max-w-[1400px]">
          <div className="w-full h-[600px] lg:h-[700px] bg-electric-magenta overflow-hidden bg-template-graid-pattern">
            <div className="relative flex flex-col lg:flex-row h-full content-above-template-grid">
              <div className="lg:w-[360px] xl:w-[400px] p-4 lg:p-6 xl:p-10 shrink-0 h-full overflow-auto absolute left-2 z-50">
                <div className="bg-white rounded-3xl p-4 lg:p-6 xl:p-8 h-full flex flex-col shadow-xl min-h-0">
                  <h2 className="text-[28px] font-rooftop font-bold mb-4">
                    {t("heading")}
                  </h2>

                  <div className="flex flex-col gap-1 flex-1 overflow-y-auto min-h-0">
                    {templates.map((template) => (
                      <div
                        key={template.id}
                        onClick={() => handleTemplateClick(template)}
                        className={`cursor-pointer rounded-xl transition-all duration-300 p-2.5 ${
                          activeTemplate.id === template.id
                            ? "bg-black/5 "
                            : "bg-white hover:bg-black/5"
                        }`}
                      >
                        <h3 className="text-sm font-normal  leading-snug mc-text-caption">
                          {template.title}
                        </h3>
                        <button className="flex items-center text-xs uppercase tracking-wider text-gray-400 hover:text-gray-600 transition-colors">
                          <span>{t("buttons.checkItOut")}</span>
                          <div className="arrow"></div>
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8">
                    <Button
                      variant="dark"
                      bgColor="bg-black"
                      textColor="text-white"
                      padding="py-4 px-8"
                      fontSize="text-sm"
                      tracking="tracking-wider"
                      width="w-full"
                      fontWeight="font-normal"
                    >
                      {t("buttons.getStarted")}
                    </Button>
                  </div>
                </div>
              </div>

              <div className="flex-1 relative flex flex-col justify-center p-4 lg:p-8 xl:p-12 min-h-0 overflow-hidden ml-40">
                <div
                  className={`relative transition-opacity duration-300 ${
                    isAnimating ? "opacity-0" : "opacity-100"
                  }`}
                >
                  <div className="relative w-[250px] mx-auto">
                    <div className="bg-black rounded-[3rem] p-3 shadow-2xl">
                      <div
                        className="bg-black rounded-[2.5rem] overflow-hidden relative"
                        style={{ aspectRatio: "9/19.5" }}
                      >
                        <video
                          key={activeTemplate.id}
                          className="w-full h-full object-cover"
                          autoPlay
                          loop
                          muted
                          playsInline
                        >
                          <source src={activeTemplate.video} type="video/mp4" />
                          <source src={activeTemplate.webm} type="video/webm" />
                        </video>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className={`hidden lg:block absolute top-5 right-3 w-60 text-white transition-opacity duration-300 border-l border-white pl-4 ${
                    isAnimating ? "opacity-0" : "opacity-100"
                  }`}
                >
                  <p className="mc-text-caption  font-light font-rooftop text-sm">
                    {activeTemplate.description}
                  </p>
                </div>

                <div
                  className={`hidden lg:block absolute top-5 right-3 w-60 text-white transition-opacity duration-300 border-l border-white pl-4 ${
                    isAnimating ? "opacity-0" : "opacity-100"
                  }`}
                >
                  <p className="mc-text-caption  font-light font-rooftop text-sm">
                    {activeTemplate.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
