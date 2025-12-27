import { Button } from "@/components/Button";
import { colors } from "@/constants/colors";
import { useOnboarding } from "@/lib/onboardingContext";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import { Dimensions, SafeAreaView, StyleSheet, Text, View } from "react-native";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const introSteps = [
  {
    id: 1,
    title: "Tìm món ăn ngon",
    description: "Dideee giúp bạn tìm những món ăn ngon mỗi ngày",
    image: require("@/assets/images/Letgo.svg"),
  },
  {
    id: 2,
    title: "Random món ăn",
    description: "Không biết ăn gì? Để Dideee random cho bạn nhé!",
    image: require("@/assets/images/StarFace.svg"),
  },
  {
    id: 3,
    title: "Chọn theo sở thích",
    description: "Chọn món theo danh mục bạn yêu thích",
    image: require("@/assets/images/Didee.svg"),
  },
];

export default function IntroScreen() {
  const router = useRouter();
  const { setHasSeenOnboarding } = useOnboarding();
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < introSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleFinish();
    }
  };

  const handleSkip = () => {
    handleFinish();
  };

  const handleFinish = async () => {
    await setHasSeenOnboarding(true);
    router.replace("/(auth)/login");
  };

  const currentIntro = introSteps[currentStep];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.skipText} onPress={handleSkip}>
          Bỏ qua
        </Text>
      </View>

      <View style={styles.stepContainer}>
        <View style={styles.imageContainer}>
          <Image
            source={currentIntro.image}
            style={styles.introImage}
            contentFit="contain"
          />
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.stepTitle}>{currentIntro.title}</Text>
          <Text style={styles.stepDescription}>{currentIntro.description}</Text>
        </View>
      </View>

      {/* Dots Indicator */}
      <View style={styles.dotsContainer}>
        {introSteps.map((_, index) => (
          <View
            key={index}
            style={[styles.dot, index === currentStep && styles.dotActive]}
          />
        ))}
      </View>

      {/* Navigation Buttons */}
      <View style={styles.buttonContainer}>
        {currentStep > 0 && (
          <Button
            title="Quay lại"
            onPress={() => setCurrentStep(currentStep - 1)}
            variant="outline"
            style={StyleSheet.flatten([styles.button, styles.backButton])}
          />
        )}
        <Button
          title={
            currentStep === introSteps.length - 1 ? "Bắt đầu" : "Tiếp theo"
          }
          onPress={handleNext}
          variant="primary"
          style={StyleSheet.flatten([
            styles.button,
            currentStep === 0 && styles.fullWidthButton,
          ])}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
  },
  header: {
    flexDirection: "row",
    justifyContent: "flex-end",
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 8,
  },
  skipText: {
    fontSize: 16,
    color: colors.white,
    fontWeight: "600",
  },
  scrollContent: {
    flexGrow: 1,
  },
  stepContainer: {
    width: SCREEN_WIDTH,
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  imageContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    marginBottom: 40,
  },
  introImage: {
    width: SCREEN_WIDTH * 0.7,
    height: SCREEN_WIDTH * 0.7,
    maxWidth: 300,
    maxHeight: 300,
  },
  textContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  stepTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.white,
    marginBottom: 16,
    textAlign: "center",
  },
  stepDescription: {
    fontSize: 16,
    color: colors.white,
    textAlign: "center",
    lineHeight: 24,
    paddingHorizontal: 20,
    opacity: 0.9,
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 20,
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.white,
    opacity: 0.3,
  },
  dotActive: {
    width: 24,
    backgroundColor: colors.white,
    opacity: 1,
  },
  buttonContainer: {
    flexDirection: "row",
    paddingHorizontal: 24,
    paddingBottom: 40,
    gap: 12,
  },
  button: {
    flex: 1,
  },
  backButton: {
    flex: 0.5,
    borderColor: colors.white,
    backgroundColor: colors.white,
    color: colors.primary,
    fontWeight: "600",
    fontSize: 16,
    letterSpacing: 0.3,
    textAlign: "center",
    textAlignVertical: "center",
  },
  fullWidthButton: {
    flex: 1,
  },
});
