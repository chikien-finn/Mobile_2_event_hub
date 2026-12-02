import { StyleSheet, Dimensions } from 'react-native';
import colors from '../constants/colors';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const scale = SCREEN_WIDTH / 375;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#EBF2F7',
    position: 'relative',
  },
  // Map background simulator
  mapBackground: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#F3F6F9',
  },
  mapGridLine: {
    position: 'absolute',
    backgroundColor: '#E2E8F0',
  },
  streetLabel: {
    position: 'absolute',
    fontSize: 10,
    fontWeight: '700',
    color: '#A0AEC0',
    letterSpacing: 1,
    textTransform: 'uppercase',
  },
  // Top Floating Bar
  topFloatingContainer: {
    position: 'absolute',
    top: 44 * scale,
    left: 20 * scale,
    right: 20 * scale,
    zIndex: 10,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12 * scale,
  },
  searchInputBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 14 * scale,
    paddingHorizontal: 12 * scale,
    height: 50 * scale,
    marginRight: 10 * scale,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  backArrow: {
    marginRight: 10 * scale,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: colors.textDark,
  },
  gpsButton: {
    width: 50 * scale,
    height: 50 * scale,
    borderRadius: 14 * scale,
    backgroundColor: colors.white,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  // Floating categories
  categoryPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingHorizontal: 14 * scale,
    paddingVertical: 8 * scale,
    borderRadius: 20 * scale,
    marginRight: 10 * scale,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  categoryPillActive: {
    backgroundColor: colors.white,
  },
  categoryIcon: {
    marginRight: 6,
  },
  categoryText: {
    fontSize: 13,
    color: colors.textDark,
    fontWeight: '500',
  },
  // Map Pin Markers
  markerContainer: {
    position: 'absolute',
    alignItems: 'center',
  },
  markerBubble: {
    width: 38 * scale,
    height: 38 * scale,
    borderRadius: 10 * scale,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },
  markerTail: {
    width: 0,
    height: 0,
    backgroundColor: 'transparent',
    borderStyle: 'solid',
    borderLeftWidth: 5,
    borderRightWidth: 5,
    borderBottomWidth: 0,
    borderTopWidth: 6,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  // Floating layer button
  layerButton: {
    position: 'absolute',
    right: 20 * scale,
    bottom: 130 * scale,
    width: 44 * scale,
    height: 44 * scale,
    borderRadius: 22 * scale,
    backgroundColor: '#5669FF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#5669FF',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 6,
    zIndex: 10,
  },
  // Bottom Preview Event Card
  bottomCardContainer: {
    position: 'absolute',
    bottom: 20 * scale,
    left: 20 * scale,
    right: 20 * scale,
    zIndex: 10,
  },
  eventCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 18 * scale,
    padding: 10 * scale,
    shadowColor: '#505588',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 14,
    elevation: 8,
  },
  cardThumb: {
    width: 76 * scale,
    height: 76 * scale,
    borderRadius: 14 * scale,
    marginRight: 12 * scale,
  },
  cardBody: {
    flex: 1,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  cardDate: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: '600',
  },
  cardBookmark: {
    padding: 4,
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colors.textDark,
    marginBottom: 6,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 11,
    color: colors.textGray,
    marginLeft: 3,
  },
});

export default styles;
