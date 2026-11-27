import { useEffect, useRef, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Home, Pill, Star, Zap } from 'lucide-react-native';
import { View, Pressable, Animated, Modal, Text, Switch, ScrollView } from 'react-native';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import ErrorBoundary from './components/ErrorBoundary';
import HomeScreen from './screens/HomeScreen';
import SupplementsScreen from './screens/SupplementsScreen';
import PremiumScreen from './screens/PremiumScreen';
import LabScreen from './screens/LabScreen';
import { ThemeProvider, useTheme } from './utils/ThemeContext';
import { acceptConsent, loadConsentState } from './utils/consent';
import { installGlobalCrashHandler } from './utils/crashReporter';
import { refreshFeatureFlagsFromRemote } from './utils/featureFlags';
import { trackEvent } from './utils/analytics';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

const Tab = createBottomTabNavigator();

function AnimatedTabBarButton({ children, onPress, accessibilityState }) {
  const isFocused = Boolean(accessibilityState?.selected);
  const scale = useRef(new Animated.Value(isFocused ? 1.06 : 1)).current;

  useEffect(() => {
    Animated.spring(scale, {
      toValue: isFocused ? 1.06 : 1,
      speed: 20,
      bounciness: 6,
      useNativeDriver: true,
    }).start();
  }, [isFocused, scale]);

  return (
    <Pressable onPress={onPress} style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Animated.View style={{ transform: [{ scale }] }}>{children}</Animated.View>
    </Pressable>
  );
}

function getTabIcon(name, { color, size }) {
  const iconProps = { color, size, strokeWidth: 2 };
  
  switch (name) {
    case 'Home':
      return <Home {...iconProps} />;
    case 'Supplements':
      return <Pill {...iconProps} />;
    case 'Premium':
      return <Star {...iconProps} />;
    case 'Lab':
      return <Zap {...iconProps} />;
    default:
      return <Home {...iconProps} />;
  }
}

function MainApp() {
  const { currentStyles, theme } = useTheme();

  useEffect(() => {
    const setupNotifications = async () => {
      if (Platform.OS !== 'android') return;

      try {
        await Notifications.setNotificationChannelAsync('default', {
          name: 'Default',
          importance: Notifications.AndroidImportance.HIGH,
          vibrationPattern: [0, 250, 250, 250],
          lockscreenVisibility: Notifications.AndroidNotificationVisibility.PUBLIC,
        });
      } catch {
        // Non-blocking setup.
      }
    };

    setupNotifications();
  }, []);

  useEffect(() => {
    let teardownCrashHandler = () => {};

    const bootstrapSafety = async () => {
      const [consent, flags] = await Promise.all([loadConsentState(), refreshFeatureFlagsFromRemote()]);
      const crashEnabled = Boolean(consent.crashReports && flags.enableCrashReports);
      teardownCrashHandler = installGlobalCrashHandler({ enabled: crashEnabled });
      trackEvent('release_safety_bootstrap', {
        crashEnabled,
        analyticsConsent: consent.analytics,
      });
    };

    bootstrapSafety();

    return () => {
      teardownCrashHandler();
    };
  }, []);

  return (
    <View style={{ flex: 1, width: '100%', alignItems: 'stretch' }} className={theme === 'dark' ? 'dark' : ''}>
      <SafeAreaProvider>
        <NavigationContainer>
          <Tab.Navigator
            detachInactiveScreens
            screenOptions={({ route }) => ({
              headerShown: false,
              lazy: true,
              freezeOnBlur: true,
              tabBarIcon: ({ color, size }) =>
                getTabIcon(route.name, { color, size }),
            tabBarButton: (props) => <AnimatedTabBarButton {...props} />,
            tabBarActiveTintColor: currentStyles.accent, // Neon Green
            tabBarInactiveTintColor: currentStyles.subtext, // Grey
            tabBarStyle: {
                backgroundColor: currentStyles.background,
                borderTopColor: theme === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
                borderTopWidth: 1,
                width: '100%',
                justifyContent: 'space-around', // Distribute icons evenly
            },
            contentStyle: {
              flex: 1,
              width: '100%',
            },
              tabBarLabelStyle: {
                fontSize: 11,
                fontWeight: '600',
                marginTop: 4,
              },
            })}
          >
            <Tab.Screen
              name="Home"
              component={HomeScreen}
              options={{
                tabBarLabel: 'Home',
              }}
            />
            <Tab.Screen
              name="Supplements"
              component={SupplementsScreen}
              options={{ tabBarLabel: 'Supplements' }}
            />
            <Tab.Screen
              name="Premium"
              component={PremiumScreen}
              options={{ tabBarLabel: 'Premium' }}
            />
            <Tab.Screen
              name="Lab"
              component={LabScreen}
              options={{ tabBarLabel: 'Lab' }}
            />
          </Tab.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </View>
  );
}

function ConsentGate({ children }) {
  const [loading, setLoading] = useState(true);
  const [consent, setConsent] = useState({ accepted: false, analytics: false, crashReports: true });

  useEffect(() => {
    let isActive = true;

    const hydrate = async () => {
      const current = await loadConsentState();
      if (!isActive) return;
      setConsent(current);
      setLoading(false);
    };

    hydrate();

    return () => {
      isActive = false;
    };
  }, []);

  const onAccept = async () => {
    const next = await acceptConsent({
      analytics: consent.analytics,
      crashReports: consent.crashReports,
    });
    setConsent(next);
    setLoading(false);
    trackEvent('consent_accepted', {
      analytics: next.analytics,
      crashReports: next.crashReports,
    });
  };

  if (loading) {
    return <View style={{ flex: 1, backgroundColor: '#050505' }} />;
  }

  return (
    <>
      {children}
      <Modal visible={!consent.accepted} animationType="slide" transparent>
        <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.78)', justifyContent: 'center', paddingHorizontal: 20 }}>
          <View style={{ borderRadius: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.12)', backgroundColor: '#0F0F0F', padding: 20 }}>
            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={{ color: '#FFFFFF', fontSize: 22, fontWeight: '800', marginBottom: 10 }}>
                Privacy & Safety
              </Text>
              <Text style={{ color: '#A3A3A3', fontSize: 14, lineHeight: 20, marginBottom: 16 }}>
                Before using the app, choose data options for analytics and crash reports. You can update these preferences later.
              </Text>

              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                <View style={{ flex: 1, paddingRight: 12 }}>
                  <Text style={{ color: '#FFFFFF', fontSize: 14, fontWeight: '700' }}>Usage Analytics</Text>
                  <Text style={{ color: '#A3A3A3', fontSize: 12 }}>Helps improve features and release stability.</Text>
                </View>
                <Switch
                  value={consent.analytics}
                  onValueChange={(value) => setConsent((prev) => ({ ...prev, analytics: value }))}
                  trackColor={{ false: '#6B7280', true: '#2AFA82' }}
                  thumbColor="#FFFFFF"
                />
              </View>

              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                <View style={{ flex: 1, paddingRight: 12 }}>
                  <Text style={{ color: '#FFFFFF', fontSize: 14, fontWeight: '700' }}>Crash Reports</Text>
                  <Text style={{ color: '#A3A3A3', fontSize: 12 }}>Sends app errors to improve reliability.</Text>
                </View>
                <Switch
                  value={consent.crashReports}
                  onValueChange={(value) => setConsent((prev) => ({ ...prev, crashReports: value }))}
                  trackColor={{ false: '#6B7280', true: '#2AFA82' }}
                  thumbColor="#FFFFFF"
                />
              </View>

              <Pressable
                onPress={onAccept}
                style={{ borderRadius: 14, backgroundColor: '#2AFA82', paddingVertical: 14, alignItems: 'center' }}
              >
                <Text style={{ color: '#050505', fontSize: 14, fontWeight: '800', letterSpacing: 0.4, textTransform: 'uppercase' }}>
                  Accept & Continue
                </Text>
              </Pressable>
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <ConsentGate>
          <MainApp />
        </ConsentGate>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
