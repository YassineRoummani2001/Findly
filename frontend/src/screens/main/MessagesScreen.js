import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../theme';
import { MOCK_MESSAGES } from '../../data/mockData';

export default function MessagesScreen({ navigation }) {
  const [search, setSearch] = useState('');

  const filtered = MOCK_MESSAGES.filter(
    (m) =>
      !search ||
      m.user.name.toLowerCase().includes(search.toLowerCase()) ||
      m.lastMessage.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <LinearGradient colors={Colors.gradientBackground} style={StyleSheet.absoluteFill} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Messages</Text>
        <View style={styles.headerBadge}>
          <LinearGradient colors={Colors.gradientPrimary} style={StyleSheet.absoluteFill} />
          <Text style={styles.headerBadgeText}>
            {MOCK_MESSAGES.filter((m) => m.unread > 0).length}
          </Text>
        </View>
        <TouchableOpacity style={styles.composeBtn}>
          <Ionicons name="create-outline" size={22} color={Colors.teal} />
        </TouchableOpacity>
      </View>

      {/* Search */}
      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color={Colors.textMuted} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search conversations..."
          placeholderTextColor={Colors.textPlaceholder}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Message list */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingTop: Spacing.sm }}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.messageItem}
            onPress={() => navigation.navigate('Chat', { conversation: item })}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['rgba(14,21,32,0)', 'rgba(14,21,32,0)']}
              style={StyleSheet.absoluteFill}
            />

            {/* Avatar */}
            <View style={styles.avatar}>
              <LinearGradient colors={Colors.gradientPrimary} style={StyleSheet.absoluteFill} />
              <Text style={styles.avatarText}>{item.user.initials}</Text>
              {item.unread > 0 && <View style={styles.onlineDot} />}
            </View>

            {/* Content */}
            <View style={styles.messageContent}>
              <View style={styles.messageTopRow}>
                <Text style={styles.userName}>{item.user.name}</Text>
                <Text style={styles.messageTime}>{item.time}</Text>
              </View>
              <View style={styles.messageBottomRow}>
                <Text
                  style={[styles.messagePreview, item.unread > 0 && styles.messagePreviewUnread]}
                  numberOfLines={1}
                >
                  {item.lastMessage}
                </Text>
                {item.unread > 0 && (
                  <View style={styles.unreadBadge}>
                    <LinearGradient colors={Colors.gradientPrimary} style={StyleSheet.absoluteFill} />
                    <Text style={styles.unreadCount}>{item.unread}</Text>
                  </View>
                )}
              </View>

              {/* Item reference */}
              {item.item && (
                <View style={styles.itemRef}>
                  <Ionicons name="cube-outline" size={11} color={Colors.teal} />
                  <Text style={styles.itemRefText}>{item.item.title}</Text>
                  <View style={[styles.itemRefBadge, item.item.type === 'lost' ? styles.lostBadge : styles.foundBadge]}>
                    <Text style={[styles.itemRefBadgeText, { color: item.item.type === 'lost' ? '#FF6B6B' : Colors.teal }]}>
                      {item.item.type.toUpperCase()}
                    </Text>
                  </View>
                </View>
              )}
            </View>

            <Ionicons name="chevron-forward" size={16} color={Colors.textMuted} style={{ marginLeft: 4 }} />
          </TouchableOpacity>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListEmptyComponent={() => (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>💬</Text>
            <Text style={styles.emptyTitle}>No conversations yet</Text>
            <Text style={styles.emptySubtitle}>Start chatting with item owners</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 55,
    paddingBottom: 12,
    paddingHorizontal: Spacing.xl,
    gap: 8,
  },
  headerTitle: { flex: 1, fontSize: 26, fontWeight: '800', color: Colors.textPrimary, letterSpacing: -0.5 },
  headerBadge: {
    width: 26,
    height: 26,
    borderRadius: 13,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerBadgeText: { fontSize: 12, fontWeight: '800', color: '#040810' },
  composeBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surfaceElevated,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },

  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginHorizontal: Spacing.xl,
    marginBottom: Spacing.md,
    paddingHorizontal: Spacing.base,
    paddingVertical: 12,
    backgroundColor: Colors.surfaceElevated,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  searchInput: { flex: 1, fontSize: 14, color: Colors.textPrimary },

  messageItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    gap: 12,
    overflow: 'hidden',
  },

  avatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    ...Shadows.teal,
    position: 'relative',
  },
  avatarText: { fontSize: 20, fontWeight: '700', color: '#040810' },
  onlineDot: {
    position: 'absolute',
    bottom: 1,
    right: 1,
    width: 13,
    height: 13,
    borderRadius: 6.5,
    backgroundColor: Colors.success,
    borderWidth: 2,
    borderColor: Colors.background,
  },

  messageContent: { flex: 1 },
  messageTopRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  userName: { fontSize: 15, fontWeight: '700', color: Colors.textPrimary },
  messageTime: { fontSize: 12, color: Colors.textMuted },
  messageBottomRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 5 },
  messagePreview: { flex: 1, fontSize: 13, color: Colors.textMuted },
  messagePreviewUnread: { color: Colors.textSecondary, fontWeight: '600' },
  unreadBadge: {
    width: 22,
    height: 22,
    borderRadius: 11,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 6,
  },
  unreadCount: { fontSize: 11, fontWeight: '800', color: '#040810' },

  itemRef: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  itemRefText: { fontSize: 11, color: Colors.teal, flex: 1 },
  itemRefBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
  },
  lostBadge: { backgroundColor: 'rgba(239,68,68,0.1)', borderColor: 'rgba(239,68,68,0.3)' },
  foundBadge: { backgroundColor: Colors.tealSoft, borderColor: Colors.cardBorder },
  itemRefBadgeText: { fontSize: 9, fontWeight: '800', letterSpacing: 0.5 },

  separator: { height: 1, backgroundColor: Colors.glassBorder, marginLeft: Spacing.xl + 52 + 12 },

  empty: { alignItems: 'center', paddingTop: 80 },
  emptyIcon: { fontSize: 48, marginBottom: 16 },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: Colors.textPrimary, marginBottom: 6 },
  emptySubtitle: { fontSize: 14, color: Colors.textMuted },
});
