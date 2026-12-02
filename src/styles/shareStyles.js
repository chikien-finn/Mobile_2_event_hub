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
    paddingHorizontal: 24 * scale,
    paddingBottom: 28 * scale,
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
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.textDark,
    marginBottom: 24 * scale,
  },
  // Share Grid (2 rows x 4 cols)
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 26 * scale,
  },
  shareItem: {
    width: (SCREEN_WIDTH - 48 * scale - 30 * scale) / 4,
    alignItems: 'center',
    marginBottom: 20 * scale,
  },
  iconBox: {
    width: 52 * scale,
    height: 52 * scale,
    borderRadius: 16 * scale,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8 * scale,
  },
  shareLabel: {
    fontSize: 12,
    color: colors.textDark,
    fontWeight: '500',
    textAlign: 'center',
  },
  // Cancel Button
  cancelButton: {
    backgroundColor: '#F0F0F3',
    borderRadius: 14 * scale,
    paddingVertical: 16 * scale,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButtonText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#4B4E61',
    letterSpacing: 0.8,
    textTransform: 'uppercase',
  },
});

export default styles;
