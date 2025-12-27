import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useAuth } from '@/lib/authContext';
import { mockOrders, mockMeals } from '@/lib/mockData';
import { Order, Meal } from '@/types';
import { colors } from '@/constants/colors';
import { Search, Settings } from 'lucide-react-native';

const historyItems = [
  { id: 1, name: 'Mỳ quảng', image: '🍜', date: 'Hôm nay' },
  { id: 2, name: 'Mỳ quảng', image: '🍜', date: 'Hôm qua' },
  { id: 3, name: 'Mỳ quảng', image: '🍜', date: '2 ngày trước' },
  { id: 4, name: 'Mỳ quảng', image: '🍜', date: '3 ngày trước' },
  { id: 5, name: 'Mỳ quảng', image: '🍜', date: '1 tuần trước' },
];

export default function HistoryScreen() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.headerButton}>
          <Search size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={styles.title}>Lịch sử</Text>
        <TouchableOpacity style={styles.headerButton}>
          <Settings size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      {/* History list */}
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {historyItems.map((item) => (
          <View key={item.id} style={styles.historyCard}>
            <View style={styles.historyImageContainer}>
              <Text style={styles.historyImage}>{item.image}</Text>
            </View>
            <View style={styles.historyInfo}>
              <Text style={styles.historyName}>{item.name}</Text>
              <Text style={styles.historyDate}>{item.date}</Text>
            </View>
            <View style={styles.historyDot} />
          </View>
        ))}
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
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.primary,
  },
  content: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    gap: 12,
  },
  historyCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  historyImageContainer: {
    width: 64,
    height: 64,
    backgroundColor: `${colors.accent}33`,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  historyImage: {
    fontSize: 32,
  },
  historyInfo: {
    flex: 1,
  },
  historyName: {
    fontSize: 16,
    fontWeight: '800',
    color: colors.primary,
    marginBottom: 4,
  },
  historyDate: {
    fontSize: 13,
    color: colors.mutedForeground,
  },
  historyDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.accent,
  },
});
