import React, { createContext, useContext, useEffect, useState } from "react";

interface OnboardingContextType {
  hasSeenOnboarding: boolean;
  setHasSeenOnboarding: (value: boolean) => void;
  isLoading: boolean;
}

const OnboardingContext = createContext<OnboardingContextType | undefined>(
  undefined
);

export function OnboardingProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [hasSeenOnboarding, setHasSeenOnboardingState] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user has seen onboarding
    // In a real app, you'd use AsyncStorage or similar
    const checkOnboarding = async () => {
      try {
        // For now, we'll use a simple approach
        // In production, use: const value = await AsyncStorage.getItem('hasSeenOnboarding');
        const value = false; // Always show onboarding for now
        setHasSeenOnboardingState(value === true);
      } catch (error) {
        console.error("Error checking onboarding status:", error);
        setHasSeenOnboardingState(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkOnboarding();
  }, []);

  const setHasSeenOnboarding = async (value: boolean) => {
    setHasSeenOnboardingState(value);
    // In production, save to AsyncStorage:
    // await AsyncStorage.setItem('hasSeenOnboarding', value.toString());
  };

  return (
    <OnboardingContext.Provider
      value={{ hasSeenOnboarding, setHasSeenOnboarding, isLoading }}
    >
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const context = useContext(OnboardingContext);
  if (!context) {
    throw new Error("useOnboarding must be used within OnboardingProvider");
  }
  return context;
}

