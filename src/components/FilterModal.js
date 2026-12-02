import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Feather, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import colors from '../constants/colors';
import styles from '../styles/filterStyles';

const FILTER_CATEGORIES = [
  { id: 'sports', name: 'Sports', icon: 'basketball' },
  { id: 'music', name: 'Music', icon: 'music-note' },
  { id: 'art', name: 'Art', icon: 'palette' },
  { id: 'food', name: 'Food', icon: 'silverware-fork-knife' },
];

const DATE_OPTIONS = ['Today', 'Tomorrow', 'This week'];

const FilterModal = ({ visible, onClose, onApply }) => {
  const [selectedCategory, setSelectedCategory] = useState('sports');
  const [selectedDate, setSelectedDate] = useState('Tomorrow');
  const [location, setLocation] = useState('New York, USA');

  const handleReset = () => {
    setSelectedCategory('sports');
    setSelectedDate('Tomorrow');
  };

  const handleApply = () => {
    if (onApply) {
      onApply({ selectedCategory, selectedDate, location });
    }
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {/* Drag Handle Bar */}
          <View style={styles.dragHandle} />

          <ScrollView showsVerticalScrollIndicator={false}>
            {/* Title */}
            <Text style={styles.modalTitle}>Filter</Text>

            {/* Categories Row */}
            <View style={styles.categoriesRow}>
              {FILTER_CATEGORIES.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                return (
                  <TouchableOpacity
                    key={cat.id}
                    style={styles.categoryItem}
                    onPress={() => setSelectedCategory(cat.id)}
                    activeOpacity={0.8}
                  >
                    <View
                      style={[
                        styles.categoryCircle,
                        isSelected && styles.categoryCircleActive,
                      ]}
                    >
                      <MaterialCommunityIcons
                        name={cat.icon}
                        size={24}
                        color={isSelected ? colors.white : '#807A7A'}
                      />
                    </View>
                    <Text
                      style={[
                        styles.categoryLabel,
                        isSelected && styles.categoryLabelActive,
                      ]}
                    >
                      {cat.name}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Time & Date Section */}
            <Text style={styles.sectionTitle}>Time & Date</Text>
            <View style={styles.datePillsRow}>
              {DATE_OPTIONS.map((item) => {
                const isSelected = selectedDate === item;
                return (
                  <TouchableOpacity
                    key={item}
                    style={[
                      styles.datePill,
                      isSelected && styles.datePillActive,
                    ]}
                    onPress={() => setSelectedDate(item)}
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[
                        styles.datePillText,
                        isSelected && styles.datePillTextActive,
                      ]}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

            {/* Choose from calendar button */}
            <TouchableOpacity style={styles.calendarButton} activeOpacity={0.8}>
              <View style={styles.calendarButtonLeft}>
                <MaterialCommunityIcons
                  name="calendar-month"
                  size={22}
                  color={colors.primary}
                  style={styles.calendarIcon}
                />
                <Text style={styles.calendarText}>Choose from calender</Text>
              </View>
              <Feather name="chevron-right" size={18} color="#747688" />
            </TouchableOpacity>

            {/* Location Section */}
            <Text style={styles.sectionTitle}>Location</Text>
            <TouchableOpacity style={styles.locationBox} activeOpacity={0.8}>
              <View style={styles.locationBoxLeft}>
                <View style={styles.locationIconBox}>
                  <Ionicons name="location" size={20} color={colors.primary} />
                </View>
                <Text style={styles.locationText}>{location}</Text>
              </View>
              <Feather name="chevron-right" size={18} color="#747688" />
            </TouchableOpacity>

            {/* Select Price Range */}
            <View style={styles.priceHeaderRow}>
              <Text style={styles.sectionTitle}>Select price range</Text>
              <Text style={styles.priceValueText}>$20-$120</Text>
            </View>

            <View style={styles.sliderContainer}>
              {/* Histogram bars representation */}
              <View style={styles.histogramRow}>
                {[14, 20, 26, 16, 22, 28, 18, 12, 24, 30, 22, 16, 25, 18].map((h, i) => (
                  <View
                    key={i}
                    style={[
                      styles.histogramBar,
                      { height: h },
                      i >= 3 && i <= 10 && styles.histogramBarActive,
                    ]}
                  />
                ))}
              </View>

              {/* Slider Track with Knobs */}
              <View style={styles.sliderTrackWrapper}>
                <View style={styles.sliderTrackBg} />
                <View style={styles.sliderTrackActive} />

                {/* Left Thumb */}
                <View style={[styles.sliderThumb, { left: '16%' }]}>
                  <Feather name="code" size={12} color={colors.primary} style={{ transform: [{ rotate: '90deg' }] }} />
                </View>

                {/* Right Thumb */}
                <View style={[styles.sliderThumb, { right: '21%' }]}>
                  <Feather name="code" size={12} color={colors.primary} style={{ transform: [{ rotate: '90deg' }] }} />
                </View>
              </View>
            </View>

            {/* Action Buttons: RESET & APPLY */}
            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={styles.resetButton}
                onPress={handleReset}
                activeOpacity={0.8}
              >
                <Text style={styles.resetButtonText}>RESET</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.applyButton}
                onPress={handleApply}
                activeOpacity={0.85}
              >
                <Text style={styles.applyButtonText}>APPLY</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

export default FilterModal;
