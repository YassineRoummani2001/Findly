import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../theme';
import { useTheme } from '../../theme/ThemeContext';
import { makeShadows } from '../../theme/colors';

const PROFILE_STATS = [
  { label: 'Posts', value: '13', icon: '📋' },
  { label: 'Found', value: '8', icon: '✅' },
  { label: 'Returned', value: '24', icon: '🎁' },
];

export default function ProfileScreen({ navigation }) {
  const { colors, isDark } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);

  const STATS = [
    { label: 'Items Found', value: '12' },
    { label: 'Items Lost', value: '3' },
    { label: 'AI Matches', value: '8' },
    { label: 'Community Rating', value: '4.9', icon: 'star' },
  ];

  const MENU_ITEMS = [
    {
      title: 'Activity',
      items: [
        { icon: 'list', label: 'My Posts', color: colors.teal, nav: null },
        { icon: 'heart', label: 'Saved Items', color: colors.danger, nav: null },
        { icon: 'sparkles', label: 'AI Matches', color: colors.blue, nav: 'AIMatch' },
        { icon: 'map', label: 'Map View', color: colors.indigo, nav: 'MapView' },
      ],
    },
    {
      title: 'Support',
      items: [
        { icon: 'help-circle', label: 'Help & Support', color: colors.warning, nav: null },
        { icon: 'star', label: 'Rate Findly', color: colors.teal, nav: null },
        { icon: 'share-social', label: 'Share App', color: colors.blue, nav: null },
      ],
    },
  ];

  const [darkMode, setDarkMode] = useState(true);

  return (
    <View style={styles.container}>
      <LinearGradient colors={colors.gradientBackground} style={StyleSheet.absoluteFill} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity
          style={styles.settingsBtn}
          onPress={() => navigation.navigate('Settings')}
        >
          <Ionicons name="settings-outline" size={22} color={colors.textSecondary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.notifBtn} onPress={() => navigation.navigate('Notifications')}>
          <Ionicons name="notifications-outline" size={22} color={colors.textSecondary} />
          <View style={styles.notifBadge} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Profile card */}
        <View style={styles.profileCard}>
          <LinearGradient
            colors={['rgba(0,229,204,0.06)', 'rgba(59,130,246,0.04)']}
            style={StyleSheet.absoluteFill}
          />
          {/* Cover gradient */}
          <View style={styles.coverGradient}>
            <LinearGradient
              colors={['rgba(0,229,204,0.15)', 'rgba(59,130,246,0.1)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={StyleSheet.absoluteFill}
            />
            {/* Decorative circles */}
            <View style={styles.coverCircle1} />
            <View style={styles.coverCircle2} />
          </View>

          {/* Avatar */}
          <View style={styles.avatarWrap}>
            <View style={styles.avatar}>
              <LinearGradient colors={colors.gradientPrimary} style={StyleSheet.absoluteFill} />
              <Text style={styles.avatarText}>O</Text>
            </View>
            <TouchableOpacity style={styles.editAvatarBtn}>
              <View style={styles.editAvatarInner}>
                <Ionicons name="camera" size={14} color={colors.textPrimary} />
              </View>
            </TouchableOpacity>
          </View>

          <Text style={styles.profileName}>Omar Benali</Text>
          <Text style={styles.profileEmail}>omar@example.com</Text>

          {/* Verified badge */}
          <View style={styles.verifiedBadge}>
            <Ionicons name="shield-checkmark" size={13} color={colors.success} />
            <Text style={styles.verifiedText}>Verified Member</Text>
          </View>

          {/* Stats */}
          <View style={styles.statsRow}>
            {PROFILE_STATS.map((stat, i) => (
              <React.Fragment key={stat.label}>
                {i > 0 && <View style={styles.statsDivider} />}
                <View style={styles.statItem}>
                  <Text style={styles.statIcon}>{stat.icon}</Text>
                  <Text style={styles.statValue}>{stat.value}</Text>
                  <Text style={styles.statLabel}>{stat.label}</Text>
                </View>
              </React.Fragment>
            ))}
          </View>
        </View>

        {/* AI score card */}
        <View style={styles.aiScoreCard}>
          <LinearGradient
            colors={['rgba(0,229,204,0.1)', 'rgba(59,130,246,0.06)']}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.aiScoreLeft}>
            <View style={styles.aiScoreIcon}>
              <LinearGradient colors={colors.gradientPrimary} style={StyleSheet.absoluteFill} />
              <Ionicons name="sparkles" size={18} color="#040810" />
            </View>
            <View>
              <Text style={styles.aiScoreTitle}>Community Score</Text>
              <Text style={styles.aiScoreSub}>Top 12% of finders</Text>
            </View>
          </View>
          <View style={styles.aiScoreRight}>
            <Text style={styles.aiScoreValue}>4.9</Text>
            <Text style={styles.aiScoreStar}>⭐</Text>
          </View>
        </View>

        {/* Menu sections */}
        {MENU_ITEMS.map((section) => (
          <View key={section.title} style={styles.menuSection}>
            <Text style={styles.menuSectionTitle}>{section.title}</Text>
            <View style={styles.menuCard}>
              <LinearGradient
                colors={['rgba(14,21,32,0.8)', 'rgba(10,16,26,0.7)']}
                style={StyleSheet.absoluteFill}
              />
              {section.items.map((item, i) => (
                <React.Fragment key={item.label}>
                  <TouchableOpacity
                    style={styles.menuItem}
                    onPress={() => item.nav && navigation.navigate(item.nav)}
                    activeOpacity={0.7}
                  >
                    <View style={[styles.menuIconWrap, { backgroundColor: `${item.color}18`, borderColor: `${item.color}30` }]}>
                      <Ionicons name={item.icon} size={18} color={item.color} />
                    </View>
                    <Text style={styles.menuLabel}>{item.label}</Text>
                    <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
                  </TouchableOpacity>
                  {i < section.items.length - 1 && <View style={styles.menuSeparator} />}
                </React.Fragment>
              ))}
            </View>
          </View>
        ))}

        {/* Quick toggle */}
        <View style={styles.menuSection}>
          <Text style={styles.menuSectionTitle}>Appearance</Text>
          <View style={styles.menuCard}>
            <LinearGradient
              colors={['rgba(14,21,32,0.8)', 'rgba(10,16,26,0.7)']}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.menuItem}>
              <View style={[styles.menuIconWrap, { backgroundColor: 'rgba(99,102,241,0.15)', borderColor: 'rgba(99,102,241,0.3)' }]}>
                <Ionicons name="moon" size={18} color={colors.indigo} />
              </View>
              <Text style={[styles.menuLabel, { flex: 1 }]}>Dark Mode</Text>
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: colors.surfaceElevated, true: colors.teal }}
                thumbColor="#fff"
              />
            </View>
          </View>
        </View>

        {/* Logout */}
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => navigation.replace('Login')}
        >
          <LinearGradient
            colors={['rgba(239,68,68,0.1)', 'rgba(239,68,68,0.05)']}
            style={StyleSheet.absoluteFill}
          />
          <Ionicons name="log-out-outline" size={20} color={colors.danger} />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

        <Text style={styles.version}>Findly v1.0.0 • Made with ❤️</Text>

        <View style={{ height: 40 }} />
      </ScrollView>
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
  },
  headerTitle: { flex: 1, fontSize: 26, fontWeight: '800', color: colors.textPrimary, letterSpacing: -0.5 },
  settingsBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  notifBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notifBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.danger,
    borderWidth: 1,
    borderColor: colors.background,
  },

  content: { paddingHorizontal: Spacing.xl },

  // Profile card
  profileCard: {
    borderRadius: BorderRadius['2xl'],
    borderWidth: 1,
    borderColor: colors.glassBorder,
    overflow: 'hidden',
    marginBottom: Spacing.md,
    alignItems: 'center',
    paddingBottom: Spacing.xl,
    ...shadows.card,
  },
  coverGradient: {
    height: 100,
    width: '100%',
    overflow: 'hidden',
    marginBottom: -44,
  },
  coverCircle1: {
    position: 'absolute',
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(0,229,204,0.12)',
    top: -20,
    left: -20,
  },
  coverCircle2: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(59,130,246,0.12)',
    bottom: -10,
    right: 30,
  },

  avatarWrap: { position: 'relative', marginBottom: 12, zIndex: 1 },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.background,
    ...shadows.teal,
  },
  avatarText: { fontSize: 36, fontWeight: '900', color: '#040810' },
  editAvatarBtn: {
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
  editAvatarInner: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 2,
    borderColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },

  profileName: { fontSize: 24, fontWeight: '800', color: colors.textPrimary, letterSpacing: -0.3 },
  profileEmail: { fontSize: 14, color: colors.textMuted, marginTop: 3, marginBottom: 10 },

  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(16,185,129,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(16,185,129,0.25)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
    marginBottom: Spacing.lg,
  },
  verifiedText: { fontSize: 12, color: colors.success, fontWeight: '600' },

  statsRow: {
    flexDirection: 'row',
    width: '100%',
    paddingHorizontal: Spacing.lg,
    gap: 0,
  },
  statsDivider: {
    width: 1,
    backgroundColor: colors.glassBorder,
    marginVertical: 8,
  },
  statItem: { flex: 1, alignItems: 'center', gap: 3 },
  statIcon: { fontSize: 20, marginBottom: 2 },
  statValue: { fontSize: 22, fontWeight: '900', color: colors.textPrimary },
  statLabel: { fontSize: 12, color: colors.textMuted, fontWeight: '500' },

  // AI Score
  aiScoreCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: Spacing.base,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    overflow: 'hidden',
    marginBottom: Spacing.md,
  },
  aiScoreLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  aiScoreIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.teal,
  },
  aiScoreTitle: { fontSize: 15, fontWeight: '700', color: colors.textPrimary, marginBottom: 2 },
  aiScoreSub: { fontSize: 12, color: colors.teal },
  aiScoreRight: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  aiScoreValue: { fontSize: 28, fontWeight: '900', color: colors.textPrimary },
  aiScoreStar: { fontSize: 22, marginTop: -4 },

  // Menu
  menuSection: { marginBottom: Spacing.md },
  menuSectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textMuted,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 8,
    paddingLeft: 4,
  },
  menuCard: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
  },
  menuIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  menuLabel: { flex: 1, fontSize: 15, color: colors.textPrimary, fontWeight: '500' },
  menuSeparator: { height: 1, backgroundColor: colors.glassBorder, marginLeft: Spacing.base + 38 + 12 },

  // Logout
  logoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 15,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: 'rgba(239,68,68,0.25)',
    overflow: 'hidden',
    marginBottom: Spacing.md,
  },
  logoutText: { fontSize: 16, color: colors.danger, fontWeight: '700' },

  version: {
    textAlign: 'center',
    fontSize: 12,
    color: colors.textMuted,
    marginBottom: Spacing.xl,
  },
});
