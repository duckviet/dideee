import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";
import { useRouter } from "expo-router";
import { Image } from "expo-image";
import { colors } from "@/constants/colors";
import { Button } from "@/components/Button";

export default function WelcomeScreen() {
  const router = useRouter();

  const handleGetStarted = () => {
    router.push("/intro");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* StarFace Didee */}
        <View style={styles.starFaceContainer}>
          <Image
            source={require("@/assets/images/StarFace.svg")}
            style={styles.starFaceImage}
            contentFit="contain"
          />
        </View>

        {/* Didee Text Logo */}
        <View style={styles.logoContainer}>
          <Image
            source={require("@/assets/images/Didee.svg")}
            style={styles.logoImage}
            contentFit="contain"
          />
        </View>

        {/* Welcome Text */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>Chào mừng đến với</Text>
          <Text style={styles.subtitle}>Dideee!</Text>
          <Text style={styles.description}>
            Đi đê kú cùng Dideee để tìm món ăn ngon mỗi ngày
          </Text>
        </View>

        {/* CTA Button */}
        <View style={styles.buttonContainer}>
          <Button
            title="Bắt đầu thôi!"
            onPress={handleGetStarted}
            variant="primary"
            style={styles.button}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.card,
  },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  starFaceContainer: {
    marginBottom: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  starFaceImage: {
    width: 200,
    height: 150,
  },
  logoContainer: {
    marginBottom: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  logoImage: {
    width: 200,
    height: 85,
  },
  textContainer: {
    alignItems: "center",
    marginBottom: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: colors.primary,
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 36,
    fontWeight: "800",
    color: colors.accent,
    marginBottom: 16,
    textAlign: "center",
  },
  description: {
    fontSize: 16,
    color: colors.mutedForeground,
    textAlign: "center",
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  buttonContainer: {
    width: "100%",
    paddingHorizontal: 24,
  },
  button: {
    width: "100%",
  },
});

