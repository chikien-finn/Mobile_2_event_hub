import React from 'react';
import {
  View,
  Text,
  Modal,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {
  FontAwesome,
  Ionicons,
  MaterialCommunityIcons,
} from '@expo/vector-icons';
import colors from '../constants/colors';
import styles from '../styles/shareStyles';

const SHARE_OPTIONS = [
  {
    id: 'copy',
    title: 'Copy Link',
    icon: (props) => <Ionicons name="copy-outline" size={24} color="#747688" {...props} />,
    bg: '#ECECEC',
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp',
    icon: (props) => <FontAwesome name="whatsapp" size={26} color={colors.white} {...props} />,
    bg: '#25D366',
  },
  {
    id: 'facebook',
    title: 'Facebook',
    icon: (props) => <FontAwesome name="facebook" size={24} color={colors.white} {...props} />,
    bg: '#1877F2',
  },
  {
    id: 'messenger',
    title: 'Messenger',
    icon: (props) => <MaterialCommunityIcons name="facebook-messenger" size={26} color={colors.white} {...props} />,
    bg: '#A824FF',
  },
  {
    id: 'twitter',
    title: 'Twitter',
    icon: (props) => <FontAwesome name="twitter" size={24} color={colors.white} {...props} />,
    bg: '#1DA1F2',
  },
  {
    id: 'instagram',
    title: 'Instagram',
    icon: (props) => <FontAwesome name="instagram" size={24} color={colors.white} {...props} />,
    bg: '#E1306C',
  },
  {
    id: 'skype',
    title: 'Skype',
    icon: (props) => <FontAwesome name="skype" size={24} color={colors.white} {...props} />,
    bg: '#00AFF0',
  },
  {
    id: 'massage',
    title: 'Massage',
    icon: (props) => <MaterialCommunityIcons name="message-processing" size={24} color={colors.white} {...props} />,
    bg: '#29D697',
  },
];

const ShareModal = ({ visible, onClose }) => {
  const handleShare = (option) => {
    Alert.alert('Chia sẻ', `Đã chọn chia sẻ qua ${option.title}!`);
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
          <Text style={styles.modalTitle}>Share with friends</Text>

          {/* Grid of 8 options */}
          <View style={styles.gridContainer}>
            {SHARE_OPTIONS.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.shareItem}
                onPress={() => handleShare(item)}
                activeOpacity={0.8}
              >
                <View style={[styles.iconBox, { backgroundColor: item.bg }]}>
                  {item.icon()}
                </View>
                <Text style={styles.shareLabel}>{item.title}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Cancel Button */}
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={onClose}
            activeOpacity={0.8}
          >
            <Text style={styles.cancelButtonText}>CANCEL</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default ShareModal;
