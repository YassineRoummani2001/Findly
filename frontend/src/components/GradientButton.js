import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, BorderRadius, Typography, Spacing } from '../theme';
import { useTheme } from '../theme/ThemeContext';
import { makeShadows } from '../theme/colors';

export const GradientButton = ({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = 'primary', // 'primary' | 'secondary' | 'outline' | 'ghost'
  size = 'md', // 'sm' | 'md' | 'lg'
  icon,
  style,
  textStyle,
  fullWidth = true,
}) => {
  const { colors, isDark } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);
  const sizeStyles = {
    sm: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: BorderRadius.md },
    md: { paddingVertical: 14, paddingHorizontal: 24, borderRadius: BorderRadius.lg },
    lg: { paddingVertical: 18, paddingHorizontal: 32, borderRadius: BorderRadius.xl },
  };

  const textSizes = {
    sm: 13,
    md: 15,
    lg: 17,
  };

  if (variant === 'outline') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        style={[
          styles.outlineBtn,
          sizeStyles[size],
          fullWidth && styles.fullWidth,
          disabled && styles.disabled,
          style,
        ]}
        activeOpacity={0.75}
      >
        {loading ? (
          <ActivityIndicator color={colors.teal} size="small" />
        ) : (
          <View style={styles.btnContent}>
            {icon && <View style={styles.iconWrap}>{icon}</View>}
            <Text style={[styles.outlineText, { fontSize: textSizes[size] }, textStyle]}>
              {title}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    );
  }

  if (variant === 'ghost') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        style={[
          styles.ghostBtn,
          sizeStyles[size],
          fullWidth && styles.fullWidth,
          disabled && styles.disabled,
          style,
        ]}
        activeOpacity={0.7}
      >
        {loading ? (
          <ActivityIndicator color={colors.teal} size="small" />
        ) : (
          <View style={styles.btnContent}>
            {icon && <View style={styles.iconWrap}>{icon}</View>}
            <Text style={[styles.ghostText, { fontSize: textSizes[size] }, textStyle]}>
              {title}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    );
  }

  if (variant === 'secondary') {
    return (
      <TouchableOpacity
        onPress={onPress}
        disabled={disabled || loading}
        style={[
          styles.secondaryBtn,
          sizeStyles[size],
          fullWidth && styles.fullWidth,
          disabled && styles.disabled,
          style,
        ]}
        activeOpacity={0.75}
      >
        {loading ? (
          <ActivityIndicator color={colors.textPrimary} size="small" />
        ) : (
          <View style={styles.btnContent}>
            {icon && <View style={styles.iconWrap}>{icon}</View>}
            <Text style={[styles.primaryText, { fontSize: textSizes[size] }, textStyle]}>
              {title}
            </Text>
          </View>
        )}
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={[fullWidth && styles.fullWidth, disabled && styles.disabled, style]}
      activeOpacity={0.85}
    >
      <LinearGradient
        colors={colors.gradientPrimary}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[styles.gradientBtn, sizeStyles[size]]}
      >
        {loading ? (
          <ActivityIndicator color="#000" size="small" />
        ) : (
          <View style={styles.btnContent}>
            {icon && <View style={styles.iconWrap}>{icon}</View>}
            <Text style={[styles.gradientText, { fontSize: textSizes[size] }, textStyle]}>
              {title}
            </Text>
          </View>
        )}
      </LinearGradient>
    </TouchableOpacity>
  );
};

const makeStyles = (colors, shadows) => StyleSheet.create({
  fullWidth: { width: '100%' },
  disabled: { opacity: 0.5 },

  gradientBtn: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  gradientText: {
    color: '#040810',
    fontWeight: Typography.fontWeight.bold,
    letterSpacing: 0.3,
  },

  outlineBtn: {
    borderWidth: 1.5,
    borderColor: colors.teal,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.tealSoft,
  },
  outlineText: {
    color: colors.teal,
    fontWeight: Typography.fontWeight.semiBold,
  },

  ghostBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  ghostText: {
    color: colors.textSecondary,
    fontWeight: Typography.fontWeight.medium,
  },

  secondaryBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.glassBorder,
  },

  btnContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  iconWrap: { marginRight: 4 },

  primaryText: {
    color: colors.textPrimary,
    fontWeight: Typography.fontWeight.semiBold,
  },
});
