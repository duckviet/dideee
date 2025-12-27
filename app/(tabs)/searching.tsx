import React, { useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, Settings } from 'lucide-react-native';
import { Didee } from '@/components/Didee';
import { colors } from '@/constants/colors';

export default function SearchingScreen() {
  const router = useRouter();
  const bounceAnim = new Animated.Value(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/(tabs)/food-detail');
    }, 3000);

    // Bounce animation
    const bounceAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(bounceAnim, {
          toValue: -10,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(bounceAnim, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ])
    );
    bounceAnimation.start();

    return () => {
      clearTimeout(timer);
      bounceAnimation.stop();
    };
  }, []);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => router.back()}
        >
          <ChevronLeft size={24} color={colors.primary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.headerButton}>
          <Settings size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {/* Searching mascot */}
        <View style={styles.mascotContainer}>
          <View style={styles.mascotCircle}>
            <Animated.View style={{ transform: [{ translateY: bounceAnim }] }}>
              <Didee mood="searching" size="xl" />
            </Animated.View>
          </View>

          {/* Sparkles */}
          <Text style={styles.sparkle1}>✨</Text>
          <Text style={styles.sparkle2}>✨</Text>
          <Text style={styles.sparkle3}>✨</Text>
        </View>

        {/* Loading text */}
        <Text style={styles.loadingText}>
          Didee đang kiếm...
        </Text>

        {/* Loading dots */}
        <View style={styles.dotsContainer}>
          <View style={[styles.dot, { animationDelay: '0ms' }]} />
          <View style={[styles.dot, { animationDelay: '150ms' }]} />
          <View style={[styles.dot, { animationDelay: '300ms' }]} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.card,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 60,
    paddingBottom: 16,
  },
  headerButton: {
    padding: 8,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  mascotContainer: {
    position: 'relative',
    marginBottom: 32,
  },
  mascotCircle: {
    width: 192,
    height: 192,
    borderRadius: 96,
    backgroundColor: `${colors.secondary}33`,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sparkle1: {
    position: 'absolute',
    top: -8,
    right: -8,
    fontSize: 24,
  },
  sparkle2: {
    position: 'absolute',
    bottom: -8,
    left: -8,
    fontSize: 20,
  },
  sparkle3: {
    position: 'absolute',
    top: '50%',
    right: -16,
    fontSize: 18,
  },
  loadingText: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.primary,
    textAlign: 'center',
    marginBottom: 16,
  },
  dotsContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.accent,
  },
});

