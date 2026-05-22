import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius } from '../../theme';
import { useTheme } from '../../theme/ThemeContext';
import { makeShadows } from '../../theme/colors';
import { ItemCard } from '../../components/ItemCard';
import { MOCK_ITEMS, CATEGORIES } from '../../data/mockData';

const { width } = Dimensions.get('window');

const DATE_FILTERS = ['Today', 'This week', 'This month'];
const TYPE_FILTERS = ['Lost', 'Found'];

export default function SearchScreen({ navigation }) {
  const { colors, isDark } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeDate, setActiveDate] = useState(null);
  const [activeType, setActiveType] = useState(null);
  const [showMap, setShowMap] = useState(false);

  const filtered = MOCK_ITEMS.filter((item) => {
    const matchQuery = !query || item.title.toLowerCase().includes(query.toLowerCase());
    const matchType = !activeType || item.type === activeType.toLowerCase();
    const matchCat =
      !activeCategory ||
      activeCategory === 'all' ||
      item.category.toLowerCase() === activeCategory.toLowerCase();
    return matchQuery && matchType && matchCat;
  });

  return (
    <View style={styles.container}>
      <LinearGradient colors={colors.gradientBackground} style={StyleSheet.absoluteFill} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Search</Text>
        <TouchableOpacity
          style={[styles.mapToggle, showMap && styles.mapToggleActive]}
          onPress={() => setShowMap(!showMap)}
        >
          <Ionicons
            name={showMap ? 'list' : 'map-outline'}
            size={18}
            color={showMap ? '#040810' : colors.teal}
          />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.content}>
        {/* Search bar */}
        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color={colors.textMuted} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search items..."
            placeholderTextColor={colors.textPlaceholder}
            value={query}
            onChangeText={setQuery}
            autoFocus
          />
          {query.length > 0 && (
            <TouchableOpacity onPress={() => setQuery('')}>
              <Ionicons name="close-circle" size={18} color={colors.textMuted} />
            </TouchableOpacity>
          )}
        </View>

        {/* Map preview */}
        {showMap && (
          <TouchableOpacity
            style={styles.mapPreview}
            onPress={() => navigation.navigate('MapView')}
          >
            <LinearGradient
              colors={['#0A1A2E', '#051228']}
              style={StyleSheet.absoluteFill}
            />
            {/* Simulated dark map */}
            <View style={styles.mapGrid}>
              {[...Array(6)].map((_, i) => (
                <View key={i} style={styles.mapGridLine} />
              ))}
            </View>
            {/* Pins */}
            {[
              { top: '30%', left: '20%', type: 'lost' },
              { top: '55%', left: '60%', type: 'found' },
              { top: '25%', left: '70%', type: 'lost' },
              { top: '70%', left: '35%', type: 'found' },
            ].map((pin, i) => (
              <View
                key={i}
                style={[
                  styles.mapPin,
                  { top: pin.top, left: pin.left },
                  pin.type === 'lost' ? styles.lostPin : styles.foundPin,
                ]}
              >
                <Ionicons
                  name="location"
                  size={22}
                  color={pin.type === 'lost' ? '#FF6B6B' : colors.teal}
                />
              </View>
            ))}
            <View style={styles.mapOverlay}>
              <Text style={styles.mapOverlayText}>Tap to open full map →</Text>
            </View>
          </TouchableOpacity>
        )}

        {/* Categories */}
        <View style={styles.filterSection}>
          <Text style={styles.filterLabel}>Categories</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
            {CATEGORIES.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={[styles.filterChip, activeCategory === cat.id && styles.filterChipActive]}
                onPress={() => setActiveCategory(activeCategory === cat.id ? null : cat.id)}
              >
                {activeCategory === cat.id && (
                  <LinearGradient
                    colors={colors.gradientPrimary}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={StyleSheet.absoluteFill}
                  />
                )}
                <Text style={styles.filterChipIcon}>{cat.icon}</Text>
                <Text style={[styles.filterChipText, activeCategory === cat.id && styles.filterChipTextActive]}>
                  {cat.label}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Type filter */}
        <View style={styles.filterSection}>
          <Text style={styles.filterLabel}>Type</Text>
          <View style={styles.typeRow}>
            {TYPE_FILTERS.map((type) => (
              <TouchableOpacity
                key={type}
                style={[styles.typeChip, activeType === type && styles.typeChipActive]}
                onPress={() => setActiveType(activeType === type ? null : type)}
              >
                {activeType === type && (
                  <LinearGradient
                    colors={
                      type === 'Lost'
                        ? ['rgba(239,68,68,0.3)', 'rgba(239,68,68,0.1)']
                        : ['rgba(16,185,129,0.3)', 'rgba(16,185,129,0.1)']
                    }
                    style={StyleSheet.absoluteFill}
                  />
                )}
                <Ionicons
                  name={type === 'Lost' ? 'alert-circle-outline' : 'checkmark-circle-outline'}
                  size={16}
                  color={
                    activeType === type
                      ? type === 'Lost'
                        ? '#FF6B6B'
                        : colors.success
                      : colors.textMuted
                  }
                />
                <Text
                  style={[
                    styles.typeChipText,
                    activeType === type && {
                      color: type === 'Lost' ? '#FF6B6B' : colors.success,
                      fontWeight: '700',
                    },
                  ]}
                >
                  {type}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Date filter */}
        <View style={styles.filterSection}>
          <Text style={styles.filterLabel}>Date</Text>
          <View style={styles.dateRow}>
            {DATE_FILTERS.map((d) => (
              <TouchableOpacity
                key={d}
                style={[styles.dateChip, activeDate === d && styles.dateChipActive]}
                onPress={() => setActiveDate(activeDate === d ? null : d)}
              >
                {activeDate === d && (
                  <LinearGradient
                    colors={colors.gradientPrimary}
                    style={StyleSheet.absoluteFill}
                  />
                )}
                <Text style={[styles.dateChipText, activeDate === d && styles.dateChipTextActive]}>
                  {d}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Location filter */}
        <View style={styles.filterSection}>
          <Text style={styles.filterLabel}>Location</Text>
          <View style={styles.locationRow}>
            <TouchableOpacity style={[styles.locationChip, styles.locationChipActive]}>
              <LinearGradient colors={colors.gradientPrimary} style={StyleSheet.absoluteFill} />
              <Ionicons name="navigate" size={14} color="#040810" />
              <Text style={styles.locationChipTextActive}>Current location</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.locationChip}>
              <Ionicons name="map-outline" size={14} color={colors.textMuted} />
              <Text style={styles.locationChipText}>Choose on map</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Apply button */}
        <TouchableOpacity style={styles.applyBtn} activeOpacity={0.85}>
          <LinearGradient colors={colors.gradientPrimary} style={StyleSheet.absoluteFill} />
          <Ionicons name="checkmark-circle" size={18} color="#040810" />
          <Text style={styles.applyBtnText}>Apply Filters</Text>
        </TouchableOpacity>

        {/* Results */}
        <View style={styles.resultsSection}>
          <Text style={styles.resultsHeader}>
            {filtered.length} result{filtered.length !== 1 ? 's' : ''} found
          </Text>
          {filtered.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              compact
              onPress={() => navigation.navigate('ItemDetails', { item })}
            />
          ))}
        </View>

        <View style={{ height: 100 }} />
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
    gap: Spacing.md,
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
  headerTitle: { flex: 1, fontSize: 20, fontWeight: '800', color: colors.textPrimary },
  mapToggle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.tealSoft,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  mapToggleActive: { overflow: 'hidden' },
  content: { paddingHorizontal: Spacing.xl },

  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingHorizontal: Spacing.base,
    paddingVertical: 13,
    backgroundColor: colors.surfaceElevated,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    marginBottom: Spacing.lg,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: colors.textPrimary,
  },

  // Map preview
  mapPreview: {
    height: 180,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    marginBottom: Spacing.lg,
    borderWidth: 1,
    borderColor: colors.glassBorder,
  },
  mapGrid: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  mapGridLine: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: 'rgba(0,229,204,0.06)',
    left: '20%',
  },
  mapPin: { position: 'absolute' },
  lostPin: {},
  foundPin: {},
  mapOverlay: {
    position: 'absolute',
    bottom: 12,
    right: 12,
    backgroundColor: 'rgba(0,229,204,0.15)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  mapOverlayText: { fontSize: 12, color: colors.teal, fontWeight: '600' },

  // Filters
  filterSection: { marginBottom: Spacing.base },
  filterLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.textSecondary,
    marginBottom: 8,
    letterSpacing: 0.5,
    textTransform: 'uppercase',
  },
  filterRow: { gap: 8, paddingRight: 24 },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    backgroundColor: colors.surfaceElevated,
    overflow: 'hidden',
  },
  filterChipActive: { borderColor: 'transparent' },
  filterChipIcon: { fontSize: 13 },
  filterChipText: { fontSize: 12, color: colors.textSecondary, fontWeight: '500' },
  filterChipTextActive: { color: '#040810', fontWeight: '700' },

  typeRow: { flexDirection: 'row', gap: Spacing.sm },
  typeChip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    backgroundColor: colors.surfaceElevated,
    overflow: 'hidden',
  },
  typeChipActive: { borderColor: colors.glassBorder },
  typeChipText: { fontSize: 14, color: colors.textMuted, fontWeight: '600' },

  dateRow: { flexDirection: 'row', gap: Spacing.sm },
  dateChip: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 9,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    backgroundColor: colors.surfaceElevated,
    overflow: 'hidden',
  },
  dateChipActive: { borderColor: 'transparent' },
  dateChipText: { fontSize: 12, color: colors.textMuted, fontWeight: '600' },
  dateChipTextActive: { color: '#040810', fontWeight: '700' },

  locationRow: { flexDirection: 'row', gap: Spacing.sm },
  locationChip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    backgroundColor: colors.surfaceElevated,
    overflow: 'hidden',
  },
  locationChipActive: { borderColor: 'transparent' },
  locationChipText: { fontSize: 12, color: colors.textMuted, fontWeight: '600' },
  locationChipTextActive: { fontSize: 12, color: '#040810', fontWeight: '700' },

  applyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    marginBottom: Spacing.xl,
    marginTop: Spacing.sm,
  },
  applyBtnText: { fontSize: 15, fontWeight: '700', color: '#040810' },

  resultsSection: {},
  resultsHeader: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textMuted,
    marginBottom: Spacing.md,
  },
});
