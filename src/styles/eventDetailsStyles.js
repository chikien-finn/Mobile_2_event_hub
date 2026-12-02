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
    paddingBottom: 90 * scale,
  },
  // Header Banner Image
  bannerContainer: {
    width: '100%',
    height: 240 * scale,
    position: 'relative',
  },
  bannerImage: {
    width: '100%',
    height: '100%',
  },
  topBar: {
    position: 'absolute',
    top: 40 * scale,
    left: 20 * scale,
    right: 20 * scale,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 36 * scale,
    height: 36 * scale,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.white,
  },
  bookmarkButton: {
    width: 36 * scale,
    height: 36 * scale,
    borderRadius: 10 * scale,
    backgroundColor: 'rgba(255,255,255,0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Floating attendees card
  attendeesCard: {
    position: 'absolute',
    bottom: -25 * scale,
    left: 36 * scale,
    right: 36 * scale,
    height: 54 * scale,
    backgroundColor: colors.white,
    borderRadius: 27 * scale,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16 * scale,
    shadowColor: '#505588',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 8,
  },
  attendeesLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarGroup: {
    flexDirection: 'row',
    marginRight: 8,
  },
  avatarImg: {
    width: 32 * scale,
    height: 32 * scale,
    borderRadius: 16 * scale,
    borderWidth: 2,
    borderColor: colors.white,
    marginLeft: -8,
  },
  goingCountText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#3F38DD',
  },
  inviteButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 16 * scale,
    paddingVertical: 7 * scale,
    borderRadius: 14 * scale,
  },
  inviteButtonText: {
    fontSize: 12,
    color: colors.white,
    fontWeight: '600',
  },
  // Body Details
  bodyContainer: {
    paddingTop: 45 * scale,
    paddingHorizontal: 24 * scale,
  },
  eventTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.textDark,
    lineHeight: 36,
    marginBottom: 20 * scale,
  },
  // Info Cards
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16 * scale,
  },
  infoIconBox: {
    width: 48 * scale,
    height: 48 * scale,
    borderRadius: 12 * scale,
    backgroundColor: '#ECEBFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14 * scale,
  },
  infoTextWrapper: {
    flex: 1,
  },
  infoPrimaryText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.textDark,
    marginBottom: 3,
  },
  infoSecondaryText: {
    fontSize: 12,
    color: colors.textGray,
  },
  organizerAvatar: {
    width: 48 * scale,
    height: 48 * scale,
    borderRadius: 12 * scale,
    marginRight: 14 * scale,
  },
  followButton: {
    backgroundColor: '#ECEBFF',
    paddingHorizontal: 16 * scale,
    paddingVertical: 7 * scale,
    borderRadius: 8 * scale,
  },
  followButtonText: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '600',
  },
  // About Event
  aboutSection: {
    marginTop: 10 * scale,
  },
  aboutHeading: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textDark,
    marginBottom: 10 * scale,
  },
  aboutParagraph: {
    fontSize: 15,
    color: colors.textGray,
    lineHeight: 24,
  },
  readMoreText: {
    color: colors.primary,
    fontWeight: '600',
  },
  // Fixed Bottom Button
  bottomButtonWrapper: {
    position: 'absolute',
    bottom: 20 * scale,
    left: 24 * scale,
    right: 24 * scale,
  },
  buyButton: {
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
    elevation: 8,
  },
  buyButtonText: {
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
