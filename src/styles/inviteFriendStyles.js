import { StyleSheet, Dimensions } from 'react-native';
import colors from '../constants/colors';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const scale = SCREEN_WIDTH / 375;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(5, 5, 20, 0.65)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 36 * scale,
    borderTopRightRadius: 36 * scale,
    paddingTop: 12 * scale,
    paddingHorizontal: 24 * scale,
    paddingBottom: 24 * scale,
    height: SCREEN_HEIGHT * 0.82,
    position: 'relative',
  },
  dragHandle: {
    width: 32 * scale,
    height: 4 * scale,
    borderRadius: 2 * scale,
    backgroundColor: '#D2D3D8',
    alignSelf: 'center',
    marginBottom: 16 * scale,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.textDark,
    marginBottom: 16 * scale,
  },
  // Search bar
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ECECEC',
    borderRadius: 24 * scale,
    paddingHorizontal: 16 * scale,
    height: 44 * scale,
    marginBottom: 18 * scale,
    backgroundColor: colors.white,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: colors.textDark,
  },
  searchIcon: {
    marginLeft: 8,
  },
  // Friends List
  friendsList: {
    paddingBottom: 80 * scale,
  },
  friendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10 * scale,
  },
  friendLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 48 * scale,
    height: 48 * scale,
    borderRadius: 24 * scale,
    marginRight: 14 * scale,
  },
  nameText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.textDark,
    marginBottom: 3,
  },
  followersText: {
    fontSize: 13,
    color: colors.textGray,
  },
  checkboxCircle: {
    width: 24 * scale,
    height: 24 * scale,
    borderRadius: 12 * scale,
    borderWidth: 1.5,
    borderColor: '#D2D5DC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxCircleSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  // Floating Bottom Button
  floatingButtonWrapper: {
    position: 'absolute',
    bottom: 20 * scale,
    left: 24 * scale,
    right: 24 * scale,
  },
  inviteButton: {
    backgroundColor: colors.primary,
    borderRadius: 15 * scale,
    paddingVertical: 18 * scale,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 15,
    elevation: 6,
  },
  inviteButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.textLight,
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  arrowCircle: {
    position: 'absolute',
    right: 16,
    width: 36 * scale,
    height: 36 * scale,
    borderRadius: 18 * scale,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default styles;
