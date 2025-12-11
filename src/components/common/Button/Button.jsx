// Button.jsx
import { useRef } from "react";
import gsap from "gsap";

export const Button = ({
  children,
  variant = "primary",
  onClick,
  textColor = "text-white",
  borderColor = "border-white",
  bgColor,
  hoverBgColor,
  padding = "px-8 py-4",
  rounded = "rounded-full",
  fontSize = "text-sm",
  fontWeight = "font-bold",
  tracking = "tracking-wide",
  width = "w-auto",
  customClasses = "",
}) => {
  const centerRef = useRef(null);
  const hoverRef = useRef(null);

  const variants = {
    primary: `${
      bgColor || "bg-white"
    } ${textColor} ${padding} ${rounded} ${fontSize} uppercase ${tracking} font-cofo-sans-mono`,
    outlined: `border-1 ${borderColor} ${textColor} ${padding} ${rounded} ${fontSize} uppercase ${tracking} font-cofo-sans-mono`,
    text: `${textColor} ${padding} ${fontSize} uppercase ${tracking} font-cofo-sans-mono`,
    dark: `${
      bgColor || "bg-black"
    } text-white ${padding} ${rounded} ${fontSize} ${fontWeight} uppercase ${tracking}`,
  };

  const handleMouseEnter = () => {
    gsap.to(centerRef.current, {
      y: -40,
      opacity: 0,
      duration: 0.4,
      ease: "power2.inOut",
    });

    gsap.to(hoverRef.current, {
      y: 0,
      opacity: 1,
      duration: 0.4,
      ease: "power2.inOut",
    });
  };

  const handleMouseLeave = () => {
    gsap.to(centerRef.current, {
      y: 0,
      opacity: 1,
      duration: 0.4,
      ease: "power2.inOut",
    });

    gsap.to(hoverRef.current, {
      y: 40,
      opacity: 0,
      duration: 0.4,
      ease: "power2.inOut",
    });
  };

  return (
    <button
      onClick={onClick}
      className={`${variants[variant]} ${width} ${customClasses} relative overflow-hidden transition-colors duration-300 cursor-pointer`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <span className="relative inline-block" style={{ height: "1em" }}>
        <span
          ref={centerRef}
          className={`block whitespace-nowrap ${textColor}`}
          style={{ opacity: 1, transform: "translateY(0)" }}
        >
          {children}
        </span>
        <span
          ref={hoverRef}
          className={`block absolute inset-0 whitespace-nowrap ${textColor}`}
          style={{ opacity: 0, transform: "translateY(40px)" }}
        >
          {children}
        </span>
      </span>
    </button>
  );
};

export default Button;
