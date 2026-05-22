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
import { GradientButton } from '../../components/GradientButton';
import { GlassInput } from '../../components/GlassInput';

export default function RegisterScreen({ navigation }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleRegister = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigation.replace('MainTabs');
    }, 1500);
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={Colors.gradientBackground} style={StyleSheet.absoluteFill} />
      <View style={styles.topGlow} />

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <View style={styles.backBtnInner}>
              <Ionicons name="arrow-back" size={20} color={Colors.textSecondary} />
            </View>
          </TouchableOpacity>

          <View style={styles.header}>
            <View style={styles.logoIcon}>
              <LinearGradient colors={Colors.gradientPrimary} style={StyleSheet.absoluteFill} />
              <Ionicons name="person-add" size={26} color="#040810" />
            </View>
            <Text style={styles.heading}>Create account</Text>
            <Text style={styles.subheading}>Let's get you started</Text>
          </View>

          <View style={styles.card}>
            <LinearGradient
              colors={['rgba(14,21,32,0.9)', 'rgba(10,16,26,0.95)']}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.cardInner}>
              <GlassInput
                label="Full Name"
                placeholder="Enter your name"
                value={form.name}
                onChangeText={(v) => setForm({ ...form, name: v })}
                autoCapitalize="words"
                icon={<Ionicons name="person-outline" size={18} color={Colors.textMuted} />}
              />
              <GlassInput
                label="Email"
                placeholder="Enter your email"
                value={form.email}
                onChangeText={(v) => setForm({ ...form, email: v })}
                keyboardType="email-address"
                icon={<Ionicons name="mail-outline" size={18} color={Colors.textMuted} />}
              />
              <GlassInput
                label="Password"
                placeholder="Create a password"
                value={form.password}
                onChangeText={(v) => setForm({ ...form, password: v })}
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

              {/* Password strength indicator */}
              <View style={styles.strengthBar}>
                {[1, 2, 3, 4].map((i) => (
                  <View
                    key={i}
                    style={[
                      styles.strengthSegment,
                      form.password.length >= i * 3 && styles.strengthActive,
                      form.password.length >= 12 && styles.strengthStrong,
                    ]}
                  />
                ))}
              </View>
              <Text style={styles.strengthLabel}>
                {form.password.length === 0
                  ? 'Enter a strong password'
                  : form.password.length < 6
                  ? 'Weak'
                  : form.password.length < 10
                  ? 'Good'
                  : 'Strong ✓'}
              </Text>

              <GradientButton
                title="Create Account"
                onPress={handleRegister}
                loading={loading}
                size="lg"
                style={{ marginTop: Spacing.lg }}
              />

              <View style={styles.divider}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>or continue with</Text>
                <View style={styles.dividerLine} />
              </View>

              <View style={styles.socialRow}>
                <TouchableOpacity style={styles.socialBtn}>
                  <LinearGradient
                    colors={['rgba(255,255,255,0.05)', 'rgba(255,255,255,0.02)']}
                    style={StyleSheet.absoluteFill}
                  />
                  <Ionicons name="logo-google" size={22} color={Colors.textPrimary} />
                  <Text style={styles.socialBtnText}>Google</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialBtn}>
                  <LinearGradient
                    colors={['rgba(255,255,255,0.05)', 'rgba(255,255,255,0.02)']}
                    style={StyleSheet.absoluteFill}
                  />
                  <Ionicons name="logo-apple" size={22} color={Colors.textPrimary} />
                  <Text style={styles.socialBtnText}>Apple</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View style={styles.loginRow}>
            <Text style={styles.loginPrompt}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.loginLink}>Sign In</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  topGlow: {
    position: 'absolute',
    top: -80,
    left: -60,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: 'rgba(59,130,246,0.08)',
  },
  content: { paddingTop: 60, paddingHorizontal: Spacing.xl, paddingBottom: 40 },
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
  header: { alignItems: 'center', marginBottom: Spacing['2xl'] },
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
  heading: { fontSize: 32, fontWeight: '800', color: Colors.textPrimary, letterSpacing: -0.5, marginBottom: 6 },
  subheading: { fontSize: 15, color: Colors.textSecondary },
  card: {
    borderRadius: BorderRadius['2xl'],
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    overflow: 'hidden',
    ...Shadows.card,
    marginBottom: Spacing.xl,
  },
  cardInner: { padding: Spacing.xl },
  strengthBar: { flexDirection: 'row', gap: 4, marginTop: -4, marginBottom: 4 },
  strengthSegment: {
    flex: 1,
    height: 3,
    borderRadius: 2,
    backgroundColor: Colors.surfaceElevated,
  },
  strengthActive: { backgroundColor: Colors.warning },
  strengthStrong: { backgroundColor: Colors.success },
  strengthLabel: { fontSize: 11, color: Colors.textMuted, marginBottom: Spacing.sm },
  divider: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, marginVertical: Spacing.lg },
  dividerLine: { flex: 1, height: 1, backgroundColor: Colors.glassBorder },
  dividerText: { fontSize: 12, color: Colors.textMuted, fontWeight: '500' },
  socialRow: { flexDirection: 'row', gap: Spacing.md },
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
  socialBtnText: { fontSize: 14, color: Colors.textPrimary, fontWeight: '500' },
  loginRow: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center' },
  loginPrompt: { color: Colors.textMuted, fontSize: 14 },
  loginLink: { color: Colors.teal, fontSize: 14, fontWeight: '600' },
});
