import { StyleSheet, Dimensions } from 'react-native';
import colors from '../constants/colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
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
    paddingHorizontal: 22 * scale,
    paddingBottom: 28 * scale,
    maxHeight: '88%',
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
    marginBottom: 20 * scale,
  },
  // Category circular items
  categoriesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24 * scale,
  },
  categoryItem: {
    alignItems: 'center',
    width: 60 * scale,
  },
  categoryCircle: {
    width: 54 * scale,
    height: 54 * scale,
    borderRadius: 27 * scale,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: '#ECECEC',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8 * scale,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 2,
  },
  categoryCircleActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 6,
  },
  categoryLabel: {
    fontSize: 12,
    color: colors.textDark,
    fontWeight: '500',
  },
  categoryLabelActive: {
    color: colors.primary,
    fontWeight: '700',
  },
  // Section Headers
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.textDark,
    marginBottom: 14 * scale,
  },
  // Date & Time Pills
  datePillsRow: {
    flexDirection: 'row',
    marginBottom: 12 * scale,
  },
  datePill: {
    paddingVertical: 10 * scale,
    paddingHorizontal: 16 * scale,
    borderRadius: 10 * scale,
    borderWidth: 1,
    borderColor: '#E6E6E6',
    marginRight: 10 * scale,
    backgroundColor: colors.white,
  },
  datePillActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  datePillText: {
    fontSize: 14,
    color: colors.textGray,
    fontWeight: '500',
  },
  datePillTextActive: {
    color: colors.white,
    fontWeight: '600',
  },
  // Choose from calendar button
  calendarButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 12 * scale,
    borderWidth: 1,
    borderColor: '#E6E6E6',
    paddingHorizontal: 14 * scale,
    paddingVertical: 12 * scale,
    marginBottom: 24 * scale,
  },
  calendarButtonLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  calendarIcon: {
    marginRight: 10 * scale,
  },
  calendarText: {
    fontSize: 14,
    color: colors.textGray,
  },
  // Location Box
  locationBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 14 * scale,
    borderWidth: 1,
    borderColor: '#E6E6E6',
    padding: 10 * scale,
    marginBottom: 24 * scale,
  },
  locationBoxLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationIconBox: {
    width: 40 * scale,
    height: 40 * scale,
    borderRadius: 10 * scale,
    backgroundColor: '#ECEBFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12 * scale,
  },
  locationText: {
    fontSize: 15,
    fontWeight: '500',
    color: colors.textDark,
  },
  // Price Range
  priceHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14 * scale,
  },
  priceValueText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.primary,
  },
  sliderContainer: {
    marginVertical: 10 * scale,
    marginBottom: 28 * scale,
  },
  histogramRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
    height: 30 * scale,
    paddingHorizontal: 30 * scale,
  },
  histogramBar: {
    width: 7 * scale,
    borderRadius: 3 * scale,
    backgroundColor: '#E8EDF4',
    marginHorizontal: 2 * scale,
  },
  histogramBarActive: {
    backgroundColor: '#8FA0F7',
  },
  sliderTrackWrapper: {
    height: 28 * scale,
    justifyContent: 'center',
    position: 'relative',
  },
  sliderTrackBg: {
    height: 3 * scale,
    backgroundColor: '#E4EBF5',
    borderRadius: 2 * scale,
  },
  sliderTrackActive: {
    position: 'absolute',
    left: '20%',
    right: '25%',
    height: 4 * scale,
    backgroundColor: colors.primary,
  },
  sliderThumb: {
    position: 'absolute',
    width: 26 * scale,
    height: 26 * scale,
    borderRadius: 13 * scale,
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },
  // Bottom Buttons
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  resetButton: {
    flex: 1,
    paddingVertical: 16 * scale,
    borderRadius: 14 * scale,
    borderWidth: 1,
    borderColor: '#E4DFDF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12 * scale,
    backgroundColor: colors.white,
  },
  resetButtonText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.textDark,
    letterSpacing: 0.8,
  },
  applyButton: {
    flex: 1,
    paddingVertical: 16 * scale,
    borderRadius: 14 * scale,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
  applyButtonText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colors.white,
    letterSpacing: 0.8,
  },
});

export default styles;
