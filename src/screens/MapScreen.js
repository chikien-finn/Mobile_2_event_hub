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
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import colors from '../constants/colors';
import styles from '../styles/mapStyles';
import { CATEGORIES, MAP_MARKERS, UPCOMING_EVENTS } from '../constants/mockData';
import BottomTabBar from '../components/BottomTabBar';
import FilterModal from '../components/FilterModal';

const MapScreen = ({ onBack, onEventPress, onTabPress, activeTab = 'map' }) => {
  const [selectedCategory, setSelectedCategory] = useState('food');
  const [selectedEvent, setSelectedEvent] = useState(UPCOMING_EVENTS[1]);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />

      {/* Stylized Map Canvas / Grid Simulator */}
      <View style={styles.mapBackground}>
        {/* Road Grid lines simulating city map */}
        <View style={[styles.mapGridLine, { top: '25%', left: 0, right: 0, height: 16, backgroundColor: '#FFFFFF' }]} />
        <View style={[styles.mapGridLine, { top: '52%', left: 0, right: 0, height: 24, backgroundColor: '#FFFFFF' }]} />
        <View style={[styles.mapGridLine, { top: '75%', left: 0, right: 0, height: 14, backgroundColor: '#FFFFFF' }]} />
        <View style={[styles.mapGridLine, { left: '30%', top: 0, bottom: 0, width: 20, backgroundColor: '#FFFFFF' }]} />
        <View style={[styles.mapGridLine, { left: '72%', top: 0, bottom: 0, width: 14, backgroundColor: '#FFFFFF' }]} />
        <View style={[styles.mapGridLine, { top: '40%', left: '10%', right: '15%', height: 10, backgroundColor: '#FFFFFF', transform: [{ rotate: '25deg' }] }]} />

        {/* Street / Area Labels */}
        <Text style={[styles.streetLabel, { top: '40%', right: '18%' }]}>
          NORTHEAST{'\n'}BELLEVUE
        </Text>
        <Text style={[styles.streetLabel, { top: '46%', right: '28%', transform: [{ rotate: '25deg' }] }]}>
          Northup Way
        </Text>
        <Text style={[styles.streetLabel, { bottom: '38%', left: '38%' }]}>
          NE 8th St
        </Text>
        <Text style={[styles.streetLabel, { top: '50%', left: '22%', transform: [{ rotate: '-90deg' }] }]}>
          164th Ave NE
        </Text>

        {/* Map Pin Markers */}
        {MAP_MARKERS.map((marker) => (
          <TouchableOpacity
            key={marker.id}
            style={[styles.markerContainer, { top: marker.top, left: marker.left }]}
            onPress={() => setSelectedEvent(marker.type === 'music' ? UPCOMING_EVENTS[0] : UPCOMING_EVENTS[1])}
            activeOpacity={0.8}
          >
            <View style={[styles.markerBubble, { backgroundColor: marker.color }]}>
              <MaterialCommunityIcons name={marker.icon} size={20} color={colors.white} />
            </View>
            <View style={[styles.markerTail, { borderTopColor: marker.color }]} />
          </TouchableOpacity>
        ))}
      </View>

      {/* Top Floating Header & Filter Bar */}
      <View style={styles.topFloatingContainer}>
        {/* Search Row */}
        <View style={styles.searchRow}>
          <View style={styles.searchInputBox}>
            <TouchableOpacity onPress={onBack} style={styles.backArrow}>
              <Feather name="arrow-left" size={22} color={colors.textDark} />
            </TouchableOpacity>
            <TextInput
              style={styles.searchInput}
              placeholder="Find for food or restaurant..."
              placeholderTextColor="#747688"
            />
          </View>

          <TouchableOpacity style={styles.gpsButton} activeOpacity={0.8}>
            <Ionicons name="locate" size={22} color={colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Horizontal Floating Categories */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryPill,
                  isSelected && styles.categoryPillActive,
                ]}
                onPress={() => setSelectedCategory(cat.id)}
                activeOpacity={0.8}
              >
                <MaterialCommunityIcons
                  name={cat.icon}
                  size={18}
                  color={cat.color}
                  style={styles.categoryIcon}
                />
                <Text
                  style={[
                    styles.categoryText,
                    isSelected && { color: cat.color, fontWeight: '700' },
                  ]}
                >
                  {cat.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Floating Layer / Filter Button */}
      <TouchableOpacity
        style={styles.layerButton}
        onPress={() => setIsFilterOpen(true)}
        activeOpacity={0.85}
      >
        <MaterialCommunityIcons name="layers-outline" size={22} color={colors.white} />
      </TouchableOpacity>

      {/* Bottom Event Preview Card */}
      <View style={styles.bottomCardContainer}>
        <TouchableOpacity
          style={styles.eventCard}
          onPress={() => onEventPress && onEventPress(selectedEvent)}
          activeOpacity={0.9}
        >
          <Image
            source={{ uri: selectedEvent.image }}
            style={styles.cardThumb}
            resizeMode="cover"
          />
          <View style={styles.cardBody}>
            <View style={styles.cardTopRow}>
              <Text style={styles.cardDate}>{selectedEvent.dateString}</Text>
              <TouchableOpacity style={styles.cardBookmark}>
                <Ionicons name="bookmark" size={16} color="#EB5757" />
              </TouchableOpacity>
            </View>

            <Text style={styles.cardTitle} numberOfLines={2}>
              {selectedEvent.title}
            </Text>

            <View style={styles.locationRow}>
              <Ionicons name="location-sharp" size={13} color="#747688" />
              <Text style={styles.locationText} numberOfLines={1}>
                {selectedEvent.address}
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      </View>

      {/* Bottom Tab Bar */}
      <View style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
        <BottomTabBar
          activeTab={activeTab}
          onTabPress={onTabPress}
          onAddPress={onBack}
        />
      </View>

      {/* Filter Modal */}
      <FilterModal
        visible={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        onApply={(f) => console.log('Filters in map:', f)}
      />
    </View>
  );
};

export default MapScreen;
