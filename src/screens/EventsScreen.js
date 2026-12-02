import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import colors from '../constants/colors';
import styles from '../styles/eventsStyles';
import BottomTabBar from '../components/BottomTabBar';

const EventsScreen = ({
  onBack,
  onExploreEvents,
  onTabPress,
  activeTab = 'events',
}) => {
  const [activeSegment, setActiveSegment] = useState('upcoming');

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      <View style={styles.content}>
        {/* Top Header */}
        <View style={styles.headerRow}>
          <View style={styles.headerLeft}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={onBack}
              activeOpacity={0.7}
            >
              <Feather name="arrow-left" size={24} color={colors.textDark} />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>Events</Text>
          </View>

          <TouchableOpacity style={styles.optionsButton} activeOpacity={0.7}>
            <MaterialCommunityIcons
              name="dots-vertical"
              size={24}
              color={colors.textDark}
            />
          </TouchableOpacity>
        </View>

        {/* Tab Switch: UPCOMING / PAST EVENTS */}
        <View style={styles.tabSwitchContainer}>
          <TouchableOpacity
            style={[
              styles.tabSwitchButton,
              activeSegment === 'upcoming' && styles.tabSwitchButtonActive,
            ]}
            onPress={() => setActiveSegment('upcoming')}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.tabSwitchText,
                activeSegment === 'upcoming' && styles.tabSwitchTextActive,
              ]}
            >
              UPCOMING
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.tabSwitchButton,
              activeSegment === 'past' && styles.tabSwitchButtonActive,
            ]}
            onPress={() => setActiveSegment('past')}
            activeOpacity={0.8}
          >
            <Text
              style={[
                styles.tabSwitchText,
                activeSegment === 'past' && styles.tabSwitchTextActive,
              ]}
            >
              PAST EVENTS
            </Text>
          </TouchableOpacity>
        </View>

        {/* Empty State Illustration & Content */}
        <View style={styles.emptyStateWrapper}>
          <View style={styles.emptyIllustrationCircle}>
            {/* Calendar Mockup */}
            <View style={styles.calendarMockup}>
              <View style={styles.calendarHeader}>
                <View style={styles.calendarRing} />
                <View style={styles.calendarRing} />
                <View style={styles.calendarRing} />
              </View>
              <View style={styles.calendarGrid}>
                {[...Array(12)].map((_, i) => (
                  <View key={i} style={styles.calendarDot} />
                ))}
              </View>
            </View>

            {/* Clock Badge Overlap */}
            <View style={styles.clockBadge}>
              <View style={styles.clockInner}>
                <View style={styles.clockHandHour} />
                <View style={styles.clockHandMinute} />
                <View style={styles.clockCenter} />
              </View>
            </View>
          </View>

          <Text style={styles.emptyTitle}>
            {activeSegment === 'upcoming'
              ? 'No Upcoming Event'
              : 'No Past Events'}
          </Text>
          <Text style={styles.emptySubtitle}>
            Lorem ipsum dolor sit amet, consectetur
          </Text>
        </View>

        {/* Explore Events Button */}
        <View style={styles.bottomButtonWrapper}>
          <TouchableOpacity
            style={styles.exploreButton}
            onPress={onExploreEvents || onBack}
            activeOpacity={0.85}
          >
            <Text style={styles.exploreButtonText}>EXPLORE EVENTS</Text>
            <View style={styles.arrowCircle}>
              <Feather name="arrow-right" size={20} color={colors.textLight} />
            </View>
          </TouchableOpacity>
        </View>
      </View>

      {/* Bottom Tab Bar */}
      <BottomTabBar
        activeTab={activeTab}
        onTabPress={onTabPress}
        onAddPress={onExploreEvents}
      />
    </View>
  );
};

export default EventsScreen;
