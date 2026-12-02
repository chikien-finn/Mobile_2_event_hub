import { StyleSheet, Dimensions } from 'react-native';
import colors from '../constants/colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const scale = SCREEN_WIDTH / 375;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  scrollContent: {
    paddingHorizontal: 24 * scale,
    paddingBottom: 40 * scale,
  },
  // Top Header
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
  optionsButton: {
    width: 36 * scale,
    height: 36 * scale,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Profile Info
  profileHeader: {
    alignItems: 'center',
    marginTop: 6 * scale,
    marginBottom: 20 * scale,
  },
  avatar: {
    width: 96 * scale,
    height: 96 * scale,
    borderRadius: 48 * scale,
    marginBottom: 16 * scale,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.textDark,
    marginBottom: 16 * scale,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 22 * scale,
  },
  statItem: {
    alignItems: 'center',
    paddingHorizontal: 24 * scale,
  },
  statDivider: {
    width: 1,
    height: 32 * scale,
    backgroundColor: '#EAEAEA',
  },
  statNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.textDark,
  },
  statLabel: {
    fontSize: 14,
    color: colors.textGray,
    marginTop: 4,
  },
  // Action Buttons (Follow & Messages)
  actionButtonsRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
  followButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: 12 * scale,
    paddingVertical: 14 * scale,
    marginRight: 12 * scale,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  followButtonFollowing: {
    backgroundColor: '#ECEBFF',
  },
  followButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.white,
    marginLeft: 8,
  },
  followButtonTextFollowing: {
    color: colors.primary,
  },
  messagesButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: colors.primary,
    borderRadius: 12 * scale,
    paddingVertical: 14 * scale,
    backgroundColor: colors.white,
  },
  messagesButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.primary,
    marginLeft: 8,
  },
  // Tabs (ABOUT, EVENT, REVIEWS)
  tabsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    marginTop: 24 * scale,
    marginBottom: 20 * scale,
  },
  tabItem: {
    paddingVertical: 12 * scale,
    alignItems: 'center',
    position: 'relative',
    flex: 1,
  },
  tabText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#8A8D9F',
    letterSpacing: 0.5,
  },
  tabTextActive: {
    color: colors.primary,
  },
  tabActiveIndicator: {
    position: 'absolute',
    bottom: -1,
    width: '60%',
    height: 3,
    backgroundColor: colors.primary,
    borderRadius: 1.5,
  },
  // Tab Contents
  aboutText: {
    fontSize: 15,
    color: colors.textGray,
    lineHeight: 24,
  },
  readMoreText: {
    color: colors.primary,
    fontWeight: '600',
  },
  // Event Cards (in EVENT tab)
  eventCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 16 * scale,
    padding: 10 * scale,
    marginBottom: 14 * scale,
    shadowColor: '#505588',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  eventThumb: {
    width: 80 * scale,
    height: 80 * scale,
    borderRadius: 12 * scale,
    marginRight: 14 * scale,
  },
  eventInfo: {
    flex: 1,
  },
  eventDate: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  eventTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.textDark,
    lineHeight: 20,
  },
  // Reviews (in REVIEWS tab)
  reviewItem: {
    marginBottom: 22 * scale,
  },
  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8 * scale,
  },
  reviewUserRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  reviewAvatar: {
    width: 38 * scale,
    height: 38 * scale,
    borderRadius: 19 * scale,
    marginRight: 12 * scale,
  },
  reviewUserName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.textDark,
  },
  reviewDate: {
    fontSize: 12,
    color: '#A0A3B5',
  },
  starsRow: {
    flexDirection: 'row',
    marginBottom: 8 * scale,
  },
  starIcon: {
    marginRight: 3,
  },
  reviewComment: {
    fontSize: 14,
    color: colors.textGray,
    lineHeight: 22,
  },
});

export default styles;
