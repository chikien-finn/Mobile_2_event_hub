import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import colors from '../constants/colors';
import styles from '../styles/drawerStyles';

const MENU_ITEMS = [
  { id: 'profile', title: 'My Profile', icon: 'user' },
  { id: 'massage', title: 'Massage', icon: 'message-square', badge: '3' },
  { id: 'calender', title: 'Calender', icon: 'calendar' },
  { id: 'bookmark', title: 'Bookmark', icon: 'bookmark' },
  { id: 'contact', title: 'Contact Us', icon: 'mail' },
  { id: 'settings', title: 'Settings', icon: 'settings' },
  { id: 'help', title: 'Helps & FAQs', icon: 'help-circle' },
  { id: 'signout', title: 'Sign Out', icon: 'log-out' },
];

const DrawerMenu = ({ visible, onClose, onMenuItemPress, onSignOut, onProfilePress }) => {
  const handleItemPress = (item) => {
    if (item.id === 'signout') {
      onClose();
      if (onSignOut) onSignOut();
    } else if (item.id === 'profile') {
      onClose();
      if (onProfilePress) onProfilePress();
    } else {
      if (onMenuItemPress) onMenuItemPress(item);
      onClose();
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        {/* Drawer Panel */}
        <View style={styles.drawerContainer}>
          <ScrollView showsVerticalScrollIndicator={false}>
            {/* User Profile */}
            <TouchableOpacity
              style={styles.profileSection}
              onPress={() => {
                onClose();
                if (onProfilePress) onProfilePress();
              }}
              activeOpacity={0.8}
            >
              <Image
                source={{
                  uri: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
                }}
                style={styles.avatar}
              />
              <Text style={styles.userName}>Ashfak Sayem</Text>
            </TouchableOpacity>

            {/* Menu List */}
            <View style={styles.menuList}>
              {MENU_ITEMS.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.menuItem}
                  onPress={() => handleItemPress(item)}
                  activeOpacity={0.7}
                >
                  <Feather
                    name={item.icon}
                    size={22}
                    color={colors.textDark}
                    style={styles.menuIcon}
                  />
                  <Text style={styles.menuTitle}>{item.title}</Text>
                  {item.badge && (
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>{item.badge}</Text>
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>

          {/* Upgrade Pro Button */}
          <TouchableOpacity style={styles.upgradeButton} activeOpacity={0.8}>
            <MaterialCommunityIcons
              name="crown"
              size={20}
              color="#00F8FF"
              style={styles.upgradeIcon}
            />
            <Text style={styles.upgradeText}>Upgrade Pro</Text>
          </TouchableOpacity>
        </View>

        {/* Backdrop Touchable to close */}
        <TouchableOpacity
          style={styles.backdropTouch}
          onPress={onClose}
          activeOpacity={1}
        />
      </View>
    </Modal>
  );
};

export default DrawerMenu;
