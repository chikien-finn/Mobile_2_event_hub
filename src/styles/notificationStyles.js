import { StyleSheet, Dimensions } from 'react-native';
import colors from '../constants/colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const scale = SCREEN_WIDTH / 375;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24 * scale,
  },
  // Header
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 44 * scale,
    paddingBottom: 16 * scale,
  },
  backButton: {
    width: 36 * scale,
    height: 36 * scale,
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.textDark,
  },
  optionsButton: {
    width: 36 * scale,
    height: 36 * scale,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Notification List Item
  notificationList: {
    paddingBottom: 24 * scale,
  },
  notificationItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20 * scale,
  },
  avatar: {
    width: 48 * scale,
    height: 48 * scale,
    borderRadius: 24 * scale,
    marginRight: 14 * scale,
  },
  notificationContent: {
    flex: 1,
  },
  topTextRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8 * scale,
  },
  messageText: {
    flex: 1,
    fontSize: 14,
    color: colors.textGray,
    lineHeight: 20,
    marginRight: 8,
  },
  userName: {
    fontWeight: 'bold',
    color: colors.textDark,
  },
  timeText: {
    fontSize: 11,
    color: '#A0A3B5',
    marginTop: 2,
  },
  actionButtonsRow: {
    flexDirection: 'row',
    marginTop: 6 * scale,
  },
  rejectButton: {
    width: 88 * scale,
    paddingVertical: 9 * scale,
    borderRadius: 10 * scale,
    borderWidth: 1,
    borderColor: '#E4DFDF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10 * scale,
    backgroundColor: colors.white,
  },
  rejectButtonText: {
    fontSize: 13,
    color: colors.textGray,
    fontWeight: '500',
  },
  acceptButton: {
    width: 88 * scale,
    paddingVertical: 9 * scale,
    borderRadius: 10 * scale,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  acceptButtonText: {
    fontSize: 13,
    color: colors.white,
    fontWeight: '600',
  },
  statusText: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 4,
  },
  // Empty State Container
  emptyWrapper: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 80 * scale,
  },
  bellIllustrationWrapper: {
    width: 170 * scale,
    height: 170 * scale,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 36 * scale,
    position: 'relative',
  },
  bellBody: {
    width: 120 * scale,
    height: 120 * scale,
    borderRadius: 60 * scale,
    backgroundColor: '#F5F8FE',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    shadowColor: '#505588',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  bellFaceEyes: {
    flexDirection: 'row',
    width: 50 * scale,
    justifyContent: 'space-between',
    marginBottom: 8 * scale,
  },
  bellEye: {
    width: 10 * scale,
    height: 5 * scale,
    borderRadius: 3 * scale,
    backgroundColor: '#9FB5FE',
  },
  bellSmile: {
    width: 26 * scale,
    height: 10 * scale,
    borderBottomLeftRadius: 12 * scale,
    borderBottomRightRadius: 12 * scale,
    borderBottomWidth: 3,
    borderLeftWidth: 3,
    borderRightWidth: 3,
    borderColor: colors.primary,
  },
  badgeCircle: {
    position: 'absolute',
    bottom: 22 * scale,
    right: 18 * scale,
    width: 38 * scale,
    height: 38 * scale,
    borderRadius: 19 * scale,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.white,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 5,
  },
  badgeText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.white,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.textDark,
    marginBottom: 12 * scale,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 15,
    color: colors.textGray,
    textAlign: 'center',
    paddingHorizontal: 20 * scale,
    lineHeight: 24,
  },
});

export default styles;
