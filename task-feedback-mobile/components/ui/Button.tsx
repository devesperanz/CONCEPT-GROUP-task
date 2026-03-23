import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text } from "react-native";

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "outline";
  icon?: "arrow-forward" | "arrow-back";
  iconPosition?: "left" | "right";
  disabled?: boolean;
  className?: string;
}

export function Button({
  title,
  onPress,
  variant = "primary",
  icon,
  iconPosition = "right",
  disabled = false,
  className = "",
}: ButtonProps) {
  const baseStyles =
    "flex-row items-center justify-center py-4 px-8 rounded-full";

  const variantStyles = {
    primary: "bg-[#1B4D3E]",
    secondary: "bg-white border border-[#1B4D3E]",
    outline: "bg-transparent border border-[#E5E7EB]",
  };

  const textStyles = {
    primary: "text-white",
    secondary: "text-[#1B4D3E]",
    outline: "text-[#1B4D3E]",
  };

  const iconColor = {
    primary: "#FFFFFF",
    secondary: "#1B4D3E",
    outline: "#1B4D3E",
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles[variant]} ${
        disabled ? "opacity-50" : ""
      } ${className}`}
    >
      {icon && iconPosition === "left" && (
        <Ionicons
          name={icon}
          size={18}
          color={iconColor[variant]}
          style={{ marginRight: 8 }}
        />
      )}
      <Text className={`font-semibold text-base ${textStyles[variant]}`}>
        {title}
      </Text>
      {icon && iconPosition === "right" && (
        <Ionicons
          name={icon}
          size={18}
          color={iconColor[variant]}
          style={{ marginLeft: 8 }}
        />
      )}
    </Pressable>
  );
}
