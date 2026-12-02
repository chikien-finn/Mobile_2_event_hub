import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  TextInput,
  ScrollView,
  Image,
} from 'react-native';
import { Feather, Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';
import styles from '../styles/inviteFriendStyles';

const FRIENDS_DATA = [
  {
    id: 'f1',
    name: 'Alex Lee',
    followers: '2k Followers',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    selected: true,
  },
  {
    id: 'f2',
    name: 'Micheal Ulasi',
    followers: '56 Followers',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    selected: false,
  },
  {
    id: 'f3',
    name: 'Cristofer',
    followers: '300 Followers',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    selected: true,
  },
  {
    id: 'f4',
    name: 'David Silbia',
    followers: '5k Followers',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    selected: false,
  },
  {
    id: 'f5',
    name: 'Ashfak Sayem',
    followers: '402 Followers',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    selected: true,
  },
  {
    id: 'f6',
    name: 'Rocks Velkeinjen',
    followers: '893 Followers',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=150&auto=format&fit=crop&q=80',
    selected: false,
  },
  {
    id: 'f7',
    name: 'Roman Kutepov',
    followers: '225 Followers',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    selected: true,
  },
  {
    id: 'f8',
    name: 'Cristofer Nolan',
    followers: '322 Followers',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
    selected: false,
  },
  {
    id: 'f9',
    name: 'Zenifero Bolex',
    followers: '2k Followers',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
    selected: false,
  },
];

const InviteFriendModal = ({ visible, onClose, onInvite }) => {
  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState({
    f1: true,
    f3: true,
    f5: true,
    f7: true,
  });

  const toggleSelect = (id) => {
    setSelectedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const filteredFriends = FRIENDS_DATA.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleInvite = () => {
    if (onInvite) onInvite(selectedIds);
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
          {/* Handle */}
          <View style={styles.dragHandle} />

          {/* Title */}
          <Text style={styles.modalTitle}>Invite Friend</Text>

          {/* Search bar */}
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder="Search"
              placeholderTextColor="#747688"
              value={search}
              onChangeText={setSearch}
            />
            <Feather name="search" size={18} color={colors.primary} style={styles.searchIcon} />
          </View>

          {/* Friends List */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.friendsList}
          >
            {filteredFriends.map((friend) => {
              const isChecked = !!selectedIds[friend.id];
              return (
                <TouchableOpacity
                  key={friend.id}
                  style={styles.friendItem}
                  onPress={() => toggleSelect(friend.id)}
                  activeOpacity={0.8}
                >
                  <View style={styles.friendLeft}>
                    <Image source={{ uri: friend.avatar }} style={styles.avatar} />
                    <View>
                      <Text style={styles.nameText}>{friend.name}</Text>
                      <Text style={styles.followersText}>{friend.followers}</Text>
                    </View>
                  </View>

                  <View
                    style={[
                      styles.checkboxCircle,
                      isChecked && styles.checkboxCircleSelected,
                    ]}
                  >
                    {isChecked ? (
                      <Ionicons name="checkmark" size={15} color={colors.white} />
                    ) : (
                      <Ionicons name="checkmark" size={15} color="#D2D5DC" />
                    )}
                  </View>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {/* Bottom Floating Invite Button */}
          <View style={styles.floatingButtonWrapper}>
            <TouchableOpacity
              style={styles.inviteButton}
              onPress={handleInvite}
              activeOpacity={0.85}
            >
              <Text style={styles.inviteButtonText}>INVITE</Text>
              <View style={styles.arrowCircle}>
                <Feather name="arrow-right" size={20} color={colors.textLight} />
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default InviteFriendModal;
