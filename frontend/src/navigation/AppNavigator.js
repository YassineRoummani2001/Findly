import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';

import { Colors, Spacing, BorderRadius } from '../theme';
import { useTheme } from '../theme/ThemeContext';
import { makeShadows } from '../theme/colors';

// Screens
import HomeScreen from '../screens/main/HomeScreen';
import SearchScreen from '../screens/main/SearchScreen';
import MessagesScreen from '../screens/main/MessagesScreen';
import ProfileScreen from '../screens/main/ProfileScreen';
import ItemDetailsScreen from '../screens/main/ItemDetailsScreen';
import CreatePostScreen from '../screens/main/CreatePostScreen';
import AIMatchScreen from '../screens/main/AIMatchScreen';
import MapViewScreen from '../screens/main/MapViewScreen';
import ChatScreen from '../screens/main/ChatScreen';
import NotificationsScreen from '../screens/main/NotificationsScreen';
import SettingsScreen from '../screens/main/SettingsScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const { width } = Dimensions.get('window');

function CustomTabBar({ state, descriptors, navigation }) {
  const { colors } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);

  const tabs = [
    { name: 'Home', icon: 'home', iconActive: 'home' },
    { name: 'Search', icon: 'search-outline', iconActive: 'search' },
    { name: 'Messages', icon: 'chatbubble-outline', iconActive: 'chatbubble' },
    { name: 'Profile', icon: 'person-outline', iconActive: 'person' },
  ];

  return (
    <View style={styles.tabBarContainer}>
      <View style={styles.tabBar}>
        <LinearGradient
          colors={[colors.background, colors.surfaceElevated]}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.tabBarBorder} />

        {state.routes.map((route, index) => {
          const isFocused = state.index === index;
          const tab = tabs[index];

          if (!tab) return null;

          return (
            <React.Fragment key={route.key}>
              {/* Insert center FAB gap between 2nd and 3rd tab */}
              {index === 2 && <View style={styles.fabPlaceholder} />}
              <TouchableOpacity
                onPress={() => navigation.navigate(route.name)}
                style={styles.tabItem}
                activeOpacity={0.7}
              >
                {isFocused && (
                  <View style={styles.tabActiveIndicator}>
                    <LinearGradient
                      colors={colors.gradientPrimary}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={StyleSheet.absoluteFill}
                    />
                  </View>
                )}
                <View style={[styles.tabIconWrap, isFocused && styles.tabIconWrapActive]}>
                  {isFocused && (
                    <LinearGradient
                      colors={colors.gradientGlow}
                      style={StyleSheet.absoluteFill}
                    />
                  )}
                  <Ionicons
                    name={isFocused ? tab.iconActive : tab.icon}
                    size={22}
                    color={isFocused ? colors.teal : colors.textMuted}
                  />
                  {/* Unread badge for messages */}
                  {route.name === 'Messages' && (
                    <View style={styles.msgBadge}>
                      <LinearGradient colors={colors.gradientPrimary} style={StyleSheet.absoluteFill} />
                      <Text style={styles.msgBadgeText}>2</Text>
                    </View>
                  )}
                </View>
                <Text style={[styles.tabLabel, isFocused && styles.tabLabelActive]}>
                  {tab.name}
                </Text>
              </TouchableOpacity>
            </React.Fragment>
          );
        })}
      </View>

      {/* Floating center button */}
      <TouchableOpacity
        style={styles.centerFab}
        onPress={() => navigation.navigate('CreatePost')}
        activeOpacity={0.85}
      >
        <LinearGradient
          colors={colors.gradientPrimary}
          style={styles.centerFabGradient}
        >
          <Ionicons name="add" size={28} color="#040810" />
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Messages" component={MessagesScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const { colors, isDark } = useTheme();
  const shadows = makeShadows(colors);
  const styles = makeStyles(colors, shadows);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="ItemDetails" component={ItemDetailsScreen} />
      <Stack.Screen
        name="CreatePost"
        component={CreatePostScreen}
        options={{ presentation: 'modal' }}
      />
      <Stack.Screen name="AIMatch" component={AIMatchScreen} />
      <Stack.Screen name="MapView" component={MapViewScreen} />
      <Stack.Screen name="Chat" component={ChatScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="Settings" component={SettingsScreen} />
    </Stack.Navigator>
  );
}

const makeStyles = (colors, shadows) => StyleSheet.create({
  tabBarContainer: {
    position: 'relative',
    alignItems: 'center',
  },
  tabBar: {
    flexDirection: 'row',
    paddingBottom: 28,
    paddingTop: 10,
    paddingHorizontal: Spacing.xl,
    borderTopWidth: 1,
    borderTopColor: colors.glassBorder,
    overflow: 'hidden',
    position: 'relative',
  },
  tabBarBorder: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(0,229,204,0.08)',
  },

  tabItem: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
    position: 'relative',
  },
  tabActiveIndicator: {
    position: 'absolute',
    top: -10,
    width: 32,
    height: 2,
    borderRadius: 1,
    overflow: 'hidden',
  },
  tabIconWrap: {
    width: 44,
    height: 36,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  tabIconWrapActive: {
    borderWidth: 1,
    borderColor: colors.cardBorder,
  },
  tabLabel: {
    fontSize: 10,
    color: colors.textMuted,
    fontWeight: '600',
  },
  tabLabelActive: {
    color: colors.teal,
    fontWeight: '700',
  },
  msgBadge: {
    position: 'absolute',
    top: 3,
    right: 3,
    width: 16,
    height: 16,
    borderRadius: 8,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: colors.background,
  },
  msgBadgeText: { fontSize: 9, fontWeight: '900', color: '#040810' },

  fabPlaceholder: { width: 60 },

  centerFab: {
    position: 'absolute',
    top: -24,
    borderRadius: 30,
    overflow: 'hidden',
    shadowColor: colors.teal,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 12,
  },
  centerFabGradient: {
    width: 60,
    height: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
