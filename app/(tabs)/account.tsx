import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { useAuth } from '@/lib/authContext';
import { useRouter } from 'expo-router';
import { ChevronLeft, Settings, MapPin, AlertCircle } from 'lucide-react-native';
import { Button } from '@/components/Button';
import { Switch } from '@/components/Switch';
import { colors } from '@/constants/colors';
import { useLocation } from '@/lib/locationContext';

export default function SettingsScreen() {
  const { user, logout } = useAuth();
  const { location, hasLocation } = useLocation();
  const router = useRouter();
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [reminders, setReminders] = useState(false);

  const handleLogout = async () => {
    await logout();
    router.replace('/(auth)/login');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => router.back()}
        >
          <ChevronLeft size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Cài đặt</Text>
        <TouchableOpacity style={styles.headerButton}>
          <Settings size={24} color={colors.primary} />
        </TouchableOpacity>
      </View>

      <View style={styles.sections}>
        {/* Account section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <View style={styles.sectionContent}>
            <View style={styles.infoRow}>
              <View>
                <Text style={styles.infoLabel}>Email</Text>
                <Text style={styles.infoValue}>{user?.email || 'test@gmail.com'}</Text>
              </View>
            </View>
            <View style={styles.infoRow}>
              <View>
                <Text style={styles.infoLabel}>Tên hiển thị</Text>
                <Text style={styles.infoValue}>{user?.full_name?.split(' ')[0] || 'test.'}</Text>
              </View>
            </View>
            <Button
              title="Sửa hồ sơ"
              onPress={() => {}}
              variant="outline"
              style={styles.editButton}
            />
          </View>
        </View>

        {/* Location section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Vị trí</Text>
          <View style={styles.sectionContent}>
            {!hasLocation ? (
              <View style={styles.locationAlert}>
                <AlertCircle size={20} color={colors.destructive} />
                <View style={styles.alertTextContainer}>
                  <Text style={styles.alertTitle}>Chưa có vị trí</Text>
                  <Text style={styles.alertDescription}>
                    Thêm vị trí của bạn để tìm món ăn gần nhất
                  </Text>
                </View>
              </View>
            ) : (
              <View style={styles.locationInfo}>
                <MapPin size={20} color={colors.primary} />
                <View style={styles.locationTextContainer}>
                  <Text style={styles.locationLabel}>Vị trí hiện tại</Text>
                  <Text style={styles.locationValue} numberOfLines={1}>
                    {location?.address || "Đã lưu vị trí"}
                  </Text>
                </View>
              </View>
            )}
            <Button
              title={hasLocation ? "Thay đổi vị trí" : "Thêm vị trí"}
              onPress={() => router.push("/(tabs)/location")}
              variant="outline"
              style={styles.locationButton}
            />
          </View>
        </View>

        {/* Display section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Hiển thị</Text>
          <View style={styles.sectionContent}>
            <View style={styles.switchRow}>
              <Text style={styles.switchLabel}>Dark Mode</Text>
              <Switch checked={darkMode} onCheckedChange={setDarkMode} />
            </View>
          </View>
        </View>

        {/* Notifications section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Thông báo</Text>
          <View style={styles.sectionContent}>
            <View style={styles.switchRow}>
              <Text style={styles.switchLabel}>Thông báo đẩy</Text>
              <Switch checked={notifications} onCheckedChange={setNotifications} />
            </View>
            <View style={styles.switchRow}>
              <Text style={styles.switchLabel}>Nhắc nhở</Text>
              <Switch checked={reminders} onCheckedChange={setReminders} />
            </View>
          </View>
        </View>

        {/* Other section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Khác</Text>
          <View style={styles.sectionContent}>
            <View style={styles.infoRow}>
              <Text style={styles.switchLabel}>Phiên bản</Text>
              <Text style={styles.versionValue}>1.0.0</Text>
            </View>
          </View>
        </View>

        {/* Action buttons */}
        <View style={styles.actions}>
          <Button
            title="Điều khoản và dịch vụ"
            onPress={() => {}}
            variant="outline"
            style={styles.actionButton}
          />
          <Button
            title="Đăng xuất"
            onPress={handleLogout}
            variant="destructive"
            style={styles.actionButton}
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.card,
  },
  contentContainer: {
    paddingBottom: 100,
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
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.primary,
  },
  sections: {
    paddingHorizontal: 24,
    gap: 24,
  },
  section: {
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: colors.primary,
    marginBottom: 16,
  },
  sectionContent: {
    gap: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  infoLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
    marginBottom: 4,
  },
  infoValue: {
    fontSize: 14,
    color: colors.mutedForeground,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  switchLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.primary,
  },
  editButton: {
    marginTop: 8,
    borderRadius: 999,
    borderColor: colors.primary,
  },
  versionValue: {
    fontSize: 14,
    color: colors.mutedForeground,
  },
  actions: {
    gap: 12,
    paddingTop: 16,
  },
  actionButton: {
    borderRadius: 999,
    borderColor: colors.primary,
  },
  locationAlert: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: `${colors.destructive}15`,
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    gap: 12,
  },
  alertTextContainer: {
    flex: 1,
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.destructive,
    marginBottom: 4,
  },
  alertDescription: {
    fontSize: 14,
    color: colors.mutedForeground,
    lineHeight: 20,
  },
  locationInfo: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: `${colors.primary}10`,
    padding: 12,
    borderRadius: 12,
    marginBottom: 12,
    gap: 12,
  },
  locationTextContainer: {
    flex: 1,
  },
  locationLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: colors.primary,
    marginBottom: 4,
  },
  locationValue: {
    fontSize: 14,
    color: colors.mutedForeground,
    lineHeight: 20,
  },
  locationButton: {
    borderRadius: 999,
    borderColor: colors.primary,
  },
});
