import { Button } from "@/components/Button";
import { colors } from "@/constants/colors";
import { useLocation } from "@/lib/locationContext";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { ChevronLeft } from "lucide-react-native";
import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function LocationScreen() {
  const router = useRouter();
  const { setLocation } = useLocation();
  const [isLoading, setIsLoading] = useState(false);

  const handleAddLocation = async () => {
    setIsLoading(true);
    try {
      // Simulate getting location (in real app, use expo-location)
      // For now, we'll use a mock location
      await setLocation({
        latitude: 10.762622,
        longitude: 106.660172,
        address: "Ho Chi Minh City, Vietnam",
      });
      router.back();
    } catch (error) {
      console.error("Error adding location:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => router.back()}
        >
          <ChevronLeft size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Location</Text>
        <View style={styles.headerButton} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Didee Character */}
        <View style={styles.dideeContainer}>
          <Image
            source={require("@/assets/images/Location/Didee.svg")}
            style={styles.dideeImage}
            contentFit="contain"
          />
        </View>

        {/* Map Illustration */}
        <View style={styles.mapContainer}>
          <Image
            source={require("@/assets/images/Location/Map.svg")}
            style={styles.mapImage}
            contentFit="contain"
          />
          {/* Pin overlay */}
          <View style={styles.pinContainer}>
            <Image
              source={require("@/assets/images/Location/Pin.svg")}
              style={styles.pinImage}
              contentFit="contain"
            />
          </View>
        </View>

        {/* Text */}
        <View style={styles.textContainer}>
          <Text style={styles.descriptionText}>
            Không biết ăn chi, đi cùng{" "}
            <Text style={styles.dideeText}>Didee</Text>
          </Text>
        </View>

        {/* Button */}
        <View style={styles.buttonContainer}>
          <Button
            title="Thêm vị trí của bạn"
            onPress={handleAddLocation}
            loading={isLoading}
            style={styles.addButton}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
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
    paddingTop: 16,
    paddingBottom: 16,
  },
  headerButton: {
    padding: 8,
    width: 40,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: colors.primary,
  },
  scrollView: {
    flex: 1,
  },
  content: {
    flexGrow: 1,
    alignItems: "center",
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  dideeContainer: {
    marginTop: 20,
    alignItems: "center",
  },
  dideeImage: {
    width: 153,
    height: 198,
  },
  mapContainer: {
    width: "100%",
    height: 250,
    position: "relative",
    marginBottom: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  mapImage: {
    width: "100%",
    height: "100%",
  },
  pinContainer: {
    position: "absolute",
    top: "45%",
    right: "45%",
    zIndex: 10,
  },
  pinImage: {
    width: 43,
    height: 70,
  },
  textContainer: {
    marginBottom: 32,
    alignItems: "center",
  },
  descriptionText: {
    fontSize: 18,
    fontWeight: "600",
    color: colors.primary,
    textAlign: "center",
  },
  dideeText: {
    fontStyle: "italic",
    fontWeight: "700",
  },
  buttonContainer: {
    width: "100%",
    paddingHorizontal: 24,
  },
  addButton: {
    borderRadius: 999,
  },
});
