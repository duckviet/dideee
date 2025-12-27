import { colors } from "@/constants/colors";
import { useAuth } from "@/lib/authContext";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Search, Settings } from "lucide-react-native";
import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const foodCategories = [
  {
    id: "noodles",
    icon: require("@/assets/images/Noodle.svg"),
    label: "Húp xì xụp",
  },
  {
    id: "croissant",
    icon: require("@/assets/images/Croissant.svg"),
    label: "Ăn lẹ",
  },
  {
    id: "rice",
    icon: require("@/assets/images/Rice.svg"),
    label: "Ăn khô đét",
  },
  { id: "cake", icon: require("@/assets/images/Cake.svg"), label: "Ngọt xỉu" },
  {
    id: "coffee",
    icon: require("@/assets/images/Coffee.svg"),
    label: "Khát nước",
  },
];

export default function HomeScreen() {
  const { user } = useAuth();
  const router = useRouter();
  const [isSearching, setIsSearching] = useState(false);

  const handleRandomize = () => {
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      router.push("/(tabs)/searching");
    }, 500);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerButton}>
          <Search size={24} color={colors.primary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.headerButton}>
          <Settings size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Greeting */}
        <View style={styles.greetingSection}>
          <Text style={styles.greeting}>
            Xin chào, {user?.full_name?.split(" ")[0] || "bạn"}
          </Text>
        </View>

        {/* Random food card */}
        <TouchableOpacity
          style={styles.randomCard}
          onPress={handleRandomize}
          disabled={isSearching}
          activeOpacity={0.8}
        >
          <View style={styles.randomCardContent}>
            <View style={styles.randomCardText}>
              <Text style={styles.randomCardHint}>Click để random món món</Text>
              <Text style={styles.randomCardTitle}>cùng Dideee!!</Text>
            </View>
            <View style={styles.dideeContainer}>
              <Image
                source={require("@/assets/images/StarFace.svg")}
                style={styles.starFaceImage}
                contentFit="contain"
              />
            </View>
          </View>
        </TouchableOpacity>

        {/* Categories */}
        <View style={styles.categoriesSection}>
          <Text style={styles.categoriesHint}>
            Không thích random thì bấm thử xem
          </Text>

          {/* First row: Noodles and Split card (Croissant + Rice) */}
          <View style={styles.categoriesRow}>
            <View style={styles.thinkingDideeContainer}>
              <Image
                source={require("@/assets/images/Didee thinking.svg")}
                style={styles.thinkingDideeImage}
                contentFit="contain"
              />
            </View>
            <TouchableOpacity style={styles.categoryCard}>
              <View style={styles.iconContainer}>
                <Image
                  source={foodCategories[0].icon}
                  style={styles.noodleIcon}
                  contentFit="contain"
                />
              </View>
              <Text style={styles.categoryLabel}>
                {foodCategories[0].label}
              </Text>
            </TouchableOpacity>
          </View>
          <View style={styles.splitCard}>
            <TouchableOpacity style={styles.splitCardLeft}>
              <View style={styles.iconContainer}>
                <Image
                  source={foodCategories[1].icon}
                  style={styles.croissantIcon}
                  contentFit="contain"
                />
              </View>
              <Text style={styles.categoryLabel}>
                {foodCategories[1].label}
              </Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.splitCardRight}>
              <View style={styles.iconContainer}>
                <Image
                  source={foodCategories[2].icon}
                  style={styles.riceIcon}
                  contentFit="contain"
                />
              </View>
              <Text style={styles.categoryLabel}>
                {foodCategories[2].label}
              </Text>
            </TouchableOpacity>
          </View>
          {/* Second row: Cake (2 parts) and Coffee (1 part) */}
          <View style={styles.categoriesRow}>
            <TouchableOpacity style={styles.categoryCardLarge}>
              <View style={styles.iconContainer}>
                <Image
                  source={foodCategories[3].icon}
                  style={styles.cakeIcon}
                  contentFit="contain"
                />
              </View>
              <Text style={styles.categoryLabel}>
                {foodCategories[3].label}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.categoryCardSmall}>
              <View style={styles.iconContainer}>
                <Image
                  source={foodCategories[4].icon}
                  style={styles.coffeeIcon}
                  contentFit="contain"
                />
              </View>
              <Text style={styles.categoryLabel}>
                {foodCategories[4].label}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.card,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 60,
    paddingBottom: 16,
  },
  headerButton: {
    padding: 8,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingBottom: 100,
  },
  greetingSection: {
    paddingHorizontal: 24,
    marginBottom: 24,
  },
  greeting: {
    fontSize: 24,
    fontWeight: "800",
    color: colors.primary,
  },
  randomCard: {
    marginHorizontal: 24,
    backgroundColor: colors.accent,
    borderRadius: 24,
    padding: 24,
    marginBottom: 24,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  randomCardContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  randomCardText: {
    flex: 1,
  },
  randomCardHint: {
    fontSize: 14,
    color: colors.primary,
    marginBottom: 4,
  },
  randomCardTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: colors.primary,
  },
  dideeContainer: {
    marginLeft: 16,
  },
  starFaceImage: {
    width: 150,
    height: 120,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  categoriesSection: {
    paddingHorizontal: 24,
    marginBottom: 16,
    overflow: "visible",
  },
  categoriesHint: {
    fontSize: 14,
    color: colors.mutedForeground,
    marginBottom: 16,
    textAlign: "center",
  },
  thinkingDideeContainer: {
    alignItems: "flex-start",
    zIndex: 1,
  },
  thinkingDideeImage: {
    width: 140,
    height: 120,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  categoriesRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
    overflow: "visible",
  },
  categoryCard: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    paddingTop: 24,
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    minHeight: 120,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: "visible",
  },
  categoryCardLarge: {
    flex: 2,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    paddingTop: 24,
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    minHeight: 120,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: "visible",
  },
  categoryCardSmall: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    paddingTop: 24,
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    minHeight: 120,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: "visible",
  },
  splitCard: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
    overflow: "visible",
  },
  splitCardLeft: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
    paddingTop: 20,
    backgroundColor: colors.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: "visible",
  },
  splitCardRight: {
    flex: 2,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.card,
    borderRadius: 16,
    paddingTop: 20,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: "visible",
  },
  iconContainer: {
    width: 64,
    height: 64,
    position: "relative",
    zIndex: 1,
  },
  // Noodle icon - tràn lên trên và sang trái
  noodleIcon: {
    width: 64,
    height: 64,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
    transform: [{ translateY: -10 }],
  },
  // Croissant icon - tràn lên trên và sang phải
  croissantIcon: {
    width: 75,
    height: 75,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
    transform: [{ translateY: -10 }, { translateX: -10 }],
  },
  // Rice icon - tràn lên trên và sang trái nhẹ
  riceIcon: {
    width: 80,
    height: 80,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
    transform: [{ translateY: -21 }, { translateX: 2 }],
  },
  // Cake icon - tràn lên trên nhiều và sang trái
  cakeIcon: {
    width: 85,
    height: 85,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
    transform: [{ translateY: -30 }, { translateX: -12 }],
  },
  // Coffee icon - tràn lên trên và sang phải
  coffeeIcon: {
    width: 85,
    height: 85,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
    transform: [{ translateY: -30 }, { translateX: -10 }],
  },
  categoryLabel: {
    fontSize: 11,
    fontWeight: "600",
    color: colors.primary,
    textAlign: "center",
    lineHeight: 14,
  },
});
