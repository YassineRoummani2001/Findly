import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius } from '../../theme';
import { useTheme } from '../../theme/ThemeContext';
import { makeShadows } from '../../theme/colors';
import { MOCK_NOTIFICATIONS } from '../../data/mockData';


export default function NotificationsScreen({ navigation }) {
  const { colors, isDark } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);

  const typeStyles = {
    match: { icon: 'sparkles', color: colors.teal, bg: 'rgba(0,229,204,0.12)', border: colors.cardBorder },
    contact: { icon: 'chatbubble-ellipses', color: colors.blue, bg: 'rgba(59,130,246,0.12)', border: 'rgba(59,130,246,0.25)' },
    found: { icon: 'checkmark-circle', color: colors.success, bg: 'rgba(16,185,129,0.12)', border: 'rgba(16,185,129,0.25)' },
    reminder: { icon: 'time', color: colors.warning, bg: 'rgba(245,158,11,0.12)', border: 'rgba(245,158,11,0.25)' },
  };

  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  const markAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <View style={styles.container}>
      <LinearGradient colors={colors.gradientBackground} style={StyleSheet.absoluteFill} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        {unreadCount > 0 && (
          <TouchableOpacity onPress={markAllRead}>
            <Text style={styles.markAllText}>Mark all read</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Unread count */}
      {unreadCount > 0 && (
        <View style={styles.unreadBanner}>
          <LinearGradient
            colors={['rgba(0,229,204,0.1)', 'rgba(0,229,204,0.04)']}
            style={StyleSheet.absoluteFill}
          />
          <Ionicons name="sparkles" size={14} color={colors.teal} />
          <Text style={styles.unreadBannerText}>
            {unreadCount} new notification{unreadCount > 1 ? 's' : ''}
          </Text>
        </View>
      )}

      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingTop: Spacing.sm, paddingBottom: 100 }}
        renderItem={({ item }) => {
          const style = typeStyles[item.type] || typeStyles.match;
          return (
            <TouchableOpacity
              style={[styles.notifItem, !item.read && styles.notifItemUnread]}
              activeOpacity={0.8}
            >
              {!item.read && (
                <LinearGradient
                  colors={['rgba(0,229,204,0.04)', 'transparent']}
                  style={StyleSheet.absoluteFill}
                />
              )}

              {/* Icon */}
              <View
                style={[
                  styles.notifIcon,
                  { backgroundColor: style.bg, borderColor: style.border },
                ]}
              >
                <Ionicons name={style.icon} size={20} color={style.color} />
              </View>

              {/* Content */}
              <View style={styles.notifContent}>
                <Text style={styles.notifTitle}>{item.title}</Text>
                <Text style={styles.notifBody}>{item.body}</Text>
                <Text style={styles.notifTime}>{item.time}</Text>
              </View>

              {/* Unread dot */}
              {!item.read && (
                <View style={styles.unreadDot}>
                  <LinearGradient colors={colors.gradientPrimary} style={StyleSheet.absoluteFill} />
                </View>
              )}
            </TouchableOpacity>
          );
        }}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={() => (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>🔔</Text>
            <Text style={styles.emptyTitle}>All caught up!</Text>
            <Text style={styles.emptySubtitle}>No new notifications</Text>
          </View>
        )}
      />
    </View>
  );
}

const makeStyles = (colors, shadows) => StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 55,
    paddingBottom: 12,
    paddingHorizontal: Spacing.xl,
    gap: 12,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { flex: 1, fontSize: 26, fontWeight: '800', color: colors.textPrimary, letterSpacing: -0.5 },
  markAllText: { fontSize: 13, color: colors.teal, fontWeight: '600' },

  unreadBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginHorizontal: Spacing.xl,
    marginBottom: Spacing.sm,
    paddingHorizontal: Spacing.md,
    paddingVertical: 10,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    overflow: 'hidden',
  },
  unreadBannerText: { fontSize: 13, color: colors.teal, fontWeight: '600' },

  notifItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    gap: 14,
    overflow: 'hidden',
  },
  notifItemUnread: {},

  notifIcon: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    flexShrink: 0,
  },

  notifContent: { flex: 1 },
  notifTitle: { fontSize: 14, fontWeight: '700', color: colors.textPrimary, marginBottom: 3, lineHeight: 20 },
  notifBody: { fontSize: 13, color: colors.textSecondary, lineHeight: 18, marginBottom: 5 },
  notifTime: { fontSize: 11, color: colors.textMuted, fontWeight: '500' },

  unreadDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    overflow: 'hidden',
    marginTop: 6,
    flexShrink: 0,
  },

  separator: { height: 1, backgroundColor: colors.glassBorder, marginLeft: Spacing.xl + 46 + 14 },

  empty: { alignItems: 'center', paddingTop: 80 },
  emptyIcon: { fontSize: 48, marginBottom: 16 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: colors.textPrimary, marginBottom: 6 },
  emptySubtitle: { fontSize: 14, color: colors.textMuted },
});
