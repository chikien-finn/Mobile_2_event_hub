import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { MaterialCommunityIcons, Feather, Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const scale = SCREEN_WIDTH / 375;

const BottomTabBar = ({ activeTab = 'explore', onTabPress, onAddPress }) => {
  return (
    <View style={styles.container}>
      {/* Explore Tab */}
      <TouchableOpacity
        style={styles.tabItem}
        onPress={() => onTabPress && onTabPress('explore')}
        activeOpacity={0.7}
      >
        <MaterialCommunityIcons
          name="compass"
          size={24 * scale}
          color={activeTab === 'explore' ? colors.primary : '#B0B2C0'}
        />
        <Text
          style={[
            styles.tabText,
            activeTab === 'explore' && styles.tabTextActive,
          ]}
        >
          Explore
        </Text>
      </TouchableOpacity>

      {/* Events Tab */}
      <TouchableOpacity
        style={styles.tabItem}
        onPress={() => onTabPress && onTabPress('events')}
        activeOpacity={0.7}
      >
        <MaterialCommunityIcons
          name="calendar-month-outline"
          size={24 * scale}
          color={activeTab === 'events' ? colors.primary : '#B0B2C0'}
        />
        <Text
          style={[
            styles.tabText,
            activeTab === 'events' && styles.tabTextActive,
          ]}
        >
          Events
        </Text>
      </TouchableOpacity>

      {/* Center Floating Plus Button */}
      <View style={styles.centerButtonContainer}>
        <TouchableOpacity
          style={styles.centerButton}
          onPress={onAddPress || (() => onTabPress && onTabPress('explore'))}
          activeOpacity={0.85}
        >
          <Feather name="plus" size={26 * scale} color={colors.white} />
        </TouchableOpacity>
      </View>

      {/* Map Tab */}
      <TouchableOpacity
        style={styles.tabItem}
        onPress={() => onTabPress && onTabPress('map')}
        activeOpacity={0.7}
      >
        <Ionicons
          name="location-sharp"
          size={22 * scale}
          color={activeTab === 'map' ? colors.primary : '#B0B2C0'}
        />
        <Text
          style={[
            styles.tabText,
            activeTab === 'map' && styles.tabTextActive,
          ]}
        >
          Map
        </Text>
      </TouchableOpacity>

      {/* Profile Tab */}
      <TouchableOpacity
        style={styles.tabItem}
        onPress={() => onTabPress && onTabPress('profile')}
        activeOpacity={0.7}
      >
        <MaterialCommunityIcons
          name="account-outline"
          size={24 * scale}
          color={activeTab === 'profile' ? colors.primary : '#B0B2C0'}
        />
        <Text
          style={[
            styles.tabText,
            activeTab === 'profile' && styles.tabTextActive,
          ]}
        >
          Profile
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    height: 70 * scale,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    position: 'relative',
    paddingBottom: 6,
  },
  tabItem: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  tabText: {
    fontSize: 11,
    color: '#B0B2C0',
    marginTop: 4,
    fontWeight: '500',
  },
  tabTextActive: {
    color: colors.primary,
    fontWeight: '600',
  },
  centerButtonContainer: {
    position: 'relative',
    top: -18 * scale,
    width: 60 * scale,
    alignItems: 'center',
  },
  centerButton: {
    width: 52 * scale,
    height: 52 * scale,
    borderRadius: 26 * scale,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
  },
});

export default BottomTabBar;
