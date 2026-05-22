import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../theme';
import { useTheme } from '../../theme/ThemeContext';
import { makeShadows } from '../../theme/colors';
import { MOCK_ITEMS } from '../../data/mockData';

const { width } = Dimensions.get('window');

const AI_MATCHES = [
  { ...MOCK_ITEMS[1], matchScore: 94, matchReason: 'Same category, location & color' },
  { ...MOCK_ITEMS[3], matchScore: 78, matchReason: 'Similar description & time frame' },
  { ...MOCK_ITEMS[5], matchScore: 63, matchReason: 'Nearby location, different color' },
];

export default function AIMatchScreen({ navigation }) {
  const { colors, isDark } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);
  const [selected, setSelected] = useState(null);

  return (
    <View style={styles.container}>
      <LinearGradient colors={colors.gradientBackground} style={StyleSheet.absoluteFill} />

      {/* Animated background */}
      <View style={styles.bgGlow1} />
      <View style={styles.bgGlow2} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <View style={styles.backBtnInner}>
            <Ionicons name="arrow-back" size={20} color={colors.textSecondary} />
          </View>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>AI Matches</Text>
        <View style={styles.aiBadgeHeader}>
          <LinearGradient colors={colors.gradientPrimary} style={StyleSheet.absoluteFill} />
          <Ionicons name="sparkles" size={14} color="#040810" />
          <Text style={styles.aiBadgeText}>LIVE</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.content}>
        {/* Hero AI visualization */}
        <View style={styles.aiHero}>
          <LinearGradient
            colors={['rgba(0,229,204,0.1)', 'rgba(59,130,246,0.06)', 'transparent']}
            style={StyleSheet.absoluteFill}
          />
          {/* Central node */}
          <View style={styles.centralNode}>
            <LinearGradient colors={colors.gradientPrimary} style={StyleSheet.absoluteFill} />
            <Ionicons name="sparkles" size={36} color="#040810" />
          </View>
          {/* Ring */}
          <View style={styles.nodeRing} />
          <View style={styles.nodeRing2} />

          {/* Connection lines */}
          {[0, 1, 2].map((i) => (
            <View
              key={i}
              style={[
                styles.connectionLine,
                {
                  transform: [{ rotate: `${i * 120}deg` }],
                  backgroundColor: `rgba(0,229,204,${0.4 - i * 0.1})`,
                },
              ]}
            />
          ))}

          {/* Satellite nodes */}
          {[
            { top: -10, left: '50%', emoji: '📱', score: 94 },
            { bottom: 10, left: '15%', emoji: '👛', score: 78 },
            { bottom: 10, right: '15%', emoji: '🎒', score: 63 },
          ].map((node, i) => (
            <View key={i} style={[styles.satelliteNode, node]}>
              <View style={styles.satelliteInner}>
                <LinearGradient
                  colors={[`rgba(0,229,204,0.2)`, 'rgba(59,130,246,0.1)']}
                  style={StyleSheet.absoluteFill}
                />
                <Text style={{ fontSize: 18 }}>{node.emoji}</Text>
              </View>
              <View style={styles.satelliteScore}>
                <Text style={styles.satelliteScoreText}>{node.score}%</Text>
              </View>
            </View>
          ))}

          {/* Center label */}
          <Text style={styles.heroLabel}>AI analyzing 847 nearby items</Text>
        </View>

        {/* Stats row */}
        <View style={styles.statsRow}>
          <StatCard icon="🎯" value="3" label="Matches" color={colors.teal} />
          <StatCard icon="📍" value="12" label="Nearby" color={colors.blue} />
          <StatCard icon="⚡" value="2s" label="Scan time" color={colors.indigo} />
        </View>

        {/* Matches */}
        <Text style={styles.sectionTitle}>Best Matches</Text>

        {AI_MATCHES.map((match, i) => (
          <TouchableOpacity
            key={match.id}
            style={[styles.matchCard, selected === match.id && styles.matchCardSelected]}
            onPress={() => setSelected(match.id)}
            activeOpacity={0.85}
          >
            {selected === match.id && (
              <LinearGradient
                colors={['rgba(0,229,204,0.08)', 'rgba(0,229,204,0.02)']}
                style={StyleSheet.absoluteFill}
              />
            )}
            {/* Rank badge */}
            <View style={[styles.rankBadge, { backgroundColor: i === 0 ? 'rgba(245,158,11,0.2)' : colors.surfaceElevated }]}>
              <Text style={[styles.rankText, { color: i === 0 ? colors.warning : colors.textMuted }]}>
                #{i + 1}
              </Text>
            </View>

            {/* Item emoji */}
            <View style={styles.matchEmoji}>
              <LinearGradient
                colors={['rgba(0,229,204,0.15)', 'rgba(59,130,246,0.08)']}
                style={StyleSheet.absoluteFill}
              />
              <Text style={{ fontSize: 28 }}>
                {match.category === 'Phone' ? '📱' :
                 match.category === 'Wallet' ? '👛' :
                 match.category === 'Bag' ? '🎒' : '📦'}
              </Text>
            </View>

            <View style={styles.matchInfo}>
              <Text style={styles.matchTitle}>{match.title}</Text>
              <Text style={styles.matchLocation}>
                <Ionicons name="location-outline" size={11} color={colors.textMuted} /> {match.location}
              </Text>
              <View style={styles.matchReasonChip}>
                <Text style={styles.matchReasonText}>{match.matchReason}</Text>
              </View>
            </View>

            {/* Score */}
            <View style={styles.matchScoreWrap}>
              <View style={styles.matchScoreRing}>
                <LinearGradient
                  colors={
                    match.matchScore >= 85
                      ? colors.gradientPrimary
                      : match.matchScore >= 70
                      ? [colors.blue, colors.indigo]
                      : ['#F59E0B', '#D97706']
                  }
                  style={StyleSheet.absoluteFill}
                />
                <Text style={styles.matchScoreText}>{match.matchScore}%</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
            </View>
          </TouchableOpacity>
        ))}

        {/* AI Recommendations */}
        <View style={styles.recommendCard}>
          <LinearGradient
            colors={['rgba(0,229,204,0.06)', 'rgba(59,130,246,0.04)']}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.recommendHeader}>
            <Ionicons name="bulb" size={18} color={colors.warning} />
            <Text style={styles.recommendTitle}>AI Recommendations</Text>
          </View>
          {[
            '📸 Add more photos to increase match accuracy by 23%',
            '📍 Your item was reported in 3 nearby areas',
            '⏰ Best time to search: 6-8 AM & 5-7 PM',
          ].map((tip, i) => (
            <View key={i} style={styles.tip}>
              <Text style={styles.tipText}>{tip}</Text>
            </View>
          ))}
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

function StatCard({ icon, value, label, color }) {
  const { colors } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);
  return (
    <View style={styles.statCard}>
      <LinearGradient
        colors={[`${color}15`, `${color}05`]}
        style={StyleSheet.absoluteFill}
      />
      <Text style={styles.statIcon}>{icon}</Text>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

const makeStyles = (colors, shadows) => StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  bgGlow1: {
    position: 'absolute',
    top: -50,
    left: -50,
    width: 250,
    height: 250,
    borderRadius: 125,
    backgroundColor: 'rgba(0,229,204,0.06)',
  },
  bgGlow2: {
    position: 'absolute',
    bottom: 100,
    right: -80,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: 'rgba(59,130,246,0.05)',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 55,
    paddingBottom: 12,
    paddingHorizontal: Spacing.xl,
  },
  backBtn: { marginRight: Spacing.md },
  backBtnInner: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: { flex: 1, fontSize: 20, fontWeight: '800', color: colors.textPrimary },
  aiBadgeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
  },
  aiBadgeText: { fontSize: 11, fontWeight: '800', color: '#040810', letterSpacing: 1 },

  content: { paddingHorizontal: Spacing.xl },

  // AI Hero
  aiHero: {
    height: 240,
    borderRadius: BorderRadius['2xl'],
    borderWidth: 1,
    borderColor: colors.cardBorder,
    marginBottom: Spacing.base,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  centralNode: {
    width: 80,
    height: 80,
    borderRadius: 40,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
    ...shadows.teal,
  },
  nodeRing: {
    position: 'absolute',
    width: 130,
    height: 130,
    borderRadius: 65,
    borderWidth: 1,
    borderColor: 'rgba(0,229,204,0.2)',
  },
  nodeRing2: {
    position: 'absolute',
    width: 190,
    height: 190,
    borderRadius: 95,
    borderWidth: 1,
    borderColor: 'rgba(0,229,204,0.1)',
    borderStyle: 'dashed',
  },
  connectionLine: {
    position: 'absolute',
    width: 80,
    height: 1,
    left: '50%',
    top: '50%',
    transformOrigin: 'left center',
  },
  satelliteNode: {
    position: 'absolute',
    alignItems: 'center',
  },
  satelliteInner: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.cardBorder,
    overflow: 'hidden',
  },
  satelliteScore: {
    marginTop: 3,
    backgroundColor: colors.tealSoft,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  satelliteScoreText: { fontSize: 10, fontWeight: '800', color: colors.teal },
  heroLabel: {
    position: 'absolute',
    bottom: 12,
    fontSize: 12,
    color: colors.textMuted,
    fontWeight: '500',
  },

  // Stats
  statsRow: { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.lg },
  statCard: {
    flex: 1,
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    overflow: 'hidden',
    backgroundColor: colors.surfaceElevated,
    gap: 2,
  },
  statIcon: { fontSize: 20, marginBottom: 2 },
  statValue: { fontSize: 22, fontWeight: '900' },
  statLabel: { fontSize: 11, color: colors.textMuted, fontWeight: '500' },

  sectionTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: colors.textPrimary,
    marginBottom: Spacing.md,
  },

  // Match cards
  matchCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    overflow: 'hidden',
    backgroundColor: colors.surfaceElevated,
  },
  matchCardSelected: { borderColor: colors.cardBorder },
  rankBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rankText: { fontSize: 11, fontWeight: '800' },
  matchEmoji: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  matchInfo: { flex: 1 },
  matchTitle: { fontSize: 14, fontWeight: '700', color: colors.textPrimary, marginBottom: 3 },
  matchLocation: { fontSize: 12, color: colors.textMuted, marginBottom: 5 },
  matchReasonChip: {
    backgroundColor: colors.tealSoft,
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  matchReasonText: { fontSize: 10, color: colors.teal, fontWeight: '600' },
  matchScoreWrap: { alignItems: 'center', gap: 4 },
  matchScoreRing: {
    width: 46,
    height: 46,
    borderRadius: 23,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  matchScoreText: { fontSize: 12, fontWeight: '900', color: '#040810' },

  // Recommendations
  recommendCard: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    padding: Spacing.base,
    overflow: 'hidden',
    marginTop: Spacing.sm,
    gap: 8,
  },
  recommendHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  recommendTitle: { fontSize: 15, fontWeight: '700', color: colors.textPrimary },
  tip: {
    backgroundColor: colors.surfaceElevated,
    borderRadius: BorderRadius.md,
    padding: 10,
    borderWidth: 1,
    borderColor: colors.glassBorder,
  },
  tipText: { fontSize: 13, color: colors.textSecondary, lineHeight: 18 },
});
