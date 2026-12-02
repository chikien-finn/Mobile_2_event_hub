import { StyleSheet, Dimensions } from 'react-native';
import colors from '../constants/colors';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const scale = SCREEN_WIDTH / 375;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    flexDirection: 'row',
  },
  drawerContainer: {
    width: SCREEN_WIDTH * 0.76,
    height: '100%',
    backgroundColor: colors.white,
    paddingTop: 50 * scale,
    paddingHorizontal: 24 * scale,
    paddingBottom: 36 * scale,
    justifyContent: 'space-between',
  },
  // Profile Section
  profileSection: {
    marginBottom: 26 * scale,
  },
  avatar: {
    width: 60 * scale,
    height: 60 * scale,
    borderRadius: 30 * scale,
    marginBottom: 12 * scale,
  },
  userName: {
    fontSize: 19,
    fontWeight: 'bold',
    color: colors.textDark,
  },
  // Menu list
  menuList: {
    flex: 1,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13 * scale,
  },
  menuIcon: {
    width: 28 * scale,
    marginRight: 14 * scale,
  },
  menuTitle: {
    fontSize: 16,
    color: colors.textDark,
    fontWeight: '500',
    flex: 1,
  },
  badge: {
    backgroundColor: '#F59762',
    borderRadius: 10 * scale,
    paddingHorizontal: 7 * scale,
    paddingVertical: 2 * scale,
  },
  badgeText: {
    fontSize: 11,
    color: colors.white,
    fontWeight: 'bold',
  },
  // Upgrade Pro Button
  upgradeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D7FCFE',
    borderRadius: 12 * scale,
    paddingVertical: 12 * scale,
    paddingHorizontal: 16 * scale,
    marginTop: 16 * scale,
    alignSelf: 'flex-start',
  },
  upgradeIcon: {
    marginRight: 8 * scale,
  },
  upgradeText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#00F8FF',
  },
  // Backdrop touchable area
  backdropTouch: {
    flex: 1,
  },
});

export default styles;
