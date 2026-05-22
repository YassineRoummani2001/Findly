import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../theme';
import { useTheme } from '../../theme/ThemeContext';
import { makeShadows } from '../../theme/colors';
import { AIBadge, GlassCard } from '../../components/SharedComponents';
import { GradientButton } from '../../components/GradientButton';

const { width, height } = Dimensions.get('window');

export default function ItemDetailsScreen({ navigation, route }) {
  const { colors, isDark } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);
  const item = route?.params?.item || {
    type: 'found',
    title: 'Black Wallet',
    category: 'Wallet',
    location: 'Near Maaif, Casablanca',
    time: '5h ago',
    aiScore: 87,
    description:
      'Black leather wallet found near a coffee shop in Maaif. It contains cards and some cash. If this is yours please contact me.',
    date: '18 May 2026, 3:30 PM',
    user: { name: 'Youssef K.', initials: 'YK' },
  };

  const isLost = item.type === 'lost';
  const [saved, setSaved] = useState(false);

  return (
    <View style={styles.container}>
      <LinearGradient colors={colors.gradientBackground} style={StyleSheet.absoluteFill} />

      {/* Image hero */}
      <View style={styles.heroContainer}>
        <LinearGradient
          colors={isLost ? ['#1A0510', '#2D0A1A'] : ['#051A10', '#0A2D1A']}
          style={StyleSheet.absoluteFill}
        />
        {/* Grid overlay */}
        <View style={styles.heroGrid} pointerEvents="none">
          {[...Array(5)].map((_, i) => (
            <View key={i} style={[styles.heroGridLine, { top: (height * 0.38 / 5) * i }]} />
          ))}
        </View>

        <Text style={styles.heroEmoji}>
          {item.category === 'Phone' ? '📱'
            : item.category === 'Wallet' ? '👛'
            : item.category === 'Keys' ? '🔑'
            : item.category === 'Bag' ? '🎒'
            : item.category === 'Electronics' ? '🎧'
            : '📦'}
        </Text>

        {/* Overlay gradient */}
        <LinearGradient
          colors={['transparent', colors.background]}
          style={styles.heroOverlay}
        />

        {/* Back button */}
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <View style={styles.backBtnInner}>
            <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
          </View>
        </TouchableOpacity>

        {/* Save button */}
        <TouchableOpacity style={styles.saveBtn} onPress={() => setSaved(!saved)}>
          <View style={styles.backBtnInner}>
            <Ionicons
              name={saved ? 'heart' : 'heart-outline'}
              size={20}
              color={saved ? colors.danger : colors.textPrimary}
            />
          </View>
        </TouchableOpacity>

        {/* Type badge */}
        <View style={[styles.typeBadge, isLost ? styles.lostBadge : styles.foundBadge]}>
          <View style={[styles.typeDot, { backgroundColor: isLost ? '#FF6B6B' : colors.success }]} />
          <Text style={[styles.typeBadgeText, { color: isLost ? '#FF6B6B' : colors.success }]}>
            {isLost ? 'LOST' : 'FOUND'}
          </Text>
        </View>
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Title row */}
        <View style={styles.titleRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.category}>{item.category}</Text>
          </View>
          <AIBadge score={item.aiScore} />
        </View>

        {/* Meta cards */}
        <View style={styles.metaGrid}>
          <View style={styles.metaCard}>
            <LinearGradient colors={['rgba(0,229,204,0.08)', 'transparent']} style={StyleSheet.absoluteFill} />
            <Ionicons name="location" size={18} color={colors.teal} />
            <Text style={styles.metaCardLabel}>Location</Text>
            <Text style={styles.metaCardValue}>{item.location}</Text>
          </View>
          <View style={styles.metaCard}>
            <LinearGradient colors={['rgba(59,130,246,0.08)', 'transparent']} style={StyleSheet.absoluteFill} />
            <Ionicons name="calendar" size={18} color={colors.blue} />
            <Text style={styles.metaCardLabel}>Date & Time</Text>
            <Text style={styles.metaCardValue}>{item.date || item.time}</Text>
          </View>
        </View>

        {/* Map preview */}
        <TouchableOpacity
          style={styles.mapCard}
          onPress={() => navigation.navigate('MapView')}
          activeOpacity={0.85}
        >
          <LinearGradient colors={['#0A1A2E', '#051228']} style={StyleSheet.absoluteFill} />
          {/* Mock map visual */}
          <View style={styles.mockMap}>
            <View style={styles.mockMapLine} />
            <View style={[styles.mockMapLine, { top: '40%', transform: [{ rotate: '30deg' }] }]} />
            <View style={styles.mapPinCenter}>
              <LinearGradient colors={colors.gradientPrimary} style={styles.mapPinGrad} />
              <Ionicons name="location" size={28} color="#040810" />
            </View>
            <View style={styles.mapPinGlowRing} />
          </View>
          <View style={styles.mapCardOverlay}>
            <Ionicons name="map" size={14} color={colors.teal} />
            <Text style={styles.mapCardText}>View on Map</Text>
            <Ionicons name="chevron-forward" size={14} color={colors.teal} />
          </View>
        </TouchableOpacity>

        {/* Description */}
        <View style={styles.descriptionCard}>
          <LinearGradient
            colors={['rgba(14,21,32,0.9)', 'rgba(10,16,26,0.8)']}
            style={StyleSheet.absoluteFill}
          />
          <Text style={styles.descriptionLabel}>Description</Text>
          <Text style={styles.descriptionText}>{item.description}</Text>
        </View>

        {/* AI Match section */}
        <TouchableOpacity
          style={styles.aiMatchCard}
          onPress={() => navigation.navigate('AIMatch')}
          activeOpacity={0.85}
        >
          <LinearGradient
            colors={['rgba(0,229,204,0.1)', 'rgba(59,130,246,0.06)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.aiMatchContent}>
            <View style={styles.aiMatchIconWrap}>
              <LinearGradient colors={colors.gradientPrimary} style={StyleSheet.absoluteFill} />
              <Ionicons name="sparkles" size={22} color="#040810" />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.aiMatchTitle}>AI Match Score</Text>
              <Text style={styles.aiMatchSub}>See all similar items nearby</Text>
            </View>
            <View style={styles.aiMatchScore}>
              <Text style={styles.aiMatchScoreText}>{item.aiScore}%</Text>
            </View>
          </View>
          {/* Progress bar */}
          <View style={styles.aiProgressBar}>
            <LinearGradient
              colors={colors.gradientPrimary}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.aiProgressFill, { width: `${item.aiScore}%` }]}
            />
          </View>
        </TouchableOpacity>

        {/* Reporter */}
        <View style={styles.reporterCard}>
          <LinearGradient
            colors={['rgba(14,21,32,0.9)', 'rgba(10,16,26,0.8)']}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.reporterAvatar}>
            <LinearGradient colors={colors.gradientPrimary} style={StyleSheet.absoluteFill} />
            <Text style={styles.reporterAvatarText}>{item.user?.initials || 'U'}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.reporterName}>{item.user?.name || 'Anonymous'}</Text>
            <Text style={styles.reporterLabel}>Posted {item.time}</Text>
          </View>
          <View style={styles.reporterBadge}>
            <Ionicons name="shield-checkmark" size={14} color={colors.success} />
            <Text style={styles.reporterBadgeText}>Verified</Text>
          </View>
        </View>

        {/* CTA */}
        <View style={styles.ctaSection}>
          <GradientButton
            title={isLost ? 'I Found This Item' : 'Contact Finder'}
            onPress={() => navigation.navigate('Messages')}
            size="lg"
            icon={<Ionicons name={isLost ? 'checkmark-circle' : 'chatbubble-ellipses'} size={20} color="#040810" />}
          />
          <TouchableOpacity style={styles.reportBtn}>
            <Ionicons name="flag-outline" size={16} color={colors.textMuted} />
            <Text style={styles.reportBtnText}>Report post</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const makeStyles = (colors, shadows) => StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },

  // Hero
  heroContainer: {
    height: height * 0.38,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroGrid: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  heroGridLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  heroEmoji: { fontSize: 80, zIndex: 1 },
  heroOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 120,
  },

  backBtn: { position: 'absolute', top: 55, left: 20, zIndex: 10 },
  saveBtn: { position: 'absolute', top: 55, right: 20, zIndex: 10 },
  backBtnInner: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(8,12,20,0.7)',
    borderWidth: 1,
    borderColor: colors.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },

  typeBadge: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
  },
  lostBadge: {
    backgroundColor: 'rgba(239,68,68,0.15)',
    borderColor: 'rgba(239,68,68,0.4)',
  },
  foundBadge: {
    backgroundColor: 'rgba(16,185,129,0.15)',
    borderColor: 'rgba(16,185,129,0.4)',
  },
  typeDot: { width: 6, height: 6, borderRadius: 3 },
  typeBadgeText: { fontSize: 11, fontWeight: '800', letterSpacing: 1 },

  // Content
  content: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    marginTop: -20,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    marginBottom: Spacing.base,
    paddingTop: Spacing.sm,
  },
  title: { fontSize: 28, fontWeight: '800', color: colors.textPrimary, letterSpacing: -0.5, marginBottom: 3 },
  category: { fontSize: 14, color: colors.textMuted, fontWeight: '500' },

  // Meta grid
  metaGrid: { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.md },
  metaCard: {
    flex: 1,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    padding: Spacing.md,
    gap: 4,
    overflow: 'hidden',
    backgroundColor: colors.surfaceElevated,
  },
  metaCardLabel: { fontSize: 11, color: colors.textMuted, fontWeight: '600', marginTop: 2 },
  metaCardValue: { fontSize: 13, color: colors.textPrimary, fontWeight: '600', lineHeight: 18 },

  // Map card
  mapCard: {
    height: 140,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mockMap: { flex: 1, width: '100%', alignItems: 'center', justifyContent: 'center' },
  mockMapLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(0,229,204,0.1)',
    top: '60%',
  },
  mapPinCenter: {
    width: 44,
    height: 44,
    borderRadius: 22,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.teal,
  },
  mapPinGrad: { ...StyleSheet.absoluteFillObject },
  mapPinGlowRing: {
    position: 'absolute',
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 1,
    borderColor: 'rgba(0,229,204,0.25)',
    backgroundColor: 'rgba(0,229,204,0.05)',
  },
  mapCardOverlay: {
    position: 'absolute',
    bottom: 10,
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(0,229,204,0.12)',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  mapCardText: { fontSize: 12, color: colors.teal, fontWeight: '600' },

  // Description
  descriptionCard: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    padding: Spacing.base,
    marginBottom: Spacing.md,
    overflow: 'hidden',
  },
  descriptionLabel: { fontSize: 12, fontWeight: '700', color: colors.textMuted, marginBottom: 8, letterSpacing: 0.5, textTransform: 'uppercase' },
  descriptionText: { fontSize: 15, color: colors.textSecondary, lineHeight: 24 },

  // AI match
  aiMatchCard: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: Spacing.base,
    marginBottom: Spacing.md,
    overflow: 'hidden',
  },
  aiMatchContent: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 12 },
  aiMatchIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 22,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.teal,
  },
  aiMatchTitle: { fontSize: 15, fontWeight: '700', color: colors.textPrimary, marginBottom: 2 },
  aiMatchSub: { fontSize: 12, color: colors.teal },
  aiMatchScore: {
    backgroundColor: colors.tealSoft,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  aiMatchScoreText: { fontSize: 20, fontWeight: '900', color: colors.teal },
  aiProgressBar: {
    height: 4,
    backgroundColor: colors.surfaceElevated,
    borderRadius: 2,
    overflow: 'hidden',
  },
  aiProgressFill: { height: '100%', borderRadius: 2 },

  // Reporter
  reporterCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    padding: Spacing.base,
    marginBottom: Spacing.lg,
    overflow: 'hidden',
  },
  reporterAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.teal,
  },
  reporterAvatarText: { fontSize: 18, fontWeight: '700', color: '#040810' },
  reporterName: { fontSize: 15, fontWeight: '700', color: colors.textPrimary, marginBottom: 2 },
  reporterLabel: { fontSize: 12, color: colors.textMuted },
  reporterBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: 'rgba(16,185,129,0.1)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
  },
  reporterBadgeText: { fontSize: 11, color: colors.success, fontWeight: '600' },

  // CTA
  ctaSection: { gap: 12 },
  reportBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
  },
  reportBtnText: { fontSize: 13, color: colors.textMuted },
});
