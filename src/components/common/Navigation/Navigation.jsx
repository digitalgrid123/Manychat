"use client";
import { useEffect, useState, useRef } from "react";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import Image from "next/image";
import LanguageSwitcher from "./LanguageSwitcher";
import { Logo } from "./Logo";
import Button from "../Button/Button";
import { Menu, X } from "lucide-react";

export const Navigation = () => {
  const t = useTranslations("navigation");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuHovered, setIsMenuHovered] = useState(false);
  const [hoveredItem, setHoveredItem] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedMobileItem, setExpandedMobileItem] = useState(null);

  const navRef = useRef(null);
  const itemRef = useRef({});

  const [navWidth, setNavWidth] = useState(0);
  const [itemOffset, setItemOffset] = useState(0);

  const menuItems = [
    {
      label: t("menu.product.label"),
      active: true,
      dropdown: [
        {
          label: t("menu.product.dropdown.instagram.label"),
          description: t("menu.product.dropdown.instagram.description"),
          icon: "/assets/icons/instagram.svg",
        },
        {
          label: t("menu.product.dropdown.whatsapp.label"),
          description: t("menu.product.dropdown.whatsapp.description"),
          icon: "/assets/icons/whatsapp.svg",
        },
        {
          label: t("menu.product.dropdown.messenger.label"),
          description: t("menu.product.dropdown.messenger.description"),
          icon: "/assets/icons/messenger.svg",
        },
        {
          label: t("menu.product.dropdown.tiktok.label"),
          description: t("menu.product.dropdown.tiktok.description"),
          icon: "/assets/icons/tiktok.svg",
        },
        {
          label: t("menu.product.dropdown.manychat.label"),
          description: t("menu.product.dropdown.manychat.description"),
          icon: "/assets/icons/ai.svg",
        },
      ],
    },
    { label: t("menu.solutions"), active: false },
    { label: t("menu.agencies"), active: false },
    { label: t("menu.pricing"), active: false },
    { label: t("menu.resources"), active: false },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (navRef.current) setNavWidth(navRef.current.offsetWidth);

    const handleResize = () => {
      if (navRef.current) setNavWidth(navRef.current.offsetWidth);
      if (hoveredItem && itemRef.current[hoveredItem]) {
        const rect = itemRef.current[hoveredItem].getBoundingClientRect();
        const navRect = navRef.current.getBoundingClientRect();
        setItemOffset(rect.left - navRect.left);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [hoveredItem]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const shouldCollapse = isScrolled || isMenuHovered;
  const isDark = isScrolled || isMenuHovered || isMobileMenuOpen;
  const buttonTextColor = isDark ? "text-black" : "text-white";
  const buttonBorderColor = isDark ? "border-black" : "border-white";

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-6 left-1/2 z-50 w-[95%] max-w-[1400px] px-4 sm:px-6 py-3 rounded-lg transition-all duration-500 transform -translate-x-1/2 ${
          isDark ? "bg-white/50 backdrop-blur-[60px]" : "bg-transparent"
        }`}
        onMouseEnter={() => setIsMenuHovered(true)}
        onMouseLeave={() => {
          setIsMenuHovered(false);
          setHoveredItem(null);
        }}
      >
        <div className="relative flex items-center justify-between w-full">
          <div className="flex items-center gap-3 sm:gap-6 z-10">
            <div className="transition-all duration-300">
              <Logo collapsed={shouldCollapse} />
            </div>
            <div
              className={`transition-colors duration-300 ${
                isDark ? "text-black" : "text-white"
              }`}
            >
              <LanguageSwitcher />
            </div>
          </div>

          <div className="hidden xl:block absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20">
            <div className="flex items-center gap-4 lg:gap-8 text-sm font-medium">
              {menuItems.map((item) => (
                <div
                  key={item.label}
                  className="relative group"
                  ref={(el) => (itemRef.current[item.label] = el)}
                  onMouseEnter={() => {
                    setHoveredItem(item.label);
                    const rect =
                      itemRef.current[item.label].getBoundingClientRect();
                    const navRect = navRef.current.getBoundingClientRect();
                    setItemOffset(rect.left - navRect.left);
                  }}
                  onMouseLeave={() => setHoveredItem(null)}
                >
                  <Link
                    href="#"
                    className={`transition-colors uppercase tracking-wide font-cofo-sans-mono text-sm font-normal relative outline-none focus:outline-none ${
                      isDark
                        ? item.active || hoveredItem === item.label
                          ? "text-black"
                          : "text-black hover:text-black"
                        : "text-white"
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute bottom-0 left-0 h-0.5 transition-all duration-300 ${
                        isDark ? "bg-black" : "bg-white"
                      } ${
                        item.active || hoveredItem === item.label
                          ? "w-full"
                          : "w-0"
                      }`}
                      style={{ transform: "translateY(6px)" }}
                    />
                  </Link>

                  {item.dropdown && (
                    <div
                      className={`absolute top-full mt-10 bg-white/90 backdrop-blur-[60px] rounded-lg shadow-lg transition-all duration-500 ease-out origin-top
                        ${
                          hoveredItem === item.label
                            ? "opacity-100 scale-y-100 visible translate-y-0"
                            : "opacity-0 scale-y-0 invisible -translate-y-5"
                        }`}
                      style={{
                        width: navWidth,
                        left: -itemOffset,
                        pointerEvents:
                          hoveredItem === item.label ? "auto" : "none",
                      }}
                    >
                      <div className="p-6 grid grid-cols-5 gap-4">
                        {item.dropdown.map((dropdownItem) => (
                          <Link
                            key={dropdownItem.label}
                            href="#"
                            className="flex flex-col items-center text-center p-4 rounded-lg hover:bg-black/5 transition-colors outline-none focus:outline-none group/item"
                          >
                            <Image
                              src={dropdownItem.icon}
                              width={48}
                              height={48}
                              className="mb-3"
                              alt={dropdownItem.label}
                            />
                            <p className="font-semibold text-black text-sm group-hover/item:text-black">
                              {dropdownItem.label}
                            </p>
                            <p className="text-xs text-gray-600 mt-1 opacity-60">
                              {dropdownItem.description}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 z-10">
            <div className="hidden md:flex items-center gap-4">
              <Button
                variant="outlined"
                textColor={buttonTextColor}
                borderColor={buttonBorderColor}
              >
                {t("buttons.getStarted")}
              </Button>
              <Button variant="text" textColor={buttonTextColor}>
                {t("buttons.signIn")}
              </Button>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`xl:hidden p-2 transition-colors ${
                isDark ? "text-black" : "text-white"
              }`}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </nav>

      <div
        className={`xl:hidden fixed top-20 inset-0 z-40 bg-white transition-all duration-500 ${
          isMobileMenuOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <div className="h-full overflow-y-auto px-6 py-8">
          <div className="space-y-2 mb-8">
            {menuItems.map((item) => (
              <div key={item.label} className="border-b border-gray-200">
                <button
                  onClick={() =>
                    setExpandedMobileItem(
                      expandedMobileItem === item.label ? null : item.label
                    )
                  }
                  className="w-full flex items-center justify-between py-4 text-left uppercase tracking-wide font-cofo-sans-mono text-base font-normal text-black"
                >
                  {item.label}
                  {item.dropdown && (
                    <span
                      className={`transition-transform duration-300 ${
                        expandedMobileItem === item.label ? "rotate-180" : ""
                      }`}
                    >
                      ▼
                    </span>
                  )}
                </button>

                {item.dropdown && (
                  <div
                    className={`overflow-hidden transition-all duration-300 ${
                      expandedMobileItem === item.label
                        ? "max-h-[2000px] pb-4"
                        : "max-h-0"
                    }`}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {item.dropdown.map((dropdownItem) => (
                        <Link
                          key={dropdownItem.label}
                          href="#"
                          className="flex items-start gap-3 p-3 rounded-lg hover:bg-black/5 transition-colors"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          <Image
                            src={dropdownItem.icon}
                            width={40}
                            height={40}
                            className="flex-shrink-0"
                            alt={dropdownItem.label}
                          />
                          <div>
                            <p className="font-semibold text-black text-sm">
                              {dropdownItem.label}
                            </p>
                            <p className="text-xs text-gray-600 mt-1">
                              {dropdownItem.description}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-3">
            <Button
              variant="outlined"
              textColor="text-black"
              borderColor="border-black"
            >
              {t("buttons.getStarted")}
            </Button>
            <Button variant="text" textColor="text-black">
              {t("buttons.signIn")}
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};
