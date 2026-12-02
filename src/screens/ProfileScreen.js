import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import colors from '../constants/colors';
import styles from '../styles/profileStyles';

const INTERESTS = [
  { id: '1', title: 'Games Online', color: '#5669FF' },
  { id: '2', title: 'Concert', color: '#EB5757' },
  { id: '3', title: 'Music', color: '#F59762' },
  { id: '4', title: 'Art', color: '#7F56D9' },
  { id: '5', title: 'Movie', color: '#29D697' },
  { id: '6', title: 'Others', color: '#2CD8F9' },
];

const ProfileScreen = ({ onBack, onEditProfile }) => {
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
          <Text style={styles.headerTitle}>Profile</Text>
        </View>

        {/* Profile Card / Header */}
        <View style={styles.profileHeader}>
          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80',
            }}
            style={styles.avatar}
          />
          <Text style={styles.userName}>Ashfak Sayem</Text>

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

          {/* Edit Profile Button */}
          <TouchableOpacity
            style={styles.editProfileButton}
            onPress={onEditProfile}
            activeOpacity={0.8}
          >
            <Feather name="edit" size={18} color={colors.primary} style={styles.editIcon} />
            <Text style={styles.editProfileText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* About Me Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About Me</Text>
          <Text style={styles.aboutText}>
            {showFullAbout
              ? 'Enjoy your favorite dishe and a lovely your friends and family and have a great time. Food from local food trucks will be available for purchase. Experience unforgettable community moments.'
              : 'Enjoy your favorite dishe and a lovely your friends and family and have a great time. Food from local food trucks will be available for purchase. '}
            <Text
              style={styles.readMoreText}
              onPress={() => setShowFullAbout(!showFullAbout)}
            >
              {showFullAbout ? 'Read Less ▴' : 'Read More ▾'}
            </Text>
          </Text>
        </View>

        {/* Interest Section */}
        <View style={styles.section}>
          <View style={styles.interestHeaderRow}>
            <Text style={styles.sectionTitle}>Interest</Text>
            <TouchableOpacity style={styles.changeButton} activeOpacity={0.8}>
              <Feather name="edit-2" size={12} color={colors.primary} style={styles.changeIcon} />
              <Text style={styles.changeText}>CHANGE</Text>
            </TouchableOpacity>
          </View>

          {/* Tag Pills */}
          <View style={styles.tagsWrapper}>
            {INTERESTS.map((tag) => (
              <View
                key={tag.id}
                style={[styles.tagPill, { backgroundColor: tag.color }]}
              >
                <Text style={styles.tagText}>{tag.title}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

export default ProfileScreen;
