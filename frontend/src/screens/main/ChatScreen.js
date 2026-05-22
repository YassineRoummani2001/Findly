import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../theme';
import { useTheme } from '../../theme/ThemeContext';
import { makeShadows } from '../../theme/colors';
import { CHAT_MESSAGES } from '../../data/mockData';

const { width } = Dimensions.get('window');

export default function ChatScreen({ navigation, route }) {
  const { colors, isDark } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);
  const conversation = route?.params?.conversation;
  const user = conversation?.user || { name: 'Youssef K.', initials: 'YK' };
  const item = conversation?.item;

  const [messages, setMessages] = useState(CHAT_MESSAGES);
  const [input, setInput] = useState('');
  const listRef = useRef(null);

  const sendMessage = () => {
    if (!input.trim()) return;
    const newMsg = {
      id: String(messages.length + 1),
      from: 'me',
      text: input.trim(),
      time: 'Just now',
    };
    setMessages([...messages, newMsg]);
    setInput('');
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={colors.gradientBackground} style={StyleSheet.absoluteFill} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={20} color={colors.textPrimary} />
        </TouchableOpacity>

        <View style={styles.headerUser}>
          <View style={styles.headerAvatar}>
            <LinearGradient colors={colors.gradientPrimary} style={StyleSheet.absoluteFill} />
            <Text style={styles.headerAvatarText}>{user.initials}</Text>
            <View style={styles.onlineDot} />
          </View>
          <View>
            <Text style={styles.headerName}>{user.name}</Text>
            <Text style={styles.headerStatus}>Online • Secure Chat</Text>
          </View>
        </View>

        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerAction}>
            <Ionicons name="call-outline" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerAction}>
            <Ionicons name="ellipsis-horizontal" size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Item reference banner */}
      {item && (
        <TouchableOpacity
          style={styles.itemBanner}
          onPress={() => navigation.navigate('ItemDetails', { item })}
        >
          <LinearGradient
            colors={['rgba(0,229,204,0.08)', 'rgba(0,229,204,0.04)']}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.itemBannerEmoji}>
            <Text style={{ fontSize: 18 }}>
              {item.category === 'Phone' ? '📱' : item.category === 'Wallet' ? '👛' : '📦'}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.itemBannerTitle}>About: {item.title}</Text>
            <Text style={styles.itemBannerSub}>{item.location}</Text>
          </View>
          <Ionicons name="chevron-forward" size={16} color={colors.teal} />
        </TouchableOpacity>
      )}

      {/* Messages */}
      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(msg) => msg.id}
        contentContainerStyle={styles.messagesList}
        showsVerticalScrollIndicator={false}
        renderItem={({ item: msg }) => {
          const isMe = msg.from === 'me';
          return (
            <View style={[styles.messageRow, isMe && styles.messageRowMe]}>
              {!isMe && (
                <View style={styles.msgAvatar}>
                  <LinearGradient colors={colors.gradientPrimary} style={StyleSheet.absoluteFill} />
                  <Text style={styles.msgAvatarText}>{user.initials[0]}</Text>
                </View>
              )}
              <View style={[styles.bubble, isMe ? styles.bubbleMe : styles.bubbleThem]}>
                {isMe ? (
                  <LinearGradient
                    colors={colors.gradientPrimary}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={StyleSheet.absoluteFill}
                  />
                ) : (
                  <LinearGradient
                    colors={['rgba(14,21,32,0.9)', 'rgba(20,28,46,0.9)']}
                    style={StyleSheet.absoluteFill}
                  />
                )}
                <Text style={[styles.bubbleText, isMe && styles.bubbleTextMe]}>
                  {msg.text}
                </Text>
                <Text style={[styles.bubbleTime, isMe && styles.bubbleTimeMe]}>
                  {msg.time}
                  {isMe && <Ionicons name="checkmark-done" size={12} color="rgba(4,8,16,0.6)" />}
                </Text>
              </View>
            </View>
          );
        }}
      />

      {/* Secure badge */}
      <View style={styles.securedBadge}>
        <Ionicons name="lock-closed" size={11} color={colors.success} />
        <Text style={styles.securedText}>End-to-end encrypted</Text>
      </View>

      {/* Input bar */}
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.inputBar}>
          <LinearGradient
            colors={['rgba(8,12,20,0.95)', 'rgba(8,12,20,0.98)']}
            style={StyleSheet.absoluteFill}
          />
          <TouchableOpacity style={styles.attachBtn}>
            <Ionicons name="attach" size={22} color={colors.textMuted} />
          </TouchableOpacity>
          <View style={styles.inputWrap}>
            <TextInput
              style={styles.input}
              placeholder="Type a message..."
              placeholderTextColor={colors.textPlaceholder}
              value={input}
              onChangeText={setInput}
              multiline
            />
          </View>
          {input.length > 0 ? (
            <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
              <LinearGradient colors={colors.gradientPrimary} style={StyleSheet.absoluteFill} />
              <Ionicons name="send" size={18} color="#040810" />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.emojiBtn}>
              <Ionicons name="happy-outline" size={22} color={colors.textMuted} />
            </TouchableOpacity>
          )}
        </View>
      </KeyboardAvoidingView>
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
    borderBottomWidth: 1,
    borderBottomColor: colors.glassBorder,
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
  headerUser: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 10 },
  headerAvatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    ...shadows.teal,
  },
  headerAvatarText: { fontSize: 18, fontWeight: '700', color: '#040810' },
  onlineDot: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.success,
    borderWidth: 2,
    borderColor: colors.background,
  },
  headerName: { fontSize: 16, fontWeight: '700', color: colors.textPrimary },
  headerStatus: { fontSize: 12, color: colors.success },
  headerActions: { flexDirection: 'row', gap: 8 },
  headerAction: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Item banner
  itemBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: Spacing.xl,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.glassBorder,
    overflow: 'hidden',
  },
  itemBannerEmoji: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  itemBannerTitle: { fontSize: 13, fontWeight: '700', color: colors.textPrimary, marginBottom: 1 },
  itemBannerSub: { fontSize: 11, color: colors.textMuted },

  messagesList: { paddingHorizontal: Spacing.xl, paddingTop: 12, paddingBottom: 8 },

  messageRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, marginBottom: 12 },
  messageRowMe: { justifyContent: 'flex-end' },

  msgAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  msgAvatarText: { fontSize: 14, fontWeight: '700', color: '#040810' },

  bubble: {
    maxWidth: width * 0.65,
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    paddingBottom: Spacing.sm,
    overflow: 'hidden',
  },
  bubbleMe: {
    borderBottomRightRadius: 4,
    ...shadows.teal,
  },
  bubbleThem: {
    borderBottomLeftRadius: 4,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    ...shadows.soft,
  },
  bubbleText: {
    fontSize: 15,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  bubbleTextMe: { color: '#040810', fontWeight: '500' },
  bubbleTime: {
    fontSize: 10,
    color: colors.textMuted,
    marginTop: 4,
    textAlign: 'right',
  },
  bubbleTimeMe: { color: 'rgba(4,8,16,0.6)' },

  // Secured
  securedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    paddingVertical: 6,
  },
  securedText: { fontSize: 11, color: colors.success, fontWeight: '500' },

  // Input
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
    paddingHorizontal: Spacing.base,
    paddingVertical: 10,
    paddingBottom: Platform.OS === 'ios' ? 28 : 12,
    borderTopWidth: 1,
    borderTopColor: colors.glassBorder,
    overflow: 'hidden',
  },
  attachBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputWrap: {
    flex: 1,
    backgroundColor: colors.surfaceElevated,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    paddingHorizontal: Spacing.md,
    paddingVertical: 8,
    maxHeight: 120,
  },
  input: { fontSize: 15, color: colors.textPrimary },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.teal,
  },
  emojiBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
