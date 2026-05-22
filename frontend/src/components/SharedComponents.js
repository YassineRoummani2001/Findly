import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, BorderRadius, Typography, Spacing, Shadows } from '../theme';
import { useTheme } from '../theme/ThemeContext';
import { makeShadows } from '../theme/colors';

export const FindlyLogo = ({ size = 'md', showTagline = false }) => {
  const { colors, isDark } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);
  const sizes = {
    sm: { icon: 20, text: 20, tagline: 11 },
    md: { icon: 28, text: 26, tagline: 13 },
    lg: { icon: 40, text: 36, tagline: 15 },
    xl: { icon: 52, text: 46, tagline: 17 },
  };

  const s = sizes[size];

  return (
    <View style={styles.logoContainer}>
      <View style={styles.logoRow}>
        <View style={[styles.iconWrapper, { width: s.icon + 16, height: s.icon + 16, borderRadius: (s.icon + 16) / 2 }]}>
          <LinearGradient
            colors={colors.gradientPrimary}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
          <Ionicons name="location" size={s.icon} color="#040810" />
        </View>
        <Text style={[styles.logoText, { fontSize: s.text }]}>
          Find<Text style={styles.logoAccent}>ly</Text>
        </Text>
      </View>
      {showTagline && (
        <Text style={[styles.tagline, { fontSize: s.tagline }]}>
          Lost today, <Text style={styles.taglineAccent}>found tomorrow.</Text>
        </Text>
      )}
    </View>
  );
};

export const GlassCard = ({ children, style, glowing = false }) => {
  const { colors, isDark } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);
  return (
    <View style={[styles.glassCard, glowing && styles.glowingCard, style]}>
      {glowing && (
        <LinearGradient
          colors={['rgba(0,229,204,0.05)', 'transparent']}
          style={StyleSheet.absoluteFill}
        />
      )}
      {children}
    </View>
  );
};

export const SectionHeader = ({ title, subtitle, action, onAction }) => {
  const { colors, isDark } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);
  return (
  <View style={styles.sectionHeader}>
    <View style={styles.sectionTitleWrap}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {subtitle && <Text style={styles.sectionSubtitle}>{subtitle}</Text>}
    </View>
    {action && (
      <TouchableOpacity onPress={onAction}>
        <Text style={styles.sectionAction}>{action}</Text>
      </TouchableOpacity>
    )}
  </View>
)};

export const AIBadge = ({ score, style }) => {
  const { colors, isDark } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);
  return (
  <View style={[styles.aiBadgeWrapper, style]}>
    <LinearGradient
      colors={colors.gradientPrimary}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={styles.aiBadge}
    >
      <Ionicons name="sparkles" size={12} color="#040810" />
      <Text style={styles.aiText}>AI Match: {score}%</Text>
    </LinearGradient>
  </View>
)};

export const CategoryChip = ({ icon, label, active, onPress }) => {
  const { colors, isDark } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);
  return (
  <TouchableOpacity
    onPress={onPress}
    activeOpacity={0.75}
    style={[styles.categoryChip, active && styles.categoryChipActive]}
  >
    {active ? (
      <LinearGradient
        colors={colors.gradientPrimary}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.categoryChipGradient}
      >
        <Text style={styles.chipIconActive}>{icon}</Text>
        <Text style={styles.chipLabelActive}>{label}</Text>
      </LinearGradient>
    ) : (
      <View style={styles.categoryChipInner}>
        <Text style={styles.chipIcon}>{icon}</Text>
        <Text style={styles.chipLabel}>{label}</Text>
      </View>
    )}
  </TouchableOpacity>
)};

export const SkeletonLoader = ({ width, height, style }) => {
  const { colors, isDark } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);
  return (
  <View
    style={[
      styles.skeleton,
      { width: width || '100%', height: height || 16 },
      style,
    ]}
  />
)};

export const EmptyState = ({ icon, title, subtitle, action, onAction }) => {
  const { colors, isDark } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);
  return (
  <View style={styles.emptyState}>
    <View style={styles.emptyIconWrap}>
      <LinearGradient
        colors={['rgba(0,229,204,0.1)', 'rgba(59,130,246,0.05)']}
        style={StyleSheet.absoluteFill}
      />
      <Text style={styles.emptyIcon}>{icon || '🔍'}</Text>
    </View>
    <Text style={styles.emptyTitle}>{title || 'Nothing here yet'}</Text>
    {subtitle && <Text style={styles.emptySubtitle}>{subtitle}</Text>}
    {action && (
      <TouchableOpacity onPress={onAction} style={styles.emptyAction}>
        <Text style={styles.emptyActionText}>{action}</Text>
      </TouchableOpacity>
    )}
  </View>
)};

const makeStyles = (colors, shadows) => StyleSheet.create({
  // Logo
  logoContainer: { alignItems: 'center' },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    ...shadows.teal,
  },
  logoText: {
    fontWeight: Typography.fontWeight.black,
    color: colors.textPrimary,
    letterSpacing: -0.5,
  },
  logoAccent: { color: colors.teal },
  tagline: {
    color: colors.textSecondary,
    marginTop: 8,
    fontWeight: Typography.fontWeight.regular,
  },
  taglineAccent: {
    color: colors.teal,
    fontWeight: Typography.fontWeight.semiBold,
  },

  // Glass Card
  glassCard: {
    backgroundColor: colors.glassBg,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    overflow: 'hidden',
    ...shadows.card,
  },
  glowingCard: {
    borderColor: colors.cardBorder,
  },

  // Section Header
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginBottom: Spacing.base,
  },
  sectionTitleWrap: { flex: 1 },
  sectionTitle: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.bold,
    color: colors.textPrimary,
  },
  sectionSubtitle: {
    fontSize: Typography.fontSize.xs,
    color: colors.textMuted,
    marginTop: 2,
  },
  sectionAction: {
    fontSize: Typography.fontSize.sm,
    color: colors.teal,
    fontWeight: Typography.fontWeight.medium,
  },

  // AI Badge
  aiBadgeWrapper: { borderRadius: BorderRadius.full, overflow: 'hidden' },
  aiBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  aiText: {
    fontSize: Typography.fontSize.xs,
    fontWeight: Typography.fontWeight.bold,
    color: '#040810',
  },

  // Category chip
  categoryChip: {
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.glassBorder,
    marginRight: Spacing.sm,
  },
  categoryChipActive: {
    borderColor: 'transparent',
  },
  categoryChipGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    gap: 5,
  },
  categoryChipInner: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 8,
    gap: 5,
    backgroundColor: colors.surfaceElevated,
  },
  chipIcon: { fontSize: 14 },
  chipLabel: {
    fontSize: Typography.fontSize.sm,
    color: colors.textSecondary,
    fontWeight: Typography.fontWeight.medium,
  },
  chipIconActive: { fontSize: 14 },
  chipLabelActive: {
    fontSize: Typography.fontSize.sm,
    color: '#040810',
    fontWeight: Typography.fontWeight.semiBold,
  },

  // Skeleton
  skeleton: {
    backgroundColor: colors.surfaceElevated,
    borderRadius: BorderRadius.sm,
  },

  // Empty State
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing['3xl'],
  },
  emptyIconWrap: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginBottom: Spacing.base,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  emptyIcon: { fontSize: 32 },
  emptyTitle: {
    fontSize: Typography.fontSize.md,
    fontWeight: Typography.fontWeight.semiBold,
    color: colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  emptySubtitle: {
    fontSize: Typography.fontSize.sm,
    color: colors.textMuted,
    textAlign: 'center',
    lineHeight: 20,
  },
  emptyAction: {
    marginTop: Spacing.base,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.sm,
    backgroundColor: colors.tealSoft,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  emptyActionText: {
    color: colors.teal,
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.medium,
  },
});
