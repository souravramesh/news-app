import Colors from "@/constants/Colors";
import { spacing } from "@/constants/spacing";
import React from "react";
import { StyleProp, StyleSheet, ViewStyle } from "react-native";
import BoxView from "./BoxView";

const StyledCard = ({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
}) => {
  return (
    <BoxView
      r={spacing.sm}
      bw={1}
      bco={Colors.borderDivider}
      p={spacing.md}
      style={style}
      g={spacing.sm}
    >
      {children}
    </BoxView>
  );
};

export default StyledCard;

const styles = StyleSheet.create({});
