import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Meal } from '@/types';
import { Heart } from 'lucide-react-native';
import { colors } from '@/constants/colors';

interface MealCardProps {
  meal: Meal;
  onPress: () => void;
  onFavoritePress: () => void;
  isFavorite?: boolean;
}

export function MealCard({ meal, onPress, onFavoritePress, isFavorite = false }: MealCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: meal.image_url }} style={styles.image} />
      <View style={styles.favorite}>
        <TouchableOpacity onPress={onFavoritePress}>
          <Heart size={24} color={isFavorite ? colors.destructive : colors.white} fill={isFavorite ? colors.destructive : 'none'} />
        </TouchableOpacity>
      </View>
      <View style={styles.content}>
        <Text style={styles.name} numberOfLines={1}>
          {meal.name}
        </Text>
        <Text style={styles.description} numberOfLines={2}>
          {meal.description}
        </Text>
        <View style={styles.footer}>
          <Text style={styles.price}>{meal.price.toLocaleString('vi-VN')} đ</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: colors.border,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  image: {
    width: '100%',
    height: 200,
    backgroundColor: colors.muted,
  },
  favorite: {
    position: 'absolute',
    top: 16,
    right: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 50,
    padding: 10,
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  content: {
    padding: 16,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.primary,
    marginBottom: 6,
    letterSpacing: 0.2,
  },
  description: {
    fontSize: 14,
    color: colors.mutedForeground,
    marginBottom: 12,
    lineHeight: 20,
    fontWeight: '400',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.accent,
  },
});
