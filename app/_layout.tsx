import { colors } from "@/constants/colors";
import { useFrameworkReady } from "@/hooks/useFrameworkReady";
import { AuthProvider, useAuth } from "@/lib/authContext";
import { OnboardingProvider, useOnboarding } from "@/lib/onboardingContext";
import { LocationProvider } from "@/lib/locationContext";
import { Stack, useRouter, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { ActivityIndicator, View } from "react-native";
import { useEffect } from "react";

function RootLayoutNav() {
  const { isLoggedIn, isLoading: authLoading } = useAuth();
  const { hasSeenOnboarding, isLoading: onboardingLoading } = useOnboarding();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    if (authLoading || onboardingLoading) return;

    const inAuthGroup = segments[0] === "(auth)";
    const inTabsGroup = segments[0] === "(tabs)";
    const inWelcome = segments[0] === "welcome";
    const inIntro = segments[0] === "intro";

    // If logged in, go to tabs
    if (isLoggedIn && !inTabsGroup && !inWelcome && !inIntro) {
      router.replace("/(tabs)");
      return;
    }

    // If not logged in
    if (!isLoggedIn) {
      // If hasn't seen onboarding, go to welcome
      if (!hasSeenOnboarding && !inWelcome && !inIntro) {
        router.replace("/welcome");
        return;
      }
      // If has seen onboarding, go to auth
      if (hasSeenOnboarding && !inAuthGroup && !inWelcome && !inIntro) {
        router.replace("/(auth)/login");
        return;
      }
    }
  }, [isLoggedIn, hasSeenOnboarding, authLoading, onboardingLoading, segments]);

  if (authLoading || onboardingLoading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: colors.card,
        }}
      >
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="welcome" />
        <Stack.Screen name="intro" />
        {isLoggedIn ? (
          <Stack.Screen name="(tabs)" />
        ) : (
          <Stack.Screen name="(auth)" />
        )}
        <Stack.Screen name="+not-found" />
      </Stack>
      <StatusBar style="auto" />
    </>
  );
}

export default function RootLayout() {
  useFrameworkReady();

  return (
    <OnboardingProvider>
      <AuthProvider>
        <LocationProvider>
          <RootLayoutNav />
        </LocationProvider>
      </AuthProvider>
    </OnboardingProvider>
  );
}
