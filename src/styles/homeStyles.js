import { StyleSheet, Dimensions } from 'react-native';
import colors from '../constants/colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const scale = SCREEN_WIDTH / 375;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  scrollContent: {
    paddingBottom: 20 * scale,
  },
  // Top Header with curved bottom
  headerCurve: {
    backgroundColor: '#4A43EC',
    borderBottomLeftRadius: 32 * scale,
    borderBottomRightRadius: 32 * scale,
    paddingTop: 46 * scale,
    paddingHorizontal: 24 * scale,
    paddingBottom: 36 * scale,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20 * scale,
  },
  menuButton: {
    width: 36 * scale,
    height: 36 * scale,
    justifyContent: 'center',
  },
  locationContainer: {
    alignItems: 'center',
  },
  locationHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    marginRight: 4,
  },
  locationValue: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.white,
    marginTop: 2,
  },
  notificationButton: {
    width: 36 * scale,
    height: 36 * scale,
    borderRadius: 18 * scale,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: 8 * scale,
    right: 8 * scale,
    width: 8 * scale,
    height: 8 * scale,
    borderRadius: 4 * scale,
    backgroundColor: '#00F8FF',
  },
  // Search bar
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6 * scale,
  },
  searchInputWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchDivider: {
    width: 1,
    height: 18,
    backgroundColor: 'rgba(255,255,255,0.3)',
    marginRight: 8,
  },
  searchPlaceholder: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.6)',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#5D56F3',
    paddingHorizontal: 12 * scale,
    paddingVertical: 7 * scale,
    borderRadius: 20 * scale,
  },
  filterIcon: {
    marginRight: 5,
  },
  filterText: {
    fontSize: 12,
    color: colors.white,
    fontWeight: '500',
  },
  // Categories Floating Row
  categoriesContainer: {
    marginTop: -22 * scale,
    paddingLeft: 24 * scale,
  },
  categoryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16 * scale,
    paddingVertical: 10 * scale,
    borderRadius: 22 * scale,
    marginRight: 12 * scale,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  categoryIcon: {
    marginRight: 8,
  },
  categoryText: {
    fontSize: 14,
    color: colors.white,
    fontWeight: '600',
  },
  // Sections
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24 * scale,
    marginTop: 26 * scale,
    marginBottom: 16 * scale,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textDark,
  },
  seeAllRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seeAllText: {
    fontSize: 14,
    color: colors.textGray,
    marginRight: 4,
  },
  // Horizontal Cards
  cardsList: {
    paddingLeft: 24 * scale,
  },
  eventCard: {
    width: 230 * scale,
    backgroundColor: colors.white,
    borderRadius: 18 * scale,
    padding: 10 * scale,
    marginRight: 16 * scale,
    shadowColor: '#505588',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  cardImageContainer: {
    width: '100%',
    height: 130 * scale,
    borderRadius: 14 * scale,
    overflow: 'hidden',
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  dateBadge: {
    position: 'absolute',
    top: 8 * scale,
    left: 8 * scale,
    backgroundColor: 'rgba(255,255,255,0.85)',
    borderRadius: 10 * scale,
    paddingHorizontal: 8 * scale,
    paddingVertical: 4 * scale,
    alignItems: 'center',
  },
  dateBadgeDay: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#EB5757',
  },
  dateBadgeMonth: {
    fontSize: 9,
    fontWeight: 'bold',
    color: '#EB5757',
  },
  bookmarkButton: {
    position: 'absolute',
    top: 8 * scale,
    right: 8 * scale,
    backgroundColor: 'rgba(255,255,255,0.85)',
    width: 30 * scale,
    height: 30 * scale,
    borderRadius: 7 * scale,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.textDark,
    marginTop: 12 * scale,
    marginBottom: 8 * scale,
  },
  avatarsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10 * scale,
  },
  avatarGroup: {
    flexDirection: 'row',
    marginRight: 8,
  },
  avatarImg: {
    width: 22 * scale,
    height: 22 * scale,
    borderRadius: 11 * scale,
    borderWidth: 1.5,
    borderColor: colors.white,
    marginLeft: -6,
  },
  avatarCountText: {
    fontSize: 12,
    color: '#3F38DD',
    fontWeight: '600',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 12,
    color: colors.textGray,
    marginLeft: 4,
    flex: 1,
  },
  // Promo Banner
  promoBanner: {
    marginHorizontal: 24 * scale,
    marginTop: 24 * scale,
    borderRadius: 16 * scale,
    backgroundColor: '#D6F8F8',
    padding: 18 * scale,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    overflow: 'hidden',
    position: 'relative',
  },
  promoLeft: {
    flex: 1,
  },
  promoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textDark,
    marginBottom: 4,
  },
  promoSub: {
    fontSize: 13,
    color: '#484D70',
    marginBottom: 12 * scale,
  },
  inviteButton: {
    backgroundColor: '#00F8FF',
    paddingVertical: 7 * scale,
    paddingHorizontal: 16 * scale,
    borderRadius: 8 * scale,
    alignSelf: 'flex-start',
  },
  inviteButtonText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: colors.white,
    letterSpacing: 0.5,
  },
  promoGiftIcon: {
    width: 90 * scale,
    height: 90 * scale,
  },
});

export default styles;
