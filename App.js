import React, { useCallback, useState } from 'react';
import { View, Alert } from 'react-native';
import * as ExpoSplashScreen from 'expo-splash-screen';
import SplashScreen from './src/screens/SplashScreen';
import Onboarding2Screen from './src/screens/Onboarding2Screen';
import Onboarding3Screen from './src/screens/Onboarding3Screen';
import Onboarding4Screen from './src/screens/Onboarding4Screen';
import SignInScreen from './src/screens/SignInScreen';
import SignUpScreen from './src/screens/SignUpScreen';
import ResetPasswordScreen from './src/screens/ResetPasswordScreen';
import VerificationScreen from './src/screens/VerificationScreen';
import HomeScreen from './src/screens/HomeScreen';
import EventDetailsScreen from './src/screens/EventDetailsScreen';
import SearchScreen from './src/screens/SearchScreen';
import MapScreen from './src/screens/MapScreen';
import EventsScreen from './src/screens/EventsScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import OrganizerProfileScreen from './src/screens/OrganizerProfileScreen';
import NotificationScreen from './src/screens/NotificationScreen';
import { UPCOMING_EVENTS } from './src/constants/mockData';

// Giữ native splash screen cho đến khi app sẵn sàng
ExpoSplashScreen.preventAutoHideAsync();

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [selectedEvent, setSelectedEvent] = useState(UPCOMING_EVENTS[0]);
  const [previousScreen, setPreviousScreen] = useState('home');

  const goToSignIn = () => setCurrentScreen('signin');
  const goToSignUp = () => setCurrentScreen('signup');
  const goToResetPassword = () => setCurrentScreen('resetPassword');
  const goToVerification = () => setCurrentScreen('verification');
  const goToHome = () => setCurrentScreen('home');
  const goToMap = () => setCurrentScreen('map');
  const goToEvents = () => setCurrentScreen('events');
  const goToSearch = () => setCurrentScreen('search');
  const goToProfile = () => setCurrentScreen('profile');
  const goToOrganizerProfile = () => setCurrentScreen('organizerProfile');
  const goToNotification = () => setCurrentScreen('notification');

  const openEventDetails = (event) => {
    setPreviousScreen(currentScreen);
    setSelectedEvent(event || UPCOMING_EVENTS[0]);
    setCurrentScreen('eventDetails');
  };

  const handleTabPress = (tab) => {
    if (tab === 'explore') setCurrentScreen('home');
    else if (tab === 'events') setCurrentScreen('events');
    else if (tab === 'map') setCurrentScreen('map');
    else if (tab === 'profile') goToProfile();
  };

  const onLayoutRootView = useCallback(async () => {
    await ExpoSplashScreen.hideAsync();
  }, []);

  return (
    <View style={{ flex: 1 }} onLayout={onLayoutRootView}>
      {/* Onboarding Flow */}
      {currentScreen === 'splash' && (
        <SplashScreen onPress={() => setCurrentScreen('onboarding2')} />
      )}
      {currentScreen === 'onboarding2' && (
        <Onboarding2Screen
          onNext={() => setCurrentScreen('onboarding3')}
          onSkip={goToSignIn}
        />
      )}
      {currentScreen === 'onboarding3' && (
        <Onboarding3Screen
          onNext={() => setCurrentScreen('onboarding4')}
          onSkip={goToSignIn}
        />
      )}
      {currentScreen === 'onboarding4' && (
        <Onboarding4Screen
          onNext={goToSignIn}
          onSkip={goToSignIn}
        />
      )}

      {/* Auth Flow */}
      {currentScreen === 'signin' && (
        <SignInScreen
          onSignUp={goToSignUp}
          onForgotPassword={goToResetPassword}
          onSignIn={goToHome}
        />
      )}
      {currentScreen === 'signup' && (
        <SignUpScreen onBack={goToSignIn} />
      )}
      {currentScreen === 'resetPassword' && (
        <ResetPasswordScreen
          onBack={goToSignIn}
          onSend={goToVerification}
        />
      )}
      {currentScreen === 'verification' && (
        <VerificationScreen
          onBack={goToResetPassword}
          onContinue={goToHome}
        />
      )}

      {/* Main App Flow */}
      {currentScreen === 'home' && (
        <HomeScreen
          onSearchPress={goToSearch}
          onEventPress={openEventDetails}
          onTabPress={handleTabPress}
          onSignOut={goToSignIn}
          onNotificationPress={goToNotification}
          onProfilePress={goToProfile}
          activeTab="explore"
        />
      )}
      {currentScreen === 'eventDetails' && (
        <EventDetailsScreen
          event={selectedEvent}
          onBack={() => setCurrentScreen(previousScreen || 'home')}
          onOrganizerPress={goToOrganizerProfile}
          onBuyTicket={() => Alert.alert('Thành công', 'Đã mua vé thành công!')}
        />
      )}
      {currentScreen === 'search' && (
        <SearchScreen
          onBack={goToHome}
          onEventPress={openEventDetails}
        />
      )}
      {currentScreen === 'map' && (
        <MapScreen
          onBack={goToHome}
          onEventPress={openEventDetails}
          onTabPress={handleTabPress}
          activeTab="map"
        />
      )}
      {currentScreen === 'events' && (
        <EventsScreen
          onBack={goToHome}
          onExploreEvents={goToHome}
          onTabPress={handleTabPress}
          activeTab="events"
        />
      )}

      {/* Profile & Organizer & Notification Screens */}
      {currentScreen === 'profile' && (
        <ProfileScreen
          onBack={goToHome}
          onEditProfile={() => Alert.alert('Edit Profile', 'Tính năng chỉnh sửa hồ sơ')}
        />
      )}
      {currentScreen === 'organizerProfile' && (
        <OrganizerProfileScreen
          onBack={() => setCurrentScreen('eventDetails')}
          onEventPress={openEventDetails}
        />
      )}
      {currentScreen === 'notification' && (
        <NotificationScreen
          onBack={goToHome}
        />
      )}
    </View>
  );
}
