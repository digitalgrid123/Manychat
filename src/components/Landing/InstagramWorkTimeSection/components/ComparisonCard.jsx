import Button from "@/components/common/Button/Button";
import CheckboxItem from "./CheckboxItem";

export default function ComparisonCard({
  label,
  title,
  items,
  bgColor,
  labelColor,
  textColor,
  checkboxIconSrc,
  buttonBg,
  buttonText,
  buttonHover,
  buttonPadding = "px-8 py-4",
  buttonRounded = "rounded-full",
  buttonFontSize = "text-sm",
  buttonFontWeight = "font-bold",
  borderColor = "#0000001F",
}) {
  const getButtonVariant = () => {
    if (buttonBg?.includes("bg-white")) return "primary";
    if (buttonBg?.includes("bg-black")) return "dark";
    return "primary";
  };

  return (
    <div
      className={`${bgColor} rounded-3xl p-8 md:p-12 flex flex-col justify-between h-full min-h-180`}
    >
      <div className="flex items-center justify-center flex-col">
        <p className={`${labelColor} text-sm font-semibold mb-4 text-center`}>
          {label}
        </p>
        <h2
          className={`${textColor} text-4xl md:text-5xl font-black mb-12 text-center max-w-sm font-gravity mc-text-h2`}
        >
          {title}
        </h2>
      </div>

      <div>
        <div className="space-y-4 mb-8">
          {items.map((item, index) => (
            <CheckboxItem
              key={index}
              text={item}
              checkboxIconSrc={checkboxIconSrc}
              textColor={textColor}
              borderStyle={{ backgroundColor: borderColor }}
              isLast={index === items.length - 1}
            />
          ))}
        </div>

        <Button
          variant={getButtonVariant()}
          bgColor={buttonBg}
          textColor={buttonText}
          hoverBgColor={buttonHover}
          padding={buttonPadding}
          rounded={buttonRounded}
          fontSize={buttonFontSize}
          fontWeight={buttonFontWeight}
          width="w-full"
          onClick={() => {}}
        >
          GET STARTED
        </Button>
      </div>
    </div>
  );
}
