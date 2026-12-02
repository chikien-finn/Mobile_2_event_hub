import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Image,
  StatusBar,
} from 'react-native';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import colors from '../constants/colors';
import styles from '../styles/notificationStyles';

const INITIAL_NOTIFICATIONS = [
  {
    id: 'n1',
    user: 'David Silbia',
    action: 'Invite Jo Malone London’s Mother’s',
    time: 'Just now',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    hasActions: true,
  },
  {
    id: 'n2',
    user: 'Adnan Safi',
    action: 'Started following you',
    time: '5 min ago',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    hasActions: false,
  },
  {
    id: 'n3',
    user: 'Joan Baker',
    action: 'Invite A virtual Evening of Smooth Jazz',
    time: '20 min ago',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    hasActions: true,
  },
  {
    id: 'n4',
    user: 'Ronald C. Kinch',
    action: 'Like you events',
    time: '1 hr ago',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    hasActions: false,
  },
  {
    id: 'n5',
    user: 'Clara Tolson',
    action: 'Join your Event Gala Music Festival',
    time: '9 hr ago',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    hasActions: false,
  },
  {
    id: 'n6',
    user: 'Jennifer Fritz',
    action: 'Invite you International Kids Safe',
    time: 'Tue , 5:10 pm',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    hasActions: true,
  },
  {
    id: 'n7',
    user: 'Eric G. Prickett',
    action: 'Started following you',
    time: 'Wed, 3:30 pm',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
    hasActions: false,
  },
];

const NotificationScreen = ({ onBack }) => {
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [itemStatuses, setItemStatuses] = useState({});

  const handleAction = (id, status) => {
    setItemStatuses((prev) => ({
      ...prev,
      [id]: status,
    }));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.white} />
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.backButton} onPress={onBack} activeOpacity={0.7}>
            <Feather name="arrow-left" size={24} color={colors.textDark} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Notification</Text>
          <TouchableOpacity
            style={styles.optionsButton}
            onPress={clearAll}
            activeOpacity={0.7}
          >
            <MaterialCommunityIcons name="dots-vertical" size={24} color={colors.textDark} />
          </TouchableOpacity>
        </View>

        {notifications.length > 0 ? (
          /* Notifications List */
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.notificationList}
          >
            {notifications.map((item) => {
              const status = itemStatuses[item.id];
              return (
                <View key={item.id} style={styles.notificationItem}>
                  <Image source={{ uri: item.avatar }} style={styles.avatar} />
                  <View style={styles.notificationContent}>
                    <View style={styles.topTextRow}>
                      <Text style={styles.messageText}>
                        <Text style={styles.userName}>{item.user} </Text>
                        {item.action}
                      </Text>
                      <Text style={styles.timeText}>{item.time}</Text>
                    </View>

                    {item.hasActions && (
                      status ? (
                        <Text
                          style={[
                            styles.statusText,
                            { color: status === 'accepted' ? colors.primary : '#EB5757' },
                          ]}
                        >
                          {status === 'accepted' ? '✓ Accepted' : '✕ Rejected'}
                        </Text>
                      ) : (
                        <View style={styles.actionButtonsRow}>
                          <TouchableOpacity
                            style={styles.rejectButton}
                            onPress={() => handleAction(item.id, 'rejected')}
                            activeOpacity={0.8}
                          >
                            <Text style={styles.rejectButtonText}>Reject</Text>
                          </TouchableOpacity>

                          <TouchableOpacity
                            style={styles.acceptButton}
                            onPress={() => handleAction(item.id, 'accepted')}
                            activeOpacity={0.85}
                          >
                            <Text style={styles.acceptButtonText}>Accept</Text>
                          </TouchableOpacity>
                        </View>
                      )
                    )}
                  </View>
                </View>
              );
            })}
          </ScrollView>
        ) : (
          /* Empty State Illustration */
          <View style={styles.emptyWrapper}>
            <View style={styles.bellIllustrationWrapper}>
              <View style={styles.bellBody}>
                <View style={styles.bellFaceEyes}>
                  <View style={styles.bellEye} />
                  <View style={styles.bellEye} />
                </View>
                <View style={styles.bellSmile} />
              </View>
              <View style={styles.badgeCircle}>
                <Text style={styles.badgeText}>0</Text>
              </View>
            </View>

            <Text style={styles.emptyTitle}>No Notifications!</Text>
            <Text style={styles.emptySubtitle}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor
            </Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default NotificationScreen;
