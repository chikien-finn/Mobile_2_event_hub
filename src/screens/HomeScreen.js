import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  StatusBar,
} from 'react-native';
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import colors from '../constants/colors';
import styles from '../styles/homeStyles';
import { CATEGORIES, UPCOMING_EVENTS } from '../constants/mockData';
import BottomTabBar from '../components/BottomTabBar';
import DrawerMenu from '../components/DrawerMenu';
import FilterModal from '../components/FilterModal';
import InviteFriendModal from '../components/InviteFriendModal';

const HomeScreen = ({
  onSearchPress,
  onEventPress,
  onTabPress,
  onSignOut,
  onNotificationPress,
  onProfilePress,
  activeTab = 'explore',
}) => {
  const [selectedCategory, setSelectedCategory] = useState('sports');
  const [bookmarkedEvents, setBookmarkedEvents] = useState({});
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isInviteOpen, setIsInviteOpen] = useState(false);

  const toggleBookmark = (id) => {
    setBookmarkedEvents((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#4A43EC" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Blue Curved Header */}
        <View style={styles.headerCurve}>
          {/* Top Bar */}
          <View style={styles.headerTopRow}>
            <TouchableOpacity
              style={styles.menuButton}
              onPress={() => setIsDrawerOpen(true)}
              activeOpacity={0.7}
            >
              <Feather name="menu" size={24} color={colors.white} />
            </TouchableOpacity>

            <View style={styles.locationContainer}>
              <View style={styles.locationHeaderRow}>
                <Text style={styles.locationLabel}>Current Location</Text>
                <Feather name="chevron-down" size={14} color="rgba(255,255,255,0.7)" />
              </View>
              <Text style={styles.locationValue}>New York, USA</Text>
            </View>

            <TouchableOpacity
              style={styles.notificationButton}
              onPress={onNotificationPress}
              activeOpacity={0.7}
            >
              <Ionicons name="notifications-outline" size={20} color={colors.white} />
              <View style={styles.notificationBadge} />
            </TouchableOpacity>
          </View>

          {/* Search Row */}
          <View style={styles.searchRow}>
            <TouchableOpacity
              style={styles.searchInputWrapper}
              onPress={onSearchPress}
              activeOpacity={0.85}
            >
              <Feather name="search" size={20} color={colors.white} style={styles.searchIcon} />
              <View style={styles.searchDivider} />
              <Text style={styles.searchPlaceholder}>Search...</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.filterButton}
              onPress={() => setIsFilterOpen(true)}
              activeOpacity={0.8}
            >
              <MaterialCommunityIcons
                name="filter-variant"
                size={16}
                color={colors.white}
                style={styles.filterIcon}
              />
              <Text style={styles.filterText}>Filters</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Categories Horizontal Scroll */}
        <View style={styles.categoriesContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <TouchableOpacity
                  key={cat.id}
                  style={[
                    styles.categoryPill,
                    { backgroundColor: cat.color },
                  ]}
                  onPress={() => setSelectedCategory(cat.id)}
                  activeOpacity={0.8}
                >
                  <MaterialCommunityIcons
                    name={cat.icon}
                    size={18}
                    color={colors.white}
                    style={styles.categoryIcon}
                  />
                  <Text style={styles.categoryText}>{cat.name}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* Upcoming Events Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Upcoming Events</Text>
          <TouchableOpacity style={styles.seeAllRow} onPress={onSearchPress}>
            <Text style={styles.seeAllText}>See All</Text>
            <Feather name="play" size={10} color={colors.textGray} />
          </TouchableOpacity>
        </View>

        {/* Horizontal Event Cards */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.cardsList}
        >
          {UPCOMING_EVENTS.map((event) => (
            <TouchableOpacity
              key={event.id}
              style={styles.eventCard}
              onPress={() => onEventPress && onEventPress(event)}
              activeOpacity={0.9}
            >
              <View style={styles.cardImageContainer}>
                <Image
                  source={{ uri: event.image }}
                  style={styles.cardImage}
                  resizeMode="cover"
                />
                {/* Date Badge */}
                <View style={styles.dateBadge}>
                  <Text style={styles.dateBadgeDay}>{event.dateBadge}</Text>
                  <Text style={styles.dateBadgeMonth}>{event.monthBadge}</Text>
                </View>
                {/* Bookmark Icon */}
                <TouchableOpacity
                  style={styles.bookmarkButton}
                  onPress={() => toggleBookmark(event.id)}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name={bookmarkedEvents[event.id] ? 'bookmark' : 'bookmark-outline'}
                    size={18}
                    color="#EB5757"
                  />
                </TouchableOpacity>
              </View>

              <Text style={styles.cardTitle} numberOfLines={1}>
                {event.title}
              </Text>

              {/* Avatars */}
              <View style={styles.avatarsRow}>
                <View style={styles.avatarGroup}>
                  {event.avatars.map((av, idx) => (
                    <Image
                      key={idx}
                      source={{ uri: av }}
                      style={styles.avatarImg}
                    />
                  ))}
                </View>
                <Text style={styles.avatarCountText}>{event.goingCount}</Text>
              </View>

              {/* Location */}
              <View style={styles.locationRow}>
                <Ionicons name="location-sharp" size={14} color="#747688" />
                <Text style={styles.locationText} numberOfLines={1}>
                  {event.address}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Promo Invite Banner */}
        <View style={styles.promoBanner}>
          <View style={styles.promoLeft}>
            <Text style={styles.promoTitle}>Invite your friends</Text>
            <Text style={styles.promoSub}>Get $20 for ticket</Text>
            <TouchableOpacity
              style={styles.inviteButton}
              onPress={() => setIsInviteOpen(true)}
              activeOpacity={0.8}
            >
              <Text style={styles.inviteButtonText}>INVITE</Text>
            </TouchableOpacity>
          </View>
          <MaterialCommunityIcons
            name="gift-outline"
            size={72}
            color="#5669FF"
            style={{ opacity: 0.8 }}
          />
        </View>

        {/* Nearby You Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Nearby You</Text>
          <TouchableOpacity style={styles.seeAllRow} onPress={onSearchPress}>
            <Text style={styles.seeAllText}>See All</Text>
            <Feather name="play" size={10} color={colors.textGray} />
          </TouchableOpacity>
        </View>

        {/* Nearby horizontal list */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.cardsList}
        >
          {UPCOMING_EVENTS.slice().reverse().map((event) => (
            <TouchableOpacity
              key={`nearby-${event.id}`}
              style={styles.eventCard}
              onPress={() => onEventPress && onEventPress(event)}
              activeOpacity={0.9}
            >
              <View style={styles.cardImageContainer}>
                <Image
                  source={{ uri: event.image }}
                  style={styles.cardImage}
                  resizeMode="cover"
                />
                <View style={styles.dateBadge}>
                  <Text style={styles.dateBadgeDay}>{event.dateBadge}</Text>
                  <Text style={styles.dateBadgeMonth}>{event.monthBadge}</Text>
                </View>
              </View>
              <Text style={styles.cardTitle} numberOfLines={1}>
                {event.title}
              </Text>
              <View style={styles.locationRow}>
                <Ionicons name="location-sharp" size={14} color="#747688" />
                <Text style={styles.locationText} numberOfLines={1}>
                  {event.address}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </ScrollView>

      {/* Bottom Tab Bar */}
      <BottomTabBar
        activeTab={activeTab}
        onTabPress={onTabPress}
        onAddPress={onSearchPress}
      />

      {/* Drawer Menu Modal */}
      <DrawerMenu
        visible={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onSignOut={onSignOut}
        onProfilePress={onProfilePress}
      />

      {/* Filter Modal */}
      <FilterModal
        visible={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onApply={(filterData) => {
          console.log('Filter applied:', filterData);
        }}
      />

      {/* Invite Friend Modal */}
      <InviteFriendModal
        visible={isInviteOpen}
        onClose={() => setIsInviteOpen(false)}
        onInvite={(selected) => console.log('Invited:', selected)}
      />
    </View>
  );
};

export default HomeScreen;
