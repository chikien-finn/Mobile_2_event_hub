import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import colors from '../constants/colors';
import styles from '../styles/eventDetailsStyles';
import { UPCOMING_EVENTS } from '../constants/mockData';
import InviteFriendModal from '../components/InviteFriendModal';
import ShareModal from '../components/ShareModal';

const EventDetailsScreen = ({
  event = UPCOMING_EVENTS[0],
  onBack,
  onBuyTicket,
  onOrganizerPress,
}) => {
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [isFollowing, setIsFollowing] = useState(false);
  const [showFullAbout, setShowFullAbout] = useState(false);
  const [isInviteOpen, setIsInviteOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Banner with top bar */}
        <View style={styles.bannerContainer}>
          <Image
            source={{ uri: event.image }}
            style={styles.bannerImage}
            resizeMode="cover"
          />

          {/* Top Bar Overlay */}
          <View style={styles.topBar}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={onBack}
              activeOpacity={0.7}
            >
              <Feather name="arrow-left" size={24} color={colors.white} />
            </TouchableOpacity>

            <Text style={styles.headerTitle}>Event Details</Text>

            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <TouchableOpacity
                style={[styles.bookmarkButton, { marginRight: 8 }]}
                onPress={() => setIsShareOpen(true)}
                activeOpacity={0.7}
              >
                <Feather name="share-2" size={18} color={colors.white} />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.bookmarkButton}
                onPress={() => setIsBookmarked(!isBookmarked)}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={isBookmarked ? 'bookmark' : 'bookmark-outline'}
                  size={20}
                  color={colors.white}
                />
              </TouchableOpacity>
            </View>
          </View>

          {/* Floating Attendees Card */}
          <View style={styles.attendeesCard}>
            <View style={styles.attendeesLeft}>
              <View style={styles.avatarGroup}>
                {event.avatars.map((av, idx) => (
                  <Image key={idx} source={{ uri: av }} style={styles.avatarImg} />
                ))}
              </View>
              <Text style={styles.goingCountText}>{event.goingCount}</Text>
            </View>

            <TouchableOpacity
              style={styles.inviteButton}
              onPress={() => setIsInviteOpen(true)}
              activeOpacity={0.8}
            >
              <Text style={styles.inviteButtonText}>Invite</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Details Body */}
        <View style={styles.bodyContainer}>
          <Text style={styles.eventTitle}>{event.title}</Text>

          {/* Date & Time Row */}
          <View style={styles.infoRow}>
            <View style={styles.infoIconBox}>
              <MaterialCommunityIcons
                name="calendar-month-outline"
                size={24}
                color={colors.primary}
              />
            </View>
            <View style={styles.infoTextWrapper}>
              <Text style={styles.infoPrimaryText}>{event.dateString}</Text>
              <Text style={styles.infoSecondaryText}>{event.timeString}</Text>
            </View>
          </View>

          {/* Location Row */}
          <View style={styles.infoRow}>
            <View style={styles.infoIconBox}>
              <Ionicons name="location-sharp" size={24} color={colors.primary} />
            </View>
            <View style={styles.infoTextWrapper}>
              <Text style={styles.infoPrimaryText}>{event.locationName}</Text>
              <Text style={styles.infoSecondaryText}>{event.address}</Text>
            </View>
          </View>

          {/* Organizer Row */}
          <View style={styles.infoRow}>
            <TouchableOpacity
              style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}
              onPress={onOrganizerPress}
              activeOpacity={0.8}
            >
              <Image
                source={{ uri: event.organizer.avatar }}
                style={styles.organizerAvatar}
              />
              <View style={styles.infoTextWrapper}>
                <Text style={styles.infoPrimaryText}>{event.organizer.name}</Text>
                <Text style={styles.infoSecondaryText}>{event.organizer.role}</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.followButton,
                isFollowing && { backgroundColor: colors.primary },
              ]}
              onPress={() => setIsFollowing(!isFollowing)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.followButtonText,
                  isFollowing && { color: colors.white },
                ]}
              >
                {isFollowing ? 'Following' : 'Follow'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* About Event */}
          <View style={styles.aboutSection}>
            <Text style={styles.aboutHeading}>About Event</Text>
            <Text style={styles.aboutParagraph}>
              {showFullAbout
                ? event.about
                : `${event.about.substring(0, 115)}... `}
              <Text
                style={styles.readMoreText}
                onPress={() => setShowFullAbout(!showFullAbout)}
              >
                {showFullAbout ? 'Show Less' : 'Read More...'}
              </Text>
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Floating Buy Ticket Button */}
      <View style={styles.bottomButtonWrapper}>
        <TouchableOpacity
          style={styles.buyButton}
          onPress={onBuyTicket || onBack}
          activeOpacity={0.85}
        >
          <Text style={styles.buyButtonText}>BUY TICKET ${event.price}</Text>
          <View style={styles.arrowCircle}>
            <Feather name="arrow-right" size={20} color={colors.textLight} />
          </View>
        </TouchableOpacity>
      </View>

      {/* Invite Friend Modal */}
      <InviteFriendModal
        visible={isInviteOpen}
        onClose={() => setIsInviteOpen(false)}
        onInvite={(selected) => console.log('Invited friends:', selected)}
      />

      {/* Share Modal */}
      <ShareModal
        visible={isShareOpen}
        onClose={() => setIsShareOpen(false)}
      />
    </View>
  );
};

export default EventDetailsScreen;
