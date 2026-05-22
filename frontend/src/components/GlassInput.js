import React from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { Colors, BorderRadius, Typography, Spacing } from '../theme';
import { useTheme } from '../theme/ThemeContext';
import { makeShadows } from '../theme/colors';

export const GlassInput = ({
  label,
  placeholder,
  value,
  onChangeText,
  secureTextEntry = false,
  keyboardType = 'default',
  autoCapitalize = 'none',
  icon,
  rightIcon,
  onRightIconPress,
  error,
  multiline = false,
  numberOfLines = 1,
  style,
  containerStyle,
}) => {
  const { colors, isDark } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);
  return (
    <View style={[styles.wrapper, containerStyle]}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={[styles.inputContainer, error && styles.inputError, style]}>
        {icon && <View style={styles.leftIcon}>{icon}</View>}
        <TextInput
          style={[
            styles.input,
            icon && styles.inputWithIcon,
            rightIcon && styles.inputWithRightIcon,
            multiline && styles.multilineInput,
          ]}
          placeholder={placeholder}
          placeholderTextColor={colors.textPlaceholder}
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          multiline={multiline}
          numberOfLines={numberOfLines}
        />
        {rightIcon && (
          <TouchableOpacity onPress={onRightIconPress} style={styles.rightIcon}>
            {rightIcon}
          </TouchableOpacity>
        )}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const makeStyles = (colors, shadows) => StyleSheet.create({
  wrapper: {
    marginBottom: Spacing.md,
  },
  label: {
    fontSize: Typography.fontSize.sm,
    fontWeight: Typography.fontWeight.medium,
    color: colors.textSecondary,
    marginBottom: Spacing.xs,
    letterSpacing: 0.3,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(14,21,32,0.8)',
    borderWidth: 1,
    borderColor: colors.glassBorder,
    borderRadius: BorderRadius.lg,
    paddingHorizontal: Spacing.base,
    minHeight: 52,
  },
  inputError: {
    borderColor: colors.danger,
  },
  input: {
    flex: 1,
    fontSize: Typography.fontSize.base,
    color: colors.textPrimary,
    paddingVertical: 14,
  },
  inputWithIcon: {
    paddingLeft: Spacing.md,
  },
  inputWithRightIcon: {
    paddingRight: Spacing.md,
  },
  multilineInput: {
    textAlignVertical: 'top',
    paddingTop: Spacing.md,
    minHeight: 100,
  },
  leftIcon: {
    marginRight: 2,
  },
  rightIcon: {
    padding: 4,
  },
  errorText: {
    fontSize: Typography.fontSize.xs,
    color: colors.danger,
    marginTop: 4,
  },
});
