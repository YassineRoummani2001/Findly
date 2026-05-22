import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../theme';
import { GradientButton } from '../../components/GradientButton';
import { GlassInput } from '../../components/GlassInput';

const { width, height } = Dimensions.get('window');

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.replace('MainTabs');
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={Colors.gradientBackground} style={StyleSheet.absoluteFill} />

      {/* Top glow */}
      <View style={styles.topGlow} />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Back */}
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <View style={styles.backBtnInner}>
              <Ionicons name="arrow-back" size={20} color={Colors.textSecondary} />
            </View>
          </TouchableOpacity>

          {/* Header */}
          <View style={styles.header}>
            {/* Logo icon */}
            <View style={styles.logoIcon}>
              <LinearGradient colors={Colors.gradientPrimary} style={StyleSheet.absoluteFill} />
              <Ionicons name="location" size={28} color="#040810" />
            </View>
            <Text style={styles.heading}>Welcome back!</Text>
            <Text style={styles.subheading}>Sign in to continue</Text>
          </View>

          {/* Card */}
          <View style={styles.card}>
            <LinearGradient
              colors={['rgba(14,21,32,0.9)', 'rgba(10,16,26,0.95)']}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.cardInner}>
              {/* Email */}
              <GlassInput
                label="Email"
                placeholder="Enter your email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                icon={<Ionicons name="mail-outline" size={18} color={Colors.textMuted} />}
              />

              {/* Password */}
              <GlassInput
                label="Password"
                placeholder="Enter your password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                icon={<Ionicons name="lock-closed-outline" size={18} color={Colors.textMuted} />}
                rightIcon={
                  <Ionicons
                    name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                    size={18}
                    color={Colors.textMuted}
                  />
                }
                onRightIconPress={() => setShowPassword(!showPassword)}
              />

              {/* Forgot password */}
              <TouchableOpacity
                style={styles.forgotBtn}
                onPress={() => navigation.navigate('ForgotPassword')}
              >
                <Text style={styles.forgotText}>Forgot password?</Text>
              </TouchableOpacity>

              {/* Login button */}
              <GradientButton
                title="Sign In"
                onPress={handleLogin}
                loading={loading}
                size="lg"
                style={{ marginTop: Spacing.md }}
              />

              {/* Divider */}
              <View style={styles.divider}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>or continue with</Text>
                <View style={styles.dividerLine} />
              </View>

              {/* Social buttons */}
              <View style={styles.socialRow}>
                <SocialButton icon="logo-google" label="Google" />
                <SocialButton icon="logo-apple" label="Apple" />
              </View>
            </View>
          </View>

          {/* Register link */}
          <View style={styles.registerRow}>
            <Text style={styles.registerPrompt}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={styles.registerLink}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

function SocialButton({ icon, label }) {
  return (
    <TouchableOpacity style={styles.socialBtn} activeOpacity={0.8}>
      <LinearGradient
        colors={['rgba(255,255,255,0.05)', 'rgba(255,255,255,0.02)']}
        style={StyleSheet.absoluteFill}
      />
      <Ionicons name={icon} size={22} color={Colors.textPrimary} />
      <Text style={styles.socialBtnText}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  topGlow: {
    position: 'absolute',
    top: -100,
    right: -80,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: 'rgba(0,229,204,0.08)',
  },
  keyboardView: { flex: 1 },
  scrollContent: {
    paddingTop: 60,
    paddingHorizontal: Spacing.xl,
    paddingBottom: 40,
  },

  backBtn: { marginBottom: Spacing.xl },
  backBtnInner: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surfaceElevated,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },

  header: {
    alignItems: 'center',
    marginBottom: Spacing['2xl'],
  },
  logoIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginBottom: Spacing.base,
    ...Shadows.teal,
  },
  heading: {
    fontSize: 32,
    fontWeight: Typography.fontWeight.bold,
    color: Colors.textPrimary,
    letterSpacing: -0.5,
    marginBottom: 6,
  },
  subheading: {
    fontSize: 15,
    color: Colors.textSecondary,
  },

  card: {
    borderRadius: BorderRadius['2xl'],
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    overflow: 'hidden',
    ...Shadows.card,
    marginBottom: Spacing.xl,
  },
  cardInner: {
    padding: Spacing.xl,
  },

  forgotBtn: {
    alignSelf: 'flex-end',
    marginTop: -4,
    marginBottom: Spacing.sm,
  },
  forgotText: {
    fontSize: Typography.fontSize.sm,
    color: Colors.teal,
    fontWeight: Typography.fontWeight.medium,
  },

  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    marginVertical: Spacing.lg,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.glassBorder,
  },
  dividerText: {
    fontSize: 12,
    color: Colors.textMuted,
    fontWeight: '500',
  },

  socialRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  socialBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: 13,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    overflow: 'hidden',
  },
  socialBtnText: {
    fontSize: 14,
    color: Colors.textPrimary,
    fontWeight: '500',
  },

  registerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  registerPrompt: { color: Colors.textMuted, fontSize: 14 },
  registerLink: { color: Colors.teal, fontSize: 14, fontWeight: '600' },
});
