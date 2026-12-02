import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  StatusBar,
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import colors from '../constants/colors';
import styles from '../styles/searchStyles';
import { SEARCH_EVENTS, UPCOMING_EVENTS } from '../constants/mockData';
import FilterModal from '../components/FilterModal';

const SearchScreen = ({ onBack, onEventPress }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filteredEvents = SEARCH_EVENTS.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={onBack}
            activeOpacity={0.7}
          >
            <Feather name="arrow-left" size={24} color={colors.textDark} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Search</Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchBarContainer}>
          <Feather
            name="search"
            size={22}
            color={colors.primary}
            style={styles.searchIcon}
          />
          <View style={styles.searchDivider} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search..."
            placeholderTextColor="#747688"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoFocus={false}
          />
          <TouchableOpacity
            style={styles.filterButton}
            onPress={() => setIsFilterOpen(true)}
            activeOpacity={0.8}
          >
            <MaterialCommunityIcons
              name="filter-variant"
              size={14}
              color={colors.white}
              style={styles.filterIcon}
            />
            <Text style={styles.filterText}>Filters</Text>
          </TouchableOpacity>
        </View>

        {/* Results List */}
        {filteredEvents.map((item) => (
          <TouchableOpacity
            key={item.id}
            style={styles.cardItem}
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
              style={styles.cardThumbnail}
              resizeMode="cover"
            />
            <View style={styles.cardInfo}>
              <Text style={styles.cardDateTime}>{item.timeText}</Text>
              <Text style={styles.cardTitle}>{item.title}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Filter Modal */}
      <FilterModal
        visible={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onApply={(f) => console.log('Filters in search:', f)}
      />
    </View>
  );
};

export default SearchScreen;
