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
    paddingHorizontal: 20 * scale,
    paddingBottom: 24 * scale,
  },
  // Header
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
  // Search Bar
  searchBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 14 * scale,
    borderWidth: 1,
    borderColor: '#ECECEC',
    paddingHorizontal: 14 * scale,
    paddingVertical: 10 * scale,
    marginBottom: 20 * scale,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchDivider: {
    width: 1,
    height: 20,
    backgroundColor: '#DCDCDC',
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: colors.textDark,
    padding: 0,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: 12 * scale,
    paddingVertical: 6 * scale,
    borderRadius: 16 * scale,
  },
  filterIcon: {
    marginRight: 4,
  },
  filterText: {
    fontSize: 12,
    color: colors.white,
    fontWeight: '500',
  },
  // Results List
  cardItem: {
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
  cardThumbnail: {
    width: 80 * scale,
    height: 80 * scale,
    borderRadius: 12 * scale,
    marginRight: 14 * scale,
  },
  cardInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  cardDateTime: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: 6,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.textDark,
    lineHeight: 20,
  },
});

export default styles;
