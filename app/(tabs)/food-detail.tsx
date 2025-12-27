import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, Settings } from 'lucide-react-native';
import { YellowButton } from '@/components/YellowButton';
import { colors } from '@/constants/colors';

export default function FoodDetailScreen() {
  const router = useRouter();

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
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Title */}
        <Text style={styles.title}>
          Mì quảng
        </Text>

        {/* Food image */}
        <View style={styles.foodImageContainer}>
          <Text style={styles.foodEmoji}>🍜</Text>
        </View>

        {/* Description */}
        <Text style={styles.description}>
          "Didee tìm thấy Mì Quảng rồi nè,{'\n'}
          ăn cho ấm bụng nhé!"
        </Text>
      </ScrollView>

      {/* Action button */}
      <View style={styles.actionContainer}>
        <YellowButton
          onPress={() => router.push('/(tabs)')}
          size="lg"
        >
          Khác đi!
        </YellowButton>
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
  title: {
    fontSize: 36,
    fontWeight: '900',
    color: colors.primary,
    marginBottom: 32,
    textAlign: 'center',
  },
  foodImageContainer: {
    width: 256,
    height: 192,
    backgroundColor: `${colors.accent}33`,
    borderRadius: 24,
    marginBottom: 32,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  foodEmoji: {
    fontSize: 96,
  },
  description: {
    textAlign: 'center',
    color: colors.mutedForeground,
    fontStyle: 'italic',
    marginBottom: 32,
    lineHeight: 24,
    fontSize: 16,
  },
  actionContainer: {
    padding: 32,
  },
});

