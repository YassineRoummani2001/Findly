import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Animated,
  Dimensions,
  FlatList,
  RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../theme';
import { ItemCard } from '../../components/ItemCard';
import { CategoryChip, SectionHeader, AIBadge } from '../../components/SharedComponents';
import { MOCK_ITEMS, CATEGORIES } from '../../data/mockData';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('all');
  const [refreshing, setRefreshing] = useState(false);
  const scrollY = useRef(new Animated.Value(0)).current;

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 80],
    outputRange: [1, 0.96],
    extrapolate: 'clamp',
  });

  const filteredItems = MOCK_ITEMS.filter((item) => {
    if (activeTab === 'lost') return item.type === 'lost';
    if (activeTab === 'found') return item.type === 'found';
    return true;
  });

  const lostItems = MOCK_ITEMS.filter((i) => i.type === 'lost');
  const foundItems = MOCK_ITEMS.filter((i) => i.type === 'found');

  return (
    <View style={styles.container}>
      <LinearGradient colors={Colors.gradientBackground} style={StyleSheet.absoluteFill} />

      {/* Fixed header */}
      <Animated.View style={[styles.header, { opacity: headerOpacity }]}>
        <LinearGradient
          colors={['rgba(8,12,20,0.98)', 'rgba(8,12,20,0)']}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.headerContent}>
          <View style={styles.locationRow}>
            <Ionicons name="location" size={16} color={Colors.teal} />
            <Text style={styles.locationText}>New York City</Text>
            <Ionicons name="chevron-down" size={14} color={Colors.textMuted} />
          </View>
          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.notifBtn}
              onPress={() => navigation.navigate('Notifications')}
            >
              <Ionicons name="notifications-outline" size={22} color={Colors.textPrimary} />
              <View style={styles.notifBadge}>
                <Text style={styles.notifCount}>3</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
              <View style={styles.avatar}>
                <LinearGradient colors={Colors.gradientPrimary} style={StyleSheet.absoluteFill} />
                <Text style={styles.avatarText}>O</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={Colors.teal}
            colors={[Colors.teal]}
          />
        }
      >
        {/* Top padding for header */}
        <View style={{ height: 90 }} />

        {/* Greeting */}
        <View style={styles.greeting}>
          <Text style={styles.greetingText}>Hello, Omar 👋</Text>
          <Text style={styles.greetingSubtext}>Let's find what's missing.</Text>
        </View>

        {/* AI Banner */}
        <TouchableOpacity
          style={styles.aiBanner}
          onPress={() => navigation.navigate('AIMatch')}
          activeOpacity={0.85}
        >
          <LinearGradient
            colors={['rgba(0,229,204,0.12)', 'rgba(59,130,246,0.08)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.aiBannerContent}>
            <View style={styles.aiPulse}>
              <LinearGradient colors={Colors.gradientPrimary} style={StyleSheet.absoluteFill} />
              <Ionicons name="sparkles" size={20} color="#040810" />
            </View>
            <View style={styles.aiBannerText}>
              <Text style={styles.aiBannerTitle}>AI found 3 matches for you</Text>
              <Text style={styles.aiBannerSubtitle}>Tap to see potential matches →</Text>
            </View>
          </View>
          <View style={styles.aiBannerScore}>
            <Text style={styles.aiBannerScoreText}>94%</Text>
            <Text style={styles.aiBannerScoreLabel}>match</Text>
          </View>
        </TouchableOpacity>

        {/* Search bar */}
        <TouchableOpacity
          style={styles.searchBar}
          onPress={() => navigation.navigate('Search')}
          activeOpacity={0.85}
        >
          <LinearGradient
            colors={['rgba(14,21,32,0.9)', 'rgba(10,16,26,0.8)']}
            style={StyleSheet.absoluteFill}
          />
          <Ionicons name="search" size={18} color={Colors.textMuted} />
          <Text style={styles.searchPlaceholder}>Search lost or found items...</Text>
          <View style={styles.searchFilter}>
            <Ionicons name="options-outline" size={16} color={Colors.teal} />
          </View>
        </TouchableOpacity>

        {/* Category chips */}
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={CATEGORIES}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.categoriesRow}
          renderItem={({ item }) => (
            <CategoryChip
              icon={item.icon}
              label={item.label}
              active={activeCategory === item.id}
              onPress={() => setActiveCategory(item.id)}
            />
          )}
        />

        {/* Tab filter */}
        <View style={styles.tabRow}>
          {['all', 'lost', 'found'].map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.tab, activeTab === tab && styles.tabActive]}
              onPress={() => setActiveTab(tab)}
            >
              {activeTab === tab ? (
                <LinearGradient
                  colors={Colors.gradientPrimary}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={StyleSheet.absoluteFill}
                />
              ) : null}
              <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                {tab === 'all' ? '✨ All' : tab === 'lost' ? '❌ Lost' : '✅ Found'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Near you section */}
        <View style={styles.section}>
          <SectionHeader
            title="Near You"
            subtitle={`${filteredItems.length} items found`}
            action="See all"
            onAction={() => navigation.navigate('Search')}
          />
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={filteredItems}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <ItemCard
                item={item}
                onPress={() => navigation.navigate('ItemDetails', { item })}
              />
            )}
            contentContainerStyle={{ paddingRight: Spacing.xl }}
          />
        </View>

        {/* Recent posts */}
        <View style={styles.section}>
          <SectionHeader
            title="Recent Posts"
            subtitle="Latest reports"
            action="View map"
            onAction={() => navigation.navigate('MapView')}
          />
          {filteredItems.slice(0, 4).map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              compact
              onPress={() => navigation.navigate('ItemDetails', { item })}
            />
          ))}
        </View>

        <View style={{ height: 100 }} />
      </Animated.ScrollView>

      {/* FAB */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('CreatePost')}
        activeOpacity={0.85}
      >
        <LinearGradient colors={Colors.gradientPrimary} style={styles.fabGradient}>
          <Ionicons name="add" size={28} color="#040810" />
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  scrollContent: { paddingHorizontal: Spacing.xl },

  // Header
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    paddingTop: 50,
    paddingBottom: 16,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  locationText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  headerActions: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  notifBtn: { position: 'relative' },
  notifBadge: {
    position: 'absolute',
    top: -4,
    right: -4,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: Colors.danger,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notifCount: { fontSize: 9, fontWeight: '800', color: '#fff' },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.teal,
  },
  avatarText: { fontSize: 16, fontWeight: '700', color: '#040810' },

  // Content
  greeting: { marginBottom: Spacing.lg },
  greetingText: {
    fontSize: 26,
    fontWeight: '800',
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  greetingSubtext: {
    fontSize: 15,
    color: Colors.textSecondary,
    marginTop: 3,
  },

  // AI Banner
  aiBanner: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    overflow: 'hidden',
    padding: Spacing.base,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.base,
    ...Shadows.card,
  },
  aiBannerContent: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 12 },
  aiPulse: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    ...Shadows.teal,
  },
  aiBannerText: { flex: 1 },
  aiBannerTitle: { fontSize: 14, fontWeight: '700', color: Colors.textPrimary, marginBottom: 2 },
  aiBannerSubtitle: { fontSize: 12, color: Colors.teal },
  aiBannerScore: { alignItems: 'center' },
  aiBannerScoreText: { fontSize: 22, fontWeight: '900', color: Colors.teal },
  aiBannerScoreLabel: { fontSize: 10, color: Colors.textMuted },

  // Search
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingHorizontal: Spacing.base,
    paddingVertical: 14,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    overflow: 'hidden',
    marginBottom: Spacing.base,
    ...Shadows.soft,
  },
  searchPlaceholder: { flex: 1, fontSize: 14, color: Colors.textPlaceholder },
  searchFilter: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: Colors.tealSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Categories
  categoriesRow: {
    paddingRight: Spacing.xl,
    marginBottom: Spacing.base,
  },

  // Tabs
  tabRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surfaceElevated,
    overflow: 'hidden',
  },
  tabActive: { overflow: 'hidden' },
  tabText: { fontSize: 13, color: Colors.textMuted, fontWeight: '600' },
  tabTextActive: { color: '#040810', fontWeight: '700' },

  // Sections
  section: { marginBottom: Spacing.xl },

  // FAB
  fab: {
    position: 'absolute',
    bottom: 90,
    right: 24,
    borderRadius: 30,
    overflow: 'hidden',
    ...Shadows.teal,
  },
  fabGradient: {
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
