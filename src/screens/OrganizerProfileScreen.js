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
import styles from '../styles/organizerProfileStyles';
import { SEARCH_EVENTS, UPCOMING_EVENTS } from '../constants/mockData';

const REVIEWS = [
  {
    id: 'r1',
    name: 'Rocks Velkeinjen',
    date: '10 Feb',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=80',
    rating: 4,
    comment:
      'Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you.',
  },
  {
    id: 'r2',
    name: 'Angelina Zolly',
    date: '10 Feb',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&auto=format&fit=crop&q=80',
    rating: 5,
    comment:
      'Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you.',
  },
  {
    id: 'r3',
    name: 'Zenifero Bolex',
    date: '10 Feb',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=120&auto=format&fit=crop&q=80',
    rating: 4,
    comment:
      'Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you.',
  },
];

const OrganizerProfileScreen = ({ onBack, onEventPress }) => {
  const [activeTab, setActiveTab] = useState('ABOUT');
  const [isFollowing, setIsFollowing] = useState(false);
  const [showFullAbout, setShowFullAbout] = useState(false);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.backButton} onPress={onBack} activeOpacity={0.7}>
            <Feather name="arrow-left" size={24} color={colors.textDark} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.optionsButton} activeOpacity={0.7}>
            <MaterialCommunityIcons name="dots-vertical" size={24} color={colors.textDark} />
          </TouchableOpacity>
        </View>

        {/* Profile Card */}
        <View style={styles.profileHeader}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
            }}
            style={styles.avatar}
          />
          <Text style={styles.userName}>David Silbia</Text>

          {/* Stats: Following / Followers */}
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>350</Text>
              <Text style={styles.statLabel}>Following</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>346</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </View>
          </View>

          {/* Follow & Messages Buttons */}
          <View style={styles.actionButtonsRow}>
            <TouchableOpacity
              style={[
                styles.followButton,
                isFollowing && styles.followButtonFollowing,
              ]}
              onPress={() => setIsFollowing(!isFollowing)}
              activeOpacity={0.8}
            >
              <Feather
                name={isFollowing ? 'check' : 'user-plus'}
                size={18}
                color={isFollowing ? colors.primary : colors.white}
              />
              <Text
                style={[
                  styles.followButtonText,
                  isFollowing && styles.followButtonTextFollowing,
                ]}
              >
                {isFollowing ? 'Following' : 'Follow'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.messagesButton} activeOpacity={0.8}>
              <Feather name="message-circle" size={18} color={colors.primary} />
              <Text style={styles.messagesButtonText}>Messages</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Tabs: ABOUT / EVENT / REVIEWS */}
        <View style={styles.tabsContainer}>
          {['ABOUT', 'EVENT', 'REVIEWS'].map((tab) => (
            <TouchableOpacity
              key={tab}
              style={styles.tabItem}
              onPress={() => setActiveTab(tab)}
              activeOpacity={0.8}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab && styles.tabTextActive,
                ]}
              >
                {tab}
              </Text>
              {activeTab === tab && <View style={styles.tabActiveIndicator} />}
            </TouchableOpacity>
          ))}
        </View>

        {/* Tab Content: ABOUT */}
        {activeTab === 'ABOUT' && (
          <View>
            <Text style={styles.aboutText}>
              {showFullAbout
                ? 'Enjoy your favorite dishe and a lovely your friends and family and have a great time. Food from local food trucks will be available for purchase. Experience unforgettable community moments with top international performers and delicious street food.'
                : 'Enjoy your favorite dishe and a lovely your friends and family and have a great time. Food from local food trucks will be available for purchase. '}
              <Text
                style={styles.readMoreText}
                onPress={() => setShowFullAbout(!showFullAbout)}
              >
                {showFullAbout ? 'Show Less' : 'Read More'}
              </Text>
            </Text>
          </View>
        )}

        {/* Tab Content: EVENT */}
        {activeTab === 'EVENT' && (
          <View>
            {SEARCH_EVENTS.slice(0, 3).map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.eventCard}
                onPress={() =>
                  onEventPress &&
                  onEventPress({
                    ...UPCOMING_EVENTS[0],
                    id: item.id,
                    title: item.title,
                    image: item.image,
                  })
                }
                activeOpacity={0.85}
              >
                <Image
                  source={{ uri: item.image }}
                  style={styles.eventThumb}
                  resizeMode="cover"
                />
                <View style={styles.eventInfo}>
                  <Text style={styles.eventDate}>{item.timeText}</Text>
                  <Text style={styles.eventTitle}>{item.title}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Tab Content: REVIEWS */}
        {activeTab === 'REVIEWS' && (
          <View>
            {REVIEWS.map((rev) => (
              <View key={rev.id} style={styles.reviewItem}>
                <View style={styles.reviewHeader}>
                  <View style={styles.reviewUserRow}>
                    <Image source={{ uri: rev.avatar }} style={styles.reviewAvatar} />
                    <Text style={styles.reviewUserName}>{rev.name}</Text>
                  </View>
                  <Text style={styles.reviewDate}>{rev.date}</Text>
                </View>

                {/* Stars */}
                <View style={styles.starsRow}>
                  {[...Array(5)].map((_, i) => (
                    <Ionicons
                      key={i}
                      name="star"
                      size={16}
                      color={i < rev.rating ? '#F59762' : '#E0E0E0'}
                      style={styles.starIcon}
                    />
                  ))}
                </View>

                <Text style={styles.reviewComment}>{rev.comment}</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default OrganizerProfileScreen;
