export const CATEGORIES = [
  { id: 'sports', name: 'Sports', icon: 'basketball', color: '#F0635A' },
  { id: 'music', name: 'Music', icon: 'music-note', color: '#F59762' },
  { id: 'food', name: 'Food', icon: 'silverware-fork-knife', color: '#29D697' },
  { id: 'art', name: 'Art', icon: 'palette', color: '#46CDFB' },
];

export const UPCOMING_EVENTS = [
  {
    id: '1',
    title: 'International Band Music Concert',
    dateBadge: '10',
    monthBadge: 'JUNE',
    dateString: '14 December, 2021',
    timeString: 'Tuesday, 4:00PM - 9:00PM',
    locationName: 'Gala Convention Center',
    address: '36 Guild Street London, UK',
    organizer: {
      name: 'Ashfak Sayem',
      role: 'Organizer',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    },
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80',
    goingCount: '+20 Going',
    price: 120,
    about:
      'Enjoy your favorite dishe and a lovely your friends and family and have a great time. Food from local food trucks will be available for purchase. Enjoy the night with world-class performances.',
    avatars: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
    ],
  },
  {
    id: '2',
    title: "Jo Malone London's Mother's Day Presents",
    dateBadge: '10',
    monthBadge: 'JUNE',
    dateString: 'Wed, Apr 28 • 5:30 PM',
    timeString: 'Wednesday, 5:30PM - 8:30PM',
    locationName: 'Radius Gallery',
    address: 'Radius Gallery • Santa Cruz, CA',
    organizer: {
      name: 'Jo Malone Studio',
      role: 'Organizer',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80',
    },
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&auto=format&fit=crop&q=80',
    goingCount: '+20 Going',
    price: 80,
    about:
      'Celebrate Mother’s Day with the finest fragrances, workshops, and exclusive gift customization from Jo Malone London.',
    avatars: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
    ],
  },
];

export const SEARCH_EVENTS = [
  {
    id: 's1',
    timeText: '1ST MAY- SAT -2:00 PM',
    title: 'A virtual evening of smooth jazz',
    image: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=400&auto=format&fit=crop&q=80',
  },
  {
    id: 's2',
    timeText: '1ST MAY- SAT -2:00 PM',
    title: "Jo malone london's mother's day",
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=400&auto=format&fit=crop&q=80',
  },
  {
    id: 's3',
    timeText: '1ST MAY- SAT -2:00 PM',
    title: "Women's leadership conference",
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80',
  },
  {
    id: 's4',
    timeText: '1ST MAY- SAT -2:00 PM',
    title: 'International kids safe parents night out',
    image: 'https://images.unsplash.com/photo-1485546246426-74dc88dec4d9?w=400&auto=format&fit=crop&q=80',
  },
  {
    id: 's5',
    timeText: '1ST MAY- SAT -2:00 PM',
    title: 'International gala music festival',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=400&auto=format&fit=crop&q=80',
  },
];

export const MAP_MARKERS = [
  { id: 'm1', type: 'food', icon: 'silverware-fork-knife', color: '#29D697', top: '28%', left: '60%' },
  { id: 'm2', type: 'music', icon: 'music-note', color: '#5669FF', top: '37%', left: '25%' },
  { id: 'm3', type: 'art', icon: 'palette', color: '#46CDFB', top: '45%', left: '68%' },
  { id: 'm4', type: 'sports', icon: 'basketball', color: '#F0635A', top: '55%', left: '35%' },
];
