import Colors from "@/constants/Colors";
import React from "react";
import {
  AnimatableNumericValue,
  ColorValue,
  Text,
  TextProps,
} from "react-native";

const FontWeight = {
  "100": "Inter_100Thin",
  "200": "Inter_200ExtraLight",
  "300": "Inter_300Light",
  "400": "Inter_400Regular",
  "500": "Inter_500Medium",
  "600": "Inter_600SemiBold",
  "700": "Inter_700Bold",
  "800": "Inter_800ExtraBold",
  "900": "Inter_900Black",
};

type StyledTextProps = {
  size?: number;
  weight?: keyof typeof FontWeight;
  color?: ColorValue;
  opacity?: AnimatableNumericValue;
  align?: "auto" | "left" | "right" | "center" | "justify";
  decoration?: "none" | "underline" | "line-through" | "underline line-through";
  line?: number;
  mt?: number;
  mb?: number;
  ml?: number;
  mr?: number;
  w?: number;
} & TextProps;

const StyledText = ({
  children,
  style,
  size = 14,
  weight = "400",
  color = Colors.textPrimary,
  align,
  opacity,
  decoration,
  line = size * 1.2,
  mt,
  mb,
  ml,
  mr,
  w,
  ...props
}: StyledTextProps) => {
  return (
    <Text
      style={[
        {
          fontSize: size,
          fontFamily: FontWeight[weight],
          color: color,
          opacity: opacity,
          textAlign: align,
          textDecorationLine: decoration,
          lineHeight: line,
          marginTop: mt,
          marginBottom: mb,
          marginLeft: ml,
          marginRight: mr,
          width: w,
        },
        style,
      ]}
      {...props}
    >
      {children}
    </Text>
  );
};

export default StyledText;
