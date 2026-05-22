import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, Typography, Spacing } from '../theme';
import { useTheme } from '../theme/ThemeContext';
import { makeShadows } from '../theme/colors';
import { FindlyLogo } from '../components/SharedComponents';

const { width, height } = Dimensions.get('window');

export default function SplashScreen({ navigation }) {
  const { colors, isDark } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.75)).current;
  const glowAnim = useRef(new Animated.Value(0)).current;
  const taglineAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Entrance animation
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.spring(scaleAnim, {
          toValue: 1,
          friction: 6,
          tension: 40,
          useNativeDriver: true,
        }),
      ]),
      Animated.timing(taglineAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();

    // Continuous glow pulse
    Animated.loop(
      Animated.sequence([
        Animated.timing(glowAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(glowAnim, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Navigate after splash
    const timer = setTimeout(() => {
      navigation.replace('Onboarding');
    }, 3200);

    return () => clearTimeout(timer);
  }, []);

  const glowOpacity = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0.4, 0.85],
  });

  const glowScale = glowAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 1.15],
  });

  return (
    <View style={styles.container}>
      {/* Deep background gradient */}
      <LinearGradient
        colors={['#030609', '#060C14', '#080F1C']}
        style={StyleSheet.absoluteFill}
      />

      {/* Background glow orbs */}
      <Animated.View
        style={[
          styles.glowOrb1,
          { opacity: glowOpacity, transform: [{ scale: glowScale }] },
        ]}
      >
        <LinearGradient
          colors={['rgba(0,229,204,0.22)', 'transparent']}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      <Animated.View
        style={[
          styles.glowOrb2,
          {
            opacity: glowAnim.interpolate({ inputRange: [0, 1], outputRange: [0.3, 0.6] }),
            transform: [{ scale: glowAnim.interpolate({ inputRange: [0, 1], outputRange: [1.1, 1] }) }],
          },
        ]}
      >
        <LinearGradient
          colors={['rgba(59,130,246,0.2)', 'transparent']}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      {/* Animated grid lines */}
      <View style={styles.gridOverlay} pointerEvents="none">
        {[...Array(8)].map((_, i) => (
          <View key={i} style={[styles.gridLine, { top: (height / 8) * i }]} />
        ))}
        {[...Array(5)].map((_, i) => (
          <View key={`v${i}`} style={[styles.gridLineV, { left: (width / 5) * i }]} />
        ))}
      </View>

      {/* Main content */}
      <Animated.View
        style={[
          styles.content,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {/* Icon glow ring */}
        <View style={styles.logoGlowRing}>
          <Animated.View
            style={[
              styles.outerRing,
              {
                opacity: glowOpacity,
                transform: [{ scale: glowScale }],
              },
            ]}
          />
          <View style={styles.innerRing} />
          <LinearGradient
            colors={colors.gradientPrimary}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.logoIconBg}
          >
            <Text style={styles.logoIcon}>📍</Text>
          </LinearGradient>
        </View>

        {/* App name */}
        <Text style={styles.appName}>
          Find<Text style={styles.appNameAccent}>ly</Text>
        </Text>

        {/* AI badge */}
        <View style={styles.aiBadge}>
          <LinearGradient
            colors={['rgba(0,229,204,0.15)', 'rgba(59,130,246,0.1)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.aiBadgeGrad}
          >
            <View style={styles.aiDot} />
            <Text style={styles.aiBadgeText}>AI-Powered Lost & Found Network</Text>
          </LinearGradient>
        </View>
      </Animated.View>

      {/* Tagline */}
      <Animated.View style={[styles.taglineWrap, { opacity: taglineAnim }]}>
        <Text style={styles.tagline}>
          Lost today,{' '}
          <Text style={styles.taglineAccent}>found tomorrow.</Text>
        </Text>

        {/* Loading dots */}
        <View style={styles.dotsRow}>
          {[0, 1, 2].map((i) => (
            <LoadingDot key={i} delay={i * 200} />
          ))}
        </View>
      </Animated.View>
    </View>
  );
}

function LoadingDot({ delay }) {
  const { colors } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);
  const anim = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const timer = setTimeout(() => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(anim, {
            toValue: 1,
            duration: 600,
            useNativeDriver: true,
          }),
          Animated.timing(anim, {
            toValue: 0.3,
            duration: 600,
            useNativeDriver: true,
          }),
        ])
      ).start();
    }, delay);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Animated.View
      style={[
        styles.dot,
        { opacity: anim },
      ]}
    />
  );
}

const makeStyles = (colors, shadows) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#030609',
    alignItems: 'center',
    justifyContent: 'center',
  },

  glowOrb1: {
    position: 'absolute',
    width: width * 1.2,
    height: width * 1.2,
    borderRadius: width * 0.6,
    top: -width * 0.3,
    left: -width * 0.1,
    overflow: 'hidden',
  },
  glowOrb2: {
    position: 'absolute',
    width: width,
    height: width,
    borderRadius: width * 0.5,
    bottom: -width * 0.3,
    right: -width * 0.2,
    overflow: 'hidden',
  },

  gridOverlay: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  gridLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(255,255,255,0.025)',
  },
  gridLineV: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.025)',
  },

  content: {
    alignItems: 'center',
    gap: 20,
  },

  logoGlowRing: {
    width: 120,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  outerRing: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 1,
    borderColor: 'rgba(0,229,204,0.4)',
    backgroundColor: 'rgba(0,229,204,0.05)',
  },
  innerRing: {
    position: 'absolute',
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 1,
    borderColor: 'rgba(0,229,204,0.2)',
  },
  logoIconBg: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#00E5CC',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 15,
  },
  logoIcon: {
    fontSize: 36,
  },

  appName: {
    fontSize: 52,
    fontWeight: '900',
    color: colors.textPrimary,
    letterSpacing: -1.5,
  },
  appNameAccent: {
    color: colors.teal,
  },

  aiBadge: {
    borderRadius: 999,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  aiBadgeGrad: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 7,
    gap: 6,
  },
  aiDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.teal,
  },
  aiBadgeText: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
    letterSpacing: 0.3,
  },

  taglineWrap: {
    position: 'absolute',
    bottom: 80,
    alignItems: 'center',
    gap: 20,
  },
  tagline: {
    fontSize: 18,
    color: colors.textSecondary,
    fontWeight: '400',
    letterSpacing: 0.2,
  },
  taglineAccent: {
    color: colors.teal,
    fontWeight: '600',
  },

  dotsRow: {
    flexDirection: 'row',
    gap: 6,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    backgroundColor: colors.teal,
  },
});
