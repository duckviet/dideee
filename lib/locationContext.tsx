import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

interface Location {
  latitude: number;
  longitude: number;
  address?: string;
}

interface LocationContextType {
  location: Location | null;
  setLocation: (location: Location | null) => Promise<void>;
  hasLocation: boolean;
}

const LocationContext = createContext<LocationContextType | undefined>(
  undefined
);

const LOCATION_STORAGE_KEY = "@dideee:user_location";

export function LocationProvider({ children }: { children: React.ReactNode }) {
  const [location, setLocationState] = useState<Location | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadLocation();
  }, []);

  const loadLocation = async () => {
    try {
      const stored = await AsyncStorage.getItem(LOCATION_STORAGE_KEY);
      if (stored) {
        setLocationState(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Error loading location:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const setLocation = async (newLocation: Location | null) => {
    try {
      if (newLocation) {
        await AsyncStorage.setItem(
          LOCATION_STORAGE_KEY,
          JSON.stringify(newLocation)
        );
        setLocationState(newLocation);
      } else {
        await AsyncStorage.removeItem(LOCATION_STORAGE_KEY);
        setLocationState(null);
      }
    } catch (error) {
      console.error("Error saving location:", error);
      throw error;
    }
  };

  return (
    <LocationContext.Provider
      value={{
        location,
        setLocation,
        hasLocation: !!location,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const context = useContext(LocationContext);
  if (context === undefined) {
    throw new Error("useLocation must be used within a LocationProvider");
  }
  return context;
}
