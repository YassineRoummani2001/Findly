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
import { Colors, Typography, Spacing, BorderRadius } from '../../theme';
import { useTheme } from '../../theme/ThemeContext';
import { makeShadows } from '../../theme/colors';


export default function SettingsScreen({ navigation }) {
  const { colors, isDark } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);

  const SETTINGS_SECTIONS = [
    {
      title: 'Preferences',
      items: [
        { id: 'notifications', icon: 'notifications', label: 'Push Notifications', type: 'toggle', color: colors.teal },
        { id: 'emailAlerts', icon: 'mail', label: 'Email Alerts', type: 'toggle', color: colors.blue },
        { id: 'smsAlerts', icon: 'chatbubble', label: 'SMS Alerts', type: 'toggle', color: colors.indigo },
      ],
    },
    {
      title: 'Privacy & Security',
      items: [
        { id: 'locationSharing', icon: 'location', label: 'Location Sharing', type: 'toggle', color: colors.success },
        { id: 'profileVisible', icon: 'eye', label: 'Profile Visible', type: 'toggle', color: colors.warning },
        { id: 'twoFactor', icon: 'shield-checkmark', label: 'Two-Factor Auth', type: 'toggle', color: colors.danger },
      ],
    },
    {
      title: 'General',
      items: [
        { id: 'language', icon: 'language', label: 'Language', type: 'nav', value: 'English', color: colors.textSecondary },
        { id: 'region', icon: 'globe', label: 'Region', type: 'nav', value: 'United States', color: colors.textSecondary },
        { id: 'deleteAccount', icon: 'trash', label: 'Delete Account', type: 'danger', color: colors.danger },
      ],
    },
  ];

  const [toggles, setToggles] = useState({
    notifications: true,
    emailAlerts: false,
    smsAlerts: true,
    locationSharing: true,
    profileVisible: true,
    twoFactor: false,
  });

  const toggle = (key) => setToggles((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <View style={styles.container}>
      <LinearGradient colors={colors.gradientBackground} style={StyleSheet.absoluteFill} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <View style={styles.backBtnInner}>
            <Ionicons name="arrow-back" size={20} color={colors.textSecondary} />
          </View>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Profile mini */}
        <View style={styles.profileMini}>
          <LinearGradient
            colors={['rgba(0,229,204,0.08)', 'rgba(59,130,246,0.04)']}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.miniAvatar}>
            <LinearGradient colors={colors.gradientPrimary} style={StyleSheet.absoluteFill} />
            <Text style={styles.miniAvatarText}>O</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.miniName}>Omar Benali</Text>
            <Text style={styles.miniEmail}>omar@example.com</Text>
          </View>
          <TouchableOpacity style={styles.editBtn}>
            <Text style={styles.editBtnText}>Edit</Text>
          </TouchableOpacity>
        </View>

        {/* Settings sections */}
        {SETTINGS_SECTIONS.map((section) => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.sectionCard}>
              <LinearGradient
                colors={['rgba(14,21,32,0.85)', 'rgba(10,16,26,0.75)']}
                style={StyleSheet.absoluteFill}
              />
              {section.items.map((item, i) => (
                <React.Fragment key={item.id}>
                  {item.type === 'toggle' ? (
                    <View style={styles.settingItem}>
                      <View style={[styles.iconWrap, { backgroundColor: `${item.color}18`, borderColor: `${item.color}30` }]}>
                        <Ionicons name={item.icon} size={18} color={item.color} />
                      </View>
                      <Text style={styles.settingLabel}>{item.label}</Text>
                      <Switch
                        value={toggles[item.id]}
                        onValueChange={() => toggle(item.id)}
                        trackColor={{ false: colors.surfaceElevated, true: colors.teal }}
                        thumbColor="#fff"
                      />
                    </View>
                  ) : item.type === 'nav' ? (
                    <TouchableOpacity style={styles.settingItem}>
                      <View style={[styles.iconWrap, { backgroundColor: `${item.color}15`, borderColor: colors.glassBorder }]}>
                        <Ionicons name={item.icon} size={18} color={item.color} />
                      </View>
                      <Text style={styles.settingLabel}>{item.label}</Text>
                      <Text style={styles.settingValue}>{item.value}</Text>
                      <Ionicons name="chevron-forward" size={16} color={colors.textMuted} />
                    </TouchableOpacity>
                  ) : (
                    <TouchableOpacity style={styles.settingItem}>
                      <View style={[styles.iconWrap, { backgroundColor: 'rgba(239,68,68,0.1)', borderColor: 'rgba(239,68,68,0.25)' }]}>
                        <Ionicons name={item.icon} size={18} color={colors.danger} />
                      </View>
                      <Text style={[styles.settingLabel, { color: colors.danger }]}>{item.label}</Text>
                      <Ionicons name="chevron-forward" size={16} color={colors.danger} />
                    </TouchableOpacity>
                  )}
                  {i < section.items.length - 1 && (
                    <View style={styles.separator} />
                  )}
                </React.Fragment>
              ))}
            </View>
          </View>
        ))}

        {/* App info */}
        <View style={styles.appInfo}>
          <LinearGradient
            colors={['rgba(14,21,32,0.85)', 'rgba(10,16,26,0.75)']}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.appInfoLogoWrap}>
            <LinearGradient colors={colors.gradientPrimary} style={StyleSheet.absoluteFill} />
            <Ionicons name="location" size={20} color="#040810" />
          </View>
          <View>
            <Text style={styles.appInfoName}>Findly</Text>
            <Text style={styles.appInfoVersion}>Version 1.0.0 (Build 42)</Text>
          </View>
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutBtn} onPress={() => navigation.replace('Login')}>
          <LinearGradient
            colors={['rgba(239,68,68,0.1)', 'rgba(239,68,68,0.04)']}
            style={StyleSheet.absoluteFill}
          />
          <Ionicons name="log-out-outline" size={20} color={colors.danger} />
          <Text style={styles.logoutText}>Log Out</Text>
        </TouchableOpacity>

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
    gap: 12,
  },
  backBtn: {},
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
  headerTitle: { fontSize: 26, fontWeight: '800', color: colors.textPrimary, letterSpacing: -0.5 },

  content: { paddingHorizontal: Spacing.xl },

  profileMini: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: Spacing.base,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    overflow: 'hidden',
    marginBottom: Spacing.lg,
  },
  miniAvatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  miniAvatarText: { fontSize: 20, fontWeight: '700', color: '#040810' },
  miniName: { fontSize: 15, fontWeight: '700', color: colors.textPrimary, marginBottom: 2 },
  miniEmail: { fontSize: 13, color: colors.textMuted },
  editBtn: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    backgroundColor: colors.tealSoft,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  editBtnText: { fontSize: 13, color: colors.teal, fontWeight: '600' },

  section: { marginBottom: Spacing.md },
  sectionTitle: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.textMuted,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 8,
    paddingLeft: 4,
  },
  sectionCard: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    overflow: 'hidden',
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: Spacing.base,
    paddingVertical: Spacing.md,
  },
  iconWrap: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  settingLabel: { flex: 1, fontSize: 15, color: colors.textPrimary, fontWeight: '500' },
  settingValue: { fontSize: 13, color: colors.textMuted, marginRight: 4 },
  separator: { height: 1, backgroundColor: colors.glassBorder, marginLeft: Spacing.base + 38 + 12 },

  appInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: Spacing.base,
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    overflow: 'hidden',
    marginBottom: Spacing.md,
  },
  appInfoLogoWrap: {
    width: 42,
    height: 42,
    borderRadius: 21,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },
  appInfoName: { fontSize: 16, fontWeight: '800', color: colors.textPrimary },
  appInfoVersion: { fontSize: 12, color: colors.textMuted },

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
});
