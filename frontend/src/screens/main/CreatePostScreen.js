import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Dimensions,
  TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Typography, Spacing, BorderRadius, Shadows } from '../../theme';
import { useTheme } from '../../theme/ThemeContext';
import { makeShadows } from '../../theme/colors';
import { GradientButton } from '../../components/GradientButton';
import { GlassInput } from '../../components/GlassInput';
import { CATEGORIES } from '../../data/mockData';

const { width } = Dimensions.get('window');
const STEP_COUNT = 4;

export default function CreatePostScreen({ navigation }) {
  const { colors, isDark } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);
  const [step, setStep] = useState(1);
  const [type, setType] = useState(null); // 'lost' | 'found'
  const [form, setForm] = useState({
    title: '',
    category: '',
    description: '',
    location: '',
    date: '',
  });

  const goNext = () => {
    if (step < STEP_COUNT) setStep(step + 1);
    else navigation.navigate('MainTabs');
  };

  const goBack = () => {
    if (step > 1) setStep(step - 1);
    else navigation.goBack();
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return <Step1 type={type} setType={setType} />;
      case 2:
        return <Step2 />;
      case 3:
        return <Step3 form={form} setForm={setForm} type={type} />;
      case 4:
        return <Step4 form={form} type={type} />;
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <LinearGradient colors={colors.gradientBackground} style={StyleSheet.absoluteFill} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={goBack}>
          <View style={styles.backBtnInner}>
            <Ionicons name="arrow-back" size={20} color={colors.textSecondary} />
          </View>
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>
            {step === 1 ? 'What happened?' :
             step === 2 ? 'Upload Photos' :
             step === 3 ? `Post ${type === 'lost' ? 'Lost' : 'Found'} Item` :
             'Confirm Post'}
          </Text>
          <Text style={styles.headerSub}>Step {step} of {STEP_COUNT}</Text>
        </View>

        <View style={{ width: 40 }} />
      </View>

      {/* Progress bar */}
      <View style={styles.progressBar}>
        <LinearGradient
          colors={colors.gradientPrimary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.progressFill, { width: `${(step / STEP_COUNT) * 100}%` }]}
        />
      </View>

      {/* Step dots */}
      <View style={styles.stepDots}>
        {[...Array(STEP_COUNT)].map((_, i) => (
          <View key={i} style={[styles.stepDot, i + 1 <= step && styles.stepDotActive]} />
        ))}
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {renderStepContent()}
        <View style={{ height: 120 }} />
      </ScrollView>

      {/* Bottom CTA */}
      <View style={styles.bottomCTA}>
        <LinearGradient
          colors={['rgba(8,12,20,0)', 'rgba(8,12,20,0.98)']}
          style={StyleSheet.absoluteFill}
        />
        <GradientButton
          title={step === STEP_COUNT ? 'Post Item 🚀' : 'Next →'}
          onPress={goNext}
          size="lg"
          disabled={step === 1 && !type}
        />
      </View>
    </View>
  );
}

function Step1({ type, setType }) {
  const { colors } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);
  return (
    <View style={styles.step1}>
      <Text style={styles.stepTitle}>What do you want{'\n'}to do?</Text>
      <Text style={styles.stepSubtitle}>Choose an option</Text>

      <View style={styles.typeCards}>
        <TouchableOpacity
          style={[styles.typeCard, type === 'lost' && styles.typeCardActive]}
          onPress={() => setType('lost')}
          activeOpacity={0.85}
        >
          {type === 'lost' && (
            <LinearGradient
              colors={['rgba(239,68,68,0.12)', 'rgba(239,68,68,0.04)']}
              style={StyleSheet.absoluteFill}
            />
          )}
          <View style={[styles.typeCardIcon, { backgroundColor: 'rgba(239,68,68,0.15)', borderColor: 'rgba(239,68,68,0.3)' }]}>
            <Text style={{ fontSize: 36 }}>😟</Text>
          </View>
          <Text style={styles.typeCardTitle}>I Lost Something</Text>
          <Text style={styles.typeCardDesc}>Post an item you lost and find it.</Text>
          {type === 'lost' && (
            <View style={styles.selectedMark}>
              <Ionicons name="checkmark-circle" size={24} color="#FF6B6B" />
            </View>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.typeCard, type === 'found' && styles.typeCardActive]}
          onPress={() => setType('found')}
          activeOpacity={0.85}
        >
          {type === 'found' && (
            <LinearGradient
              colors={['rgba(0,229,204,0.12)', 'rgba(0,229,204,0.04)']}
              style={StyleSheet.absoluteFill}
            />
          )}
          <View style={[styles.typeCardIcon, { backgroundColor: 'rgba(0,229,204,0.15)', borderColor: colors.cardBorder }]}>
            <Text style={{ fontSize: 36 }}>🎁</Text>
          </View>
          <Text style={styles.typeCardTitle}>I Found Something</Text>
          <Text style={styles.typeCardDesc}>Help someone by posting a found item.</Text>
          {type === 'found' && (
            <View style={styles.selectedMark}>
              <Ionicons name="checkmark-circle" size={24} color={colors.teal} />
            </View>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

function Step2() {
  const { colors } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);
  return (
    <View style={styles.step2}>
      <Text style={styles.stepTitle}>Upload Photos</Text>
      <Text style={styles.stepSubtitle}>Add up to 6 photos</Text>

      <TouchableOpacity style={styles.uploadMain}>
        <LinearGradient
          colors={['rgba(0,229,204,0.06)', 'rgba(59,130,246,0.04)']}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.uploadIcon}>
          <LinearGradient colors={colors.gradientPrimary} style={StyleSheet.absoluteFill} />
          <Ionicons name="camera" size={28} color="#040810" />
        </View>
        <Text style={styles.uploadTitle}>Tap to upload</Text>
        <Text style={styles.uploadSubtitle}>PNG, JPG up to 10MB</Text>
      </TouchableOpacity>

      <View style={styles.uploadGrid}>
        {[...Array(5)].map((_, i) => (
          <TouchableOpacity key={i} style={styles.uploadThumb}>
            <Ionicons name="add" size={24} color={colors.textMuted} />
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.aiHint}>
        <LinearGradient
          colors={['rgba(0,229,204,0.08)', 'transparent']}
          style={StyleSheet.absoluteFill}
        />
        <Ionicons name="sparkles" size={16} color={colors.teal} />
        <Text style={styles.aiHintText}>
          AI will analyze your photos to improve matching accuracy
        </Text>
      </View>
    </View>
  );
}

function Step3({ form, setForm, type }) {
  const { colors } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);
  const [selectedCategory, setSelectedCategory] = useState('');

  return (
    <View style={styles.step3}>
      <Text style={styles.stepTitle}>Item Details</Text>

      <GlassInput
        label="Title"
        placeholder={`e.g. ${type === 'lost' ? 'Lost iPhone 14 Pro' : 'Found Black Wallet'}`}
        value={form.title}
        onChangeText={(v) => setForm({ ...form, title: v })}
        icon={<Ionicons name="pricetag-outline" size={18} color={colors.textMuted} />}
      />

      {/* Category picker */}
      <Text style={styles.pickerLabel}>Category</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
        {CATEGORIES.slice(1).map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[styles.catChip, selectedCategory === cat.id && styles.catChipActive]}
            onPress={() => setSelectedCategory(cat.id)}
          >
            {selectedCategory === cat.id && (
              <LinearGradient colors={colors.gradientPrimary} style={StyleSheet.absoluteFill} />
            )}
            <Text style={styles.catChipIcon}>{cat.icon}</Text>
            <Text style={[styles.catChipText, selectedCategory === cat.id && styles.catChipTextActive]}>
              {cat.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <GlassInput
        label="Location"
        placeholder="Select location"
        value={form.location}
        onChangeText={(v) => setForm({ ...form, location: v })}
        icon={<Ionicons name="location-outline" size={18} color={colors.textMuted} />}
        rightIcon={<Ionicons name="navigate" size={18} color={colors.teal} />}
      />

      <GlassInput
        label="Date & Time"
        placeholder="When did this happen?"
        value={form.date}
        onChangeText={(v) => setForm({ ...form, date: v })}
        icon={<Ionicons name="calendar-outline" size={18} color={colors.textMuted} />}
      />

      <GlassInput
        label="Description"
        placeholder="Add more details about your item..."
        value={form.description}
        onChangeText={(v) => setForm({ ...form, description: v })}
        multiline
        numberOfLines={4}
        icon={<Ionicons name="document-text-outline" size={18} color={colors.textMuted} />}
      />
    </View>
  );
}

function Step4({ form, type }) {
  const { colors } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);
  return (
    <View style={styles.step4}>
      <View style={styles.confirmIcon}>
        <LinearGradient colors={colors.gradientPrimary} style={StyleSheet.absoluteFill} />
        <Text style={{ fontSize: 40 }}>🚀</Text>
      </View>

      <Text style={styles.confirmTitle}>Confirm Your Post</Text>
      <Text style={styles.confirmSub}>Review your item before publishing</Text>

      <View style={styles.confirmCard}>
        <LinearGradient
          colors={['rgba(14,21,32,0.9)', 'rgba(10,16,26,0.8)']}
          style={StyleSheet.absoluteFill}
        />
        {/* Type badge */}
        <View style={[styles.confirmBadge, type === 'lost' ? styles.lostBadge : styles.foundBadge]}>
          <Text style={{ fontSize: 10, fontWeight: '800', letterSpacing: 1, color: type === 'lost' ? '#FF6B6B' : colors.teal }}>
            {type === 'lost' ? 'LOST' : 'FOUND'}
          </Text>
        </View>

        <Text style={styles.confirmItemTitle}>{form.title || 'iPhone 14 Pro'}</Text>

        <View style={styles.confirmRow}>
          <Ionicons name="location-outline" size={14} color={colors.textMuted} />
          <Text style={styles.confirmRowText}>{form.location || 'Times Square, NY'}</Text>
        </View>
        <View style={styles.confirmRow}>
          <Ionicons name="calendar-outline" size={14} color={colors.textMuted} />
          <Text style={styles.confirmRowText}>{form.date || '18 May 2026, 3:30 PM'}</Text>
        </View>

        {form.description ? (
          <Text style={styles.confirmDesc} numberOfLines={3}>{form.description}</Text>
        ) : (
          <Text style={styles.confirmDesc}>Lost my iPhone 14 Pro. Deep Purple color with a black case.</Text>
        )}
      </View>

      <View style={styles.confirmMeta}>
        <View style={styles.confirmMetaItem}>
          <Ionicons name="sparkles" size={16} color={colors.teal} />
          <Text style={styles.confirmMetaText}>AI matching enabled</Text>
        </View>
        <View style={styles.confirmMetaItem}>
          <Ionicons name="notifications" size={16} color={colors.blue} />
          <Text style={styles.confirmMetaText}>Alerts activated</Text>
        </View>
        <View style={styles.confirmMetaItem}>
          <Ionicons name="shield-checkmark" size={16} color={colors.success} />
          <Text style={styles.confirmMetaText}>Community verified</Text>
        </View>
      </View>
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
  headerCenter: { flex: 1, alignItems: 'center' },
  headerTitle: { fontSize: 17, fontWeight: '700', color: colors.textPrimary },
  headerSub: { fontSize: 12, color: colors.textMuted, marginTop: 2 },

  progressBar: {
    height: 3,
    backgroundColor: colors.surfaceElevated,
    marginHorizontal: Spacing.xl,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: { height: '100%', borderRadius: 2 },

  stepDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 6,
    marginTop: 10,
    marginBottom: 4,
  },
  stepDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.surfaceElevated,
  },
  stepDotActive: { backgroundColor: colors.teal },

  content: { flex: 1, paddingHorizontal: Spacing.xl, paddingTop: Spacing.lg },

  bottomCTA: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing.xl,
    paddingBottom: 36,
    paddingTop: 40,
  },

  stepTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.textPrimary,
    letterSpacing: -0.5,
    marginBottom: 6,
    textAlign: 'center',
  },
  stepSubtitle: {
    fontSize: 15,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.xl,
  },

  // Step 1
  step1: { alignItems: 'center' },
  typeCards: { gap: Spacing.md, width: '100%' },
  typeCard: {
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    padding: Spacing.xl,
    alignItems: 'center',
    gap: 10,
    overflow: 'hidden',
    backgroundColor: colors.surfaceElevated,
  },
  typeCardActive: { borderColor: colors.cardBorder },
  typeCardIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  typeCardTitle: { fontSize: 18, fontWeight: '700', color: colors.textPrimary },
  typeCardDesc: { fontSize: 13, color: colors.textSecondary, textAlign: 'center' },
  selectedMark: { position: 'absolute', top: 12, right: 12 },

  // Step 2
  step2: {},
  uploadMain: {
    height: 180,
    borderRadius: BorderRadius.xl,
    borderWidth: 2,
    borderColor: colors.cardBorder,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginBottom: Spacing.md,
    gap: 10,
  },
  uploadIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    ...shadows.teal,
  },
  uploadTitle: { fontSize: 16, fontWeight: '700', color: colors.textPrimary },
  uploadSubtitle: { fontSize: 13, color: colors.textMuted },
  uploadGrid: { flexDirection: 'row', gap: Spacing.sm, marginBottom: Spacing.md },
  uploadThumb: {
    width: (width - Spacing.xl * 2 - Spacing.sm * 4) / 5,
    height: (width - Spacing.xl * 2 - Spacing.sm * 4) / 5,
    borderRadius: BorderRadius.md,
    backgroundColor: colors.surfaceElevated,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
  },
  aiHint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: colors.cardBorder,
    overflow: 'hidden',
  },
  aiHintText: { flex: 1, fontSize: 13, color: colors.textSecondary, lineHeight: 18 },

  // Step 3
  step3: {},
  pickerLabel: { fontSize: 13, fontWeight: '600', color: colors.textSecondary, marginBottom: 8 },
  categoryScroll: { marginBottom: Spacing.md },
  catChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    backgroundColor: colors.surfaceElevated,
    marginRight: 8,
    overflow: 'hidden',
  },
  catChipActive: { borderColor: 'transparent' },
  catChipIcon: { fontSize: 14 },
  catChipText: { fontSize: 13, color: colors.textSecondary, fontWeight: '500' },
  catChipTextActive: { color: '#040810', fontWeight: '700' },

  // Step 4 - Confirm
  step4: { alignItems: 'center' },
  confirmIcon: {
    width: 90,
    height: 90,
    borderRadius: 45,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.base,
    ...shadows.teal,
  },
  confirmTitle: { fontSize: 28, fontWeight: '800', color: colors.textPrimary, marginBottom: 6 },
  confirmSub: { fontSize: 14, color: colors.textSecondary, marginBottom: Spacing.xl },
  confirmCard: {
    width: '100%',
    borderRadius: BorderRadius.xl,
    borderWidth: 1,
    borderColor: colors.glassBorder,
    padding: Spacing.base,
    marginBottom: Spacing.lg,
    overflow: 'hidden',
    gap: 8,
  },
  confirmBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
  },
  lostBadge: { backgroundColor: 'rgba(239,68,68,0.12)', borderColor: 'rgba(239,68,68,0.3)' },
  foundBadge: { backgroundColor: 'rgba(0,229,204,0.1)', borderColor: colors.cardBorder },
  confirmItemTitle: { fontSize: 20, fontWeight: '700', color: colors.textPrimary },
  confirmRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  confirmRowText: { fontSize: 13, color: colors.textMuted },
  confirmDesc: { fontSize: 14, color: colors.textSecondary, lineHeight: 20 },
  confirmMeta: { gap: 10, width: '100%' },
  confirmMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: Spacing.md,
    backgroundColor: colors.surfaceElevated,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: colors.glassBorder,
  },
  confirmMetaText: { fontSize: 14, color: colors.textPrimary, fontWeight: '500' },
});
