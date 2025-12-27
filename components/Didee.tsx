import { colors } from "@/constants/colors";
import { Image } from "expo-image";
import React from "react";
import { StyleSheet, View } from "react-native";

interface DideeProps {
  mood?:
    | "excited"
    | "searching"
    | "happy"
    | "neutral"
    | "sad"
    | "angry"
    | "hmm";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeMap = {
  sm: 40,
  md: 60,
  lg: 80,
  xl: 120,
};

// Define all requires at top level so Metro bundler can resolve them
const moodImages = {
  excited: require("@/assets/images/StarFace.svg"),
  searching: require("@/assets/images/Searching.svg"),
  happy: require("@/assets/images/Joy.svg"),
  neutral: require("@/assets/images/Didee.svg"),
  sad: require("@/assets/images/Sad.svg"),
  angry: require("@/assets/images/Angry.svg"),
  hmm: require("@/assets/images/Hmm.svg"),
} as const;

export function Didee({
  mood = "excited",
  size = "md",
  className,
}: DideeProps) {
  const sizeValue = sizeMap[size];
  const imageSource =
    moodImages[mood as keyof typeof moodImages] || moodImages.excited;
  console.log(mood, imageSource, moodImages);
  return (
    <View style={[styles.container, { width: sizeValue, height: sizeValue }]}>
      <Image
        source={imageSource}
        style={[styles.dideeIcon, { width: sizeValue, height: sizeValue }]}
        contentFit="contain"
        transition={200}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  dideeIcon: {
    width: 64,
    height: 64,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
    transform: [{ translateY: -10 }],
  },
});
