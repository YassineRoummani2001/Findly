import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../theme';
import { useTheme } from '../../theme/ThemeContext';
import { makeShadows } from '../../theme/colors';
import { MOCK_ITEMS } from '../../data/mockData';

const { width, height } = Dimensions.get('window');

const PINS = [
  { id: '1', type: 'lost', emoji: '📱', count: 7, top: '22%', left: '15%' },
  { id: '2', type: 'found', emoji: '👛', count: 3, top: '45%', left: '60%' },
  { id: '3', type: 'lost', emoji: '🔑', count: 5, top: '65%', left: '30%' },
  { id: '4', type: 'found', emoji: '🎒', count: 12, top: '30%', left: '75%' },
  { id: '5', type: 'heat', top: '50%', left: '45%', size: 120 },
];

export default function MapViewScreen({ navigation }) {
  const { colors, isDark } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);
  const [activePin, setActivePin] = useState(null);
  const [filter, setFilter] = useState('all');

  const activeItem = MOCK_ITEMS.find((i) => i.id === activePin) || MOCK_ITEMS[0];

  return (
    <View style={styles.container}>
      {/* Dark map background */}
      <View style={styles.mapBackground}>
        <LinearGradient
          colors={['#050D1A', '#081425', '#0A1830']}
          style={StyleSheet.absoluteFill}
        />

        {/* Grid lines (simulated map roads) */}
        {[...Array(12)].map((_, i) => (
          <View
            key={`h${i}`}
            style={[
              styles.road,
              { top: `${8 + i * 8}%`, opacity: i % 3 === 0 ? 0.4 : 0.15 },
            ]}
          />
        ))}
        {[...Array(8)].map((_, i) => (
          <View
            key={`v${i}`}
            style={[
              styles.roadV,
              { left: `${12 + i * 12}%`, opacity: i % 3 === 0 ? 0.4 : 0.15 },
            ]}
          />
        ))}

        {/* Diagonal roads */}
        {[0, 1, 2].map((i) => (
          <View
            key={`d${i}`}
            style={[
              styles.roadDiag,
              { top: `${20 + i * 25}%`, left: `${5 + i * 20}%`, opacity: 0.12 },
            ]}
          />
        ))}

        {/* Heat zone */}
        <View style={styles.heatZone}>
          <LinearGradient
            colors={['rgba(0,229,204,0.15)', 'rgba(0,229,204,0.06)', 'transparent']}
            style={StyleSheet.absoluteFill}
          />
        </View>
        <View style={styles.heatZone2}>
          <LinearGradient
            colors={['rgba(239,68,68,0.1)', 'transparent']}
            style={StyleSheet.absoluteFill}
          />
        </View>

        {/* Map pins */}
        {PINS.filter((p) => p.type !== 'heat').map((pin) => {
          if (filter !== 'all' && pin.type !== filter) return null;
          return (
            <TouchableOpacity
              key={pin.id}
              style={[
                styles.pin,
                { top: pin.top, left: pin.left },
                pin.type === 'lost' ? styles.lostPin : styles.foundPin,
                activePin === pin.id && styles.pinActive,
              ]}
              onPress={() => setActivePin(activePin === pin.id ? null : pin.id)}
            >
              {activePin === pin.id && (
                <LinearGradient
                  colors={pin.type === 'lost' ? ['rgba(239,68,68,0.3)', 'rgba(239,68,68,0.1)'] : colors.gradientPrimary}
                  style={StyleSheet.absoluteFill}
                />
              )}
              <Text style={styles.pinEmoji}>{pin.emoji}</Text>
              <View
                style={[
                  styles.pinCount,
                  { backgroundColor: pin.type === 'lost' ? colors.danger : colors.teal },
                ]}
              >
                <Text style={styles.pinCountText}>{pin.count}</Text>
              </View>
            </TouchableOpacity>
          );
        })}

        {/* User location pulse */}
        <View style={styles.userLocation}>
          <View style={styles.userPulse} />
          <View style={styles.userDot}>
            <LinearGradient colors={colors.gradientPrimary} style={StyleSheet.absoluteFill} />
          </View>
        </View>
      </View>

      {/* Top overlay */}
      <View style={styles.topOverlay}>
        <LinearGradient
          colors={['rgba(5,13,26,0.95)', 'rgba(5,13,26,0)']}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.topRow}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
          </TouchableOpacity>

          <View style={styles.searchPill}>
            <LinearGradient
              colors={['rgba(14,21,32,0.95)', 'rgba(10,16,26,0.9)']}
              style={StyleSheet.absoluteFill}
            />
            <Ionicons name="search" size={16} color={colors.textMuted} />
            <Text style={styles.searchPillText}>Search this area...</Text>
          </View>

          <TouchableOpacity style={styles.filterBtn}>
            <Ionicons name="options-outline" size={20} color={colors.teal} />
          </TouchableOpacity>
        </View>

        {/* Filter chips */}
        <View style={styles.filterChips}>
          {['all', 'lost', 'found'].map((f) => (
            <TouchableOpacity
              key={f}
              style={[styles.filterChip, filter === f && styles.filterChipActive]}
              onPress={() => setFilter(f)}
            >
              {filter === f && (
                <LinearGradient colors={colors.gradientPrimary} style={StyleSheet.absoluteFill} />
              )}
              <Text style={[styles.filterChipText, filter === f && styles.filterChipTextActive]}>
                {f === 'all' ? '✨ All' : f === 'lost' ? '❌ Lost' : '✅ Found'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Legend */}
      <View style={styles.legend}>
        <LinearGradient
          colors={['rgba(14,21,32,0.9)', 'rgba(10,16,26,0.85)']}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: colors.danger }]} />
          <Text style={styles.legendText}>Lost</Text>
        </View>
        <View style={styles.legendDivider} />
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: colors.teal }]} />
          <Text style={styles.legendText}>Found</Text>
        </View>
        <View style={styles.legendDivider} />
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: 'rgba(0,229,204,0.4)' }]} />
          <Text style={styles.legendText}>Hot zone</Text>
        </View>
      </View>

      {/* Bottom card */}
      {activePin && (
        <TouchableOpacity
          style={styles.bottomCard}
          onPress={() => navigation.navigate('ItemDetails', { item: activeItem })}
          activeOpacity={0.9}
        >
          <LinearGradient
            colors={['rgba(14,21,32,0.98)', 'rgba(10,16,26,0.95)']}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.bottomCardContent}>
            <View style={styles.bottomCardEmoji}>
              <LinearGradient
                colors={['rgba(0,229,204,0.15)', 'rgba(59,130,246,0.08)']}
                style={StyleSheet.absoluteFill}
              />
              <Text style={{ fontSize: 28 }}>
                {activeItem.category === 'Phone' ? '📱' : activeItem.category === 'Wallet' ? '👛' : '📦'}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.bottomCardTitle}>{activeItem.title}</Text>
              <Text style={styles.bottomCardLocation}>
                <Ionicons name="location-outline" size={12} color={colors.textMuted} /> {activeItem.location}
              </Text>
              <Text style={styles.bottomCardTime}>{activeItem.time}</Text>
            </View>
            <View style={styles.bottomCardScore}>
              <LinearGradient colors={colors.gradientPrimary} style={StyleSheet.absoluteFill} />
              <Ionicons name="sparkles" size={10} color="#040810" />
              <Text style={styles.bottomCardScoreText}>{activeItem.aiScore}%</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
          </View>
        </TouchableOpacity>
      )}

      {/* Floating action buttons */}
      <View style={styles.fabGroup}>
        <TouchableOpacity style={styles.fabSmall}>
          <LinearGradient
            colors={['rgba(14,21,32,0.95)', 'rgba(10,16,26,0.9)']}
            style={StyleSheet.absoluteFill}
          />
          <Ionicons name="navigate" size={20} color={colors.teal} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.fabSmall}>
          <LinearGradient
            colors={['rgba(14,21,32,0.95)', 'rgba(10,16,26,0.9)']}
            style={StyleSheet.absoluteFill}
          />
          <Ionicons name="layers-outline" size={20} color={colors.textPrimary} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const makeStyles = (colors, shadows) => StyleSheet.create({
  container: { flex: 1, backgroundColor: '#050D1A' },

  // Map
  mapBackground: { flex: 1, position: 'relative' },
  road: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(0,229,204,0.3)',
  },
  roadV: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: 'rgba(0,229,204,0.3)',
  },
  roadDiag: {
    position: 'absolute',
    width: 200,
    height: 1,
    backgroundColor: 'rgba(0,229,204,0.25)',
    transform: [{ rotate: '35deg' }],
  },

  // Heat zones
  heatZone: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    top: '35%',
    left: '30%',
    overflow: 'hidden',
  },
  heatZone2: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    top: '20%',
    left: '50%',
    overflow: 'hidden',
  },

  // Pins
  pin: {
    position: 'absolute',
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    overflow: 'hidden',
    ...shadows.card,
  },
  lostPin: {
    borderColor: 'rgba(239,68,68,0.6)',
    backgroundColor: 'rgba(239,68,68,0.15)',
  },
  foundPin: {
    borderColor: colors.cardBorder,
    backgroundColor: 'rgba(0,229,204,0.12)',
  },
  pinActive: { borderWidth: 2.5 },
  pinEmoji: { fontSize: 22 },
  pinCount: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: '#050D1A',
  },
  pinCountText: { fontSize: 9, fontWeight: '900', color: '#040810' },

  // User location
  userLocation: {
    position: 'absolute',
    top: '55%',
    left: '48%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  userPulse: {
    position: 'absolute',
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(0,229,204,0.15)',
    borderWidth: 1,
    borderColor: 'rgba(0,229,204,0.3)',
  },
  userDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#050D1A',
    ...shadows.teal,
  },

  // Top overlay
  topOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingTop: 50,
    paddingHorizontal: Spacing.xl,
    paddingBottom: 60,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  backBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(14,21,32,0.9)',
    borderWidth: 1,
    borderColor: colors.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  searchPill: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: Spacing.base,
    paddingVertical: 12,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    overflow: 'hidden',
  },
  searchPillText: { fontSize: 14, color: colors.textPlaceholder },
  filterBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: 'rgba(14,21,32,0.9)',
    borderWidth: 1,
    borderColor: colors.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterChips: { flexDirection: 'row', gap: 8 },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    backgroundColor: 'rgba(14,21,32,0.85)',
    overflow: 'hidden',
  },
  filterChipActive: { borderColor: 'transparent' },
  filterChipText: { fontSize: 13, color: colors.textSecondary, fontWeight: '600' },
  filterChipTextActive: { color: '#040810', fontWeight: '700' },

  // Legend
  legend: {
    position: 'absolute',
    bottom: 180,
    left: Spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    overflow: 'hidden',
  },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  legendDot: { width: 8, height: 8, borderRadius: 4 },
  legendText: { fontSize: 11, color: colors.textSecondary, fontWeight: '500' },
  legendDivider: { width: 1, height: 12, backgroundColor: colors.glassBorder },

  // Bottom card
  bottomCard: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    borderTopLeftRadius: BorderRadius['2xl'],
    borderTopRightRadius: BorderRadius['2xl'],
    borderTopWidth: 1,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: colors.glassBorder,
    overflow: 'hidden',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.base,
    paddingBottom: 36,
  },
  bottomCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  bottomCardEmoji: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  bottomCardTitle: { fontSize: 15, fontWeight: '700', color: colors.textPrimary, marginBottom: 3 },
  bottomCardLocation: { fontSize: 12, color: colors.textMuted, marginBottom: 2 },
  bottomCardTime: { fontSize: 11, color: colors.teal, fontWeight: '500' },
  bottomCardScore: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
    overflow: 'hidden',
    marginRight: 4,
  },
  bottomCardScoreText: { fontSize: 11, fontWeight: '900', color: '#040810' },

  // FAB group
  fabGroup: {
    position: 'absolute',
    right: 20,
    bottom: 140,
    gap: 10,
  },
  fabSmall: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.glassBorder,
    overflow: 'hidden',
    ...shadows.card,
  },
});
