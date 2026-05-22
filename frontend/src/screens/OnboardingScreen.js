import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  Animated,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius } from '../theme';
import { useTheme } from '../theme/ThemeContext';
import { makeShadows } from '../theme/colors';
import { GradientButton } from '../components/GradientButton';

const { width, height } = Dimensions.get('window');


export default function OnboardingScreen({ navigation }) {
  const { colors, isDark } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);

  const SLIDES = [
    {
      id: 1,
      emoji: '🔍',
      emojiGradient: ['rgba(0,229,204,0.15)', 'rgba(0,229,204,0.03)'],
      accentColor: colors.teal,
      title: 'Find Lost Items',
      subtitle: 'Quickly',
      description:
        'Report lost items in seconds and let our AI-powered network help you find them nearby. Real-time alerts, zero hassle.',
      highlights: ['Instant reporting', 'Real-time alerts', 'Nearby search'],
      illustration: '🔍',
      bgGlow: 'rgba(0,229,204,0.12)',
    },
    {
      id: 2,
      emoji: '🤖',
      emojiGradient: ['rgba(59,130,246,0.15)', 'rgba(59,130,246,0.03)'],
      accentColor: colors.blue,
      title: 'AI Smart',
      subtitle: 'Matching',
      description:
        'Our advanced AI analyzes images, descriptions, and locations to automatically connect lost items with found reports.',
      highlights: ['Image recognition', 'Smart matching', '95% accuracy'],
      illustration: '🤖',
      bgGlow: 'rgba(59,130,246,0.12)',
    },
    {
      id: 3,
      emoji: '🛡️',
      emojiGradient: ['rgba(99,102,241,0.15)', 'rgba(99,102,241,0.03)'],
      accentColor: colors.indigo,
      title: 'Secure Community',
      subtitle: 'Network',
      description:
        'Chat safely, verify identities, and connect with your trusted local community. Your privacy is always protected.',
      highlights: ['End-to-end encrypted', 'Identity verified', 'Community trusted'],
      illustration: '🛡️',
      bgGlow: 'rgba(99,102,241,0.12)',
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef(null);
  const progressAnims = SLIDES.map(() => useRef(new Animated.Value(0)).current);

  const goToNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      const next = currentIndex + 1;
      scrollRef.current?.scrollTo({ x: next * width, animated: true });
      setCurrentIndex(next);
    } else {
      navigation.replace('Login');
    }
  };

  const handleScroll = (e) => {
    const index = Math.round(e.nativeEvent.contentOffset.x / width);
    setCurrentIndex(index);
  };

  const slide = SLIDES[currentIndex];

  return (
    <View style={styles.container}>
      <LinearGradient colors={colors.gradientBackground} style={StyleSheet.absoluteFill} />

      {/* Background glow */}
      <View style={[styles.bgGlow, { backgroundColor: slide.bgGlow }]} />

      {/* Skip button */}
      <TouchableOpacity
        style={styles.skipBtn}
        onPress={() => navigation.replace('Login')}
      >
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      {/* Scrollable slides */}
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={handleScroll}
        scrollEventThrottle={16}
        style={styles.scrollView}
      >
        {SLIDES.map((s, idx) => (
          <View key={s.id} style={styles.slide}>
            {/* Illustration */}
            <View style={styles.illustrationWrap}>
              <View style={[styles.illustrationBg, { borderColor: `${s.accentColor}25` }]}>
                <LinearGradient
                  colors={s.emojiGradient}
                  style={StyleSheet.absoluteFill}
                />
                {/* Inner ring */}
                <View style={[styles.innerIllustrationRing, { borderColor: `${s.accentColor}20` }]} />
                <Text style={styles.illustrationEmoji}>{s.illustration}</Text>

                {/* Floating orbit items */}
                <View style={[styles.orbitItem, styles.orbitTL, { backgroundColor: `${s.accentColor}18`, borderColor: `${s.accentColor}30` }]}>
                  <Text style={{ fontSize: 14 }}>{idx === 0 ? '📍' : idx === 1 ? '✨' : '🔐'}</Text>
                </View>
                <View style={[styles.orbitItem, styles.orbitBR, { backgroundColor: `${s.accentColor}18`, borderColor: `${s.accentColor}30` }]}>
                  <Text style={{ fontSize: 14 }}>{idx === 0 ? '🔔' : idx === 1 ? '🎯' : '✅'}</Text>
                </View>
                <View style={[styles.orbitItem, styles.orbitTR, { backgroundColor: `${s.accentColor}18`, borderColor: `${s.accentColor}30` }]}>
                  <Text style={{ fontSize: 14 }}>{idx === 0 ? '⚡' : idx === 1 ? '🧠' : '👥'}</Text>
                </View>
              </View>
            </View>

            {/* Text content */}
            <View style={styles.textContent}>
              <Text style={styles.slideTitle}>
                {s.title}{'\n'}
                <Text style={[styles.slideTitleAccent, { color: s.accentColor }]}>{s.subtitle}</Text>
              </Text>
              <Text style={styles.slideDesc}>{s.description}</Text>

              {/* Highlights */}
              <View style={styles.highlights}>
                {s.highlights.map((h) => (
                  <View key={h} style={styles.highlight}>
                    <View style={[styles.highlightDot, { backgroundColor: s.accentColor }]} />
                    <Text style={styles.highlightText}>{h}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Bottom section */}
      <View style={styles.bottomSection}>
        {/* Progress dots */}
        <View style={styles.dotsContainer}>
          {SLIDES.map((_, idx) => (
            <TouchableOpacity
              key={idx}
              onPress={() => {
                scrollRef.current?.scrollTo({ x: idx * width, animated: true });
                setCurrentIndex(idx);
              }}
            >
              <Animated.View
                style={[
                  styles.dot,
                  currentIndex === idx && styles.dotActive,
                  currentIndex === idx && { backgroundColor: slide.accentColor },
                ]}
              />
            </TouchableOpacity>
          ))}
        </View>

        {/* CTA */}
        <GradientButton
          title={currentIndex === SLIDES.length - 1 ? 'Get Started' : 'Continue'}
          onPress={goToNext}
          size="lg"
          icon={<Ionicons name="arrow-forward" size={18} color="#040810" />}
        />

        {/* Login link */}
        <View style={styles.loginRow}>
          <Text style={styles.loginPrompt}>Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.loginLink}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const makeStyles = (colors, shadows) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  bgGlow: {
    position: 'absolute',
    width: width * 1.5,
    height: width * 1.5,
    borderRadius: width * 0.75,
    top: -width * 0.4,
    left: -width * 0.25,
  },
  skipBtn: {
    position: 'absolute',
    top: 55,
    right: 24,
    zIndex: 10,
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: BorderRadius.full,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.glassBorder,
  },
  skipText: {
    color: colors.textSecondary,
    fontSize: 13,
    fontWeight: '500',
  },
  scrollView: { flex: 1 },
  slide: {
    width,
    flex: 1,
    paddingTop: 100,
    paddingHorizontal: Spacing.xl,
    alignItems: 'center',
  },

  // Illustration
  illustrationWrap: {
    width: width * 0.7,
    height: width * 0.7,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing['2xl'],
  },
  illustrationBg: {
    width: '100%',
    height: '100%',
    borderRadius: (width * 0.7) / 2,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    overflow: 'hidden',
  },
  innerIllustrationRing: {
    position: 'absolute',
    width: '70%',
    height: '70%',
    borderRadius: 999,
    borderWidth: 1,
  },
  illustrationEmoji: {
    fontSize: 72,
  },
  orbitItem: {
    position: 'absolute',
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  orbitTL: { top: '12%', left: '8%' },
  orbitBR: { bottom: '12%', right: '8%' },
  orbitTR: { top: '15%', right: '5%' },

  // Text
  textContent: { width: '100%', alignItems: 'center' },
  slideTitle: {
    fontSize: 36,
    fontWeight: '800',
    color: colors.textPrimary,
    textAlign: 'center',
    lineHeight: 44,
    letterSpacing: -0.5,
    marginBottom: Spacing.base,
  },
  slideTitleAccent: {
    fontWeight: '900',
  },
  slideDesc: {
    fontSize: 15,
    color: colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  highlights: {
    gap: 8,
    width: '100%',
  },
  highlight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: colors.surfaceElevated,
    paddingHorizontal: Spacing.base,
    paddingVertical: 10,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: colors.glassBorder,
  },
  highlightDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  highlightText: {
    fontSize: 14,
    color: colors.textPrimary,
    fontWeight: '500',
  },

  // Bottom
  bottomSection: {
    paddingHorizontal: Spacing.xl,
    paddingBottom: 40,
    gap: 20,
  },
  dotsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.textMuted,
  },
  dotActive: {
    width: 24,
    borderRadius: 4,
  },
  loginRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loginPrompt: {
    color: colors.textMuted,
    fontSize: 14,
  },
  loginLink: {
    color: colors.teal,
    fontSize: 14,
    fontWeight: '600',
  },
});
