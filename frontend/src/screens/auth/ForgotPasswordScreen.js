import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../theme';
import { useTheme } from '../../theme/ThemeContext';
import { makeShadows } from '../../theme/colors';
import { GradientButton } from '../../components/GradientButton';
import { GlassInput } from '../../components/GlassInput';

export default function ForgotPasswordScreen({ navigation }) {
  const { colors, isDark } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSend = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={colors.gradientBackground} style={StyleSheet.absoluteFill} />

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <View style={styles.backBtnInner}>
              <Ionicons name="arrow-back" size={20} color={colors.textSecondary} />
            </View>
          </TouchableOpacity>

          {!sent ? (
            <>
              <View style={styles.header}>
                <View style={styles.iconWrap}>
                  <LinearGradient
                    colors={['rgba(245,158,11,0.2)', 'rgba(245,158,11,0.05)']}
                    style={StyleSheet.absoluteFill}
                  />
                  <Text style={styles.headerEmoji}>🔐</Text>
                </View>
                <Text style={styles.heading}>Reset Password</Text>
                <Text style={styles.subheading}>
                  Enter your email and we'll send you a link to reset your password.
                </Text>
              </View>

              <View style={styles.card}>
                <LinearGradient
                  colors={['rgba(14,21,32,0.9)', 'rgba(10,16,26,0.95)']}
                  style={StyleSheet.absoluteFill}
                />
                <View style={styles.cardInner}>
                  <GlassInput
                    label="Email"
                    placeholder="Enter your email"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    icon={<Ionicons name="mail-outline" size={18} color={colors.textMuted} />}
                  />
                  <GradientButton
                    title="Send Reset Link"
                    onPress={handleSend}
                    loading={loading}
                    size="lg"
                    style={{ marginTop: Spacing.md }}
                  />
                </View>
              </View>
            </>
          ) : (
            <View style={styles.successState}>
              <View style={styles.successIcon}>
                <LinearGradient colors={colors.gradientPrimary} style={StyleSheet.absoluteFill} />
                <Text style={{ fontSize: 36 }}>✉️</Text>
              </View>
              <Text style={styles.successTitle}>Check your inbox!</Text>
              <Text style={styles.successDesc}>
                We sent a password reset link to{'\n'}
                <Text style={styles.successEmail}>{email || 'your email'}</Text>
              </Text>
              <GradientButton
                title="Back to Login"
                onPress={() => navigation.navigate('Login')}
                size="lg"
                style={{ marginTop: Spacing['2xl'] }}
              />
            </View>
          )}

          <TouchableOpacity style={styles.backToLogin} onPress={() => navigation.navigate('Login')}>
            <Ionicons name="arrow-back" size={14} color={colors.teal} />
            <Text style={styles.backToLoginText}>Back to Sign In</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const makeStyles = (colors, shadows) => StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { paddingTop: 60, paddingHorizontal: Spacing.xl, paddingBottom: 40 },
  backBtn: { marginBottom: Spacing.xl },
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
  header: { alignItems: 'center', marginBottom: Spacing['2xl'] },
  iconWrap: {
    width: 80,
    height: 80,
    borderRadius: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(245,158,11,0.3)',
    overflow: 'hidden',
    marginBottom: Spacing.base,
  },
  headerEmoji: { fontSize: 36 },
  heading: { fontSize: 30, fontWeight: '800', color: colors.textPrimary, letterSpacing: -0.5, marginBottom: 8, textAlign: 'center' },
  subheading: { fontSize: 15, color: colors.textSecondary, textAlign: 'center', lineHeight: 22 },
  card: {
    borderRadius: BorderRadius['2xl'],
    borderWidth: 1,
    borderColor: colors.glassBorder,
    overflow: 'hidden',
    ...shadows.card,
    marginBottom: Spacing.xl,
  },
  cardInner: { padding: Spacing.xl },
  successState: { alignItems: 'center', paddingTop: 40 },
  successIcon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginBottom: Spacing.xl,
    ...shadows.teal,
  },
  successTitle: { fontSize: 28, fontWeight: '800', color: colors.textPrimary, marginBottom: 12 },
  successDesc: { fontSize: 15, color: colors.textSecondary, textAlign: 'center', lineHeight: 24 },
  successEmail: { color: colors.teal, fontWeight: '600' },
  backToLogin: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: Spacing.base,
  },
  backToLoginText: { color: colors.teal, fontSize: 14, fontWeight: '600' },
});
