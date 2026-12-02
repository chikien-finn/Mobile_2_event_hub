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
    paddingTop: 44 * scale,
    paddingBottom: 16 * scale,
  },
  backButton: {
    width: 36 * scale,
    height: 36 * scale,
    justifyContent: 'center',
    marginRight: 10 * scale,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.textDark,
  },
  // Profile Info
  profileHeader: {
    alignItems: 'center',
    marginTop: 10 * scale,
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
  editProfileButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: colors.primary,
    borderRadius: 12 * scale,
    paddingVertical: 12 * scale,
    paddingHorizontal: 28 * scale,
  },
  editIcon: {
    marginRight: 8,
  },
  editProfileText: {
    fontSize: 15,
    fontWeight: '600',
    color: colors.primary,
  },
  // Sections
  section: {
    marginTop: 24 * scale,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.textDark,
    marginBottom: 12 * scale,
  },
  aboutText: {
    fontSize: 15,
    color: colors.textGray,
    lineHeight: 24,
  },
  readMoreText: {
    color: colors.primary,
    fontWeight: '600',
  },
  // Interest Section
  interestHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14 * scale,
  },
  changeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECEBFF',
    borderRadius: 14 * scale,
    paddingHorizontal: 12 * scale,
    paddingVertical: 6 * scale,
  },
  changeIcon: {
    marginRight: 4,
  },
  changeText: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.primary,
    letterSpacing: 0.5,
  },
  tagsWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tagPill: {
    paddingHorizontal: 16 * scale,
    paddingVertical: 8 * scale,
    borderRadius: 18 * scale,
    marginRight: 8 * scale,
    marginBottom: 10 * scale,
  },
  tagText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.white,
  },
});

export default styles;
