import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, BorderRadius, Typography, Spacing, Shadows } from '../theme';
import { useTheme } from '../theme/ThemeContext';
import { makeShadows } from '../theme/colors';

export const ItemCard = ({
  item,
  onPress,
  style,
  compact = false,
}) => {
  const { colors, isDark } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);
  const isLost = item?.type === 'lost';

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[styles.card, compact && styles.cardCompact, style]}
    >
      {/* Image section */}
      <View style={[styles.imageContainer, compact && styles.imageCompact]}>
        {item?.image ? (
          <Image
            source={{ uri: item.image }}
            style={StyleSheet.absoluteFill}
            resizeMode="cover"
          />
        ) : (
          <LinearGradient
            colors={isLost ? ['#1A0A0A', '#2D1010'] : ['#0A1A10', '#102D1A']}
            style={StyleSheet.absoluteFill}
          />
        )}

        {/* Type badge */}
        <View style={[styles.typeBadge, isLost ? styles.lostBadge : styles.foundBadge]}>
          <Text style={[styles.typeBadgeText, isLost ? styles.lostText : styles.foundText]}>
            {isLost ? 'LOST' : 'FOUND'}
          </Text>
        </View>

        {/* AI Score badge */}
        {item?.aiScore && (
          <View style={styles.aiScoreBadge}>
            <LinearGradient
              colors={colors.gradientPrimary}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.aiScoreGradient}
            >
              <Ionicons name="sparkles" size={9} color="#040810" />
              <Text style={styles.aiScoreText}>{item.aiScore}%</Text>
            </LinearGradient>
          </View>
        )}
      </View>

      {/* Content */}
      <View style={[styles.content, compact && styles.contentCompact]}>
        <Text style={[styles.title, compact && styles.titleCompact]} numberOfLines={1}>
          {item?.title || 'Unknown Item'}
        </Text>

        <View style={styles.metaRow}>
          <Ionicons name="location-outline" size={12} color={colors.textMuted} />
          <Text style={styles.metaText} numberOfLines={1}>
            {item?.location || 'Location unknown'}
          </Text>
        </View>

        <View style={styles.metaRow}>
          <Ionicons name="time-outline" size={12} color={colors.textMuted} />
          <Text style={styles.metaText}>{item?.time || 'Recently'}</Text>
        </View>

        {!compact && (
          <View style={styles.footer}>
            <View style={styles.categoryChip}>
              <Text style={styles.categoryText}>{item?.category || 'Other'}</Text>
            </View>
            <TouchableOpacity style={styles.heartBtn}>
              <Ionicons name="heart-outline" size={16} color={colors.textMuted} />
            </TouchableOpacity>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const makeStyles = (colors, shadows) => StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    overflow: 'hidden',
    ...shadows.card,
    width: 175,
    marginRight: Spacing.md,
  },
  cardCompact: {
    width: '100%',
    flexDirection: 'row',
    marginRight: 0,
    marginBottom: Spacing.md,
  },

  imageContainer: {
    height: 130,
    backgroundColor: colors.surfaceElevated,
    overflow: 'hidden',
  },
  imageCompact: {
    height: 80,
    width: 80,
    borderRadius: BorderRadius.md,
    margin: Spacing.sm,
    overflow: 'hidden',
  },

  typeBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.sm,
  },
  lostBadge: {
    backgroundColor: 'rgba(239,68,68,0.2)',
    borderWidth: 1,
    borderColor: 'rgba(239,68,68,0.5)',
  },
  foundBadge: {
    backgroundColor: 'rgba(16,185,129,0.2)',
    borderWidth: 1,
    borderColor: 'rgba(16,185,129,0.5)',
  },
  typeBadgeText: {
    fontSize: 9,
    fontWeight: Typography.fontWeight.bold,
    letterSpacing: 1,
  },
  lostText: { color: '#FF6B6B' },
  foundText: { color: '#10B981' },

  aiScoreBadge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
  },
  aiScoreGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
    paddingVertical: 3,
    gap: 3,
  },
  aiScoreText: {
    fontSize: 9,
    fontWeight: Typography.fontWeight.bold,
    color: '#040810',
  },

  content: {
    padding: Spacing.md,
    flex: 0,
  },
  contentCompact: {
    flex: 1,
    justifyContent: 'center',
  },

  title: {
    fontSize: Typography.fontSize.base,
    fontWeight: Typography.fontWeight.semiBold,
    color: colors.textPrimary,
    marginBottom: 5,
  },
  titleCompact: {
    fontSize: Typography.fontSize.sm,
    marginBottom: 3,
  },

  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 3,
  },
  metaText: {
    fontSize: Typography.fontSize.xs,
    color: colors.textMuted,
    flex: 1,
  },

  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  categoryChip: {
    backgroundColor: colors.tealSoft,
    borderRadius: BorderRadius.full,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  categoryText: {
    fontSize: 10,
    color: colors.teal,
    fontWeight: Typography.fontWeight.medium,
  },
  heartBtn: {
    padding: 2,
  },
});
