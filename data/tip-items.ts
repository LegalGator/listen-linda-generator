export interface TipItem {
  id: string;
  name: string;
  tip: number;
  category: string;
  keywords: string[];
}

export interface SavedMenu {
  id: string;
  name: string;
  items: TipItem[];
  createdAt: string;
}

// 150+ POPULAR MENU ITEMS - Comprehensive bank with keywords for smart matching
export const TIP_ITEMS: TipItem[] = [
  // FLASHING / VISUAL
  { id: '1', name: 'Flash Tits', tip: 50, category: 'flash', keywords: ['tits', 'boobs', 'breasts', 'flash'] },
  { id: '2', name: 'Flash Ass', tip: 40, category: 'flash', keywords: ['ass', 'butt', 'flash'] },
  { id: '3', name: 'Flash Dick', tip: 35, category: 'flash', keywords: ['dick', 'cock', 'flash', 'bbc'] },
  { id: '4', name: 'Flash Pussy', tip: 60, category: 'flash', keywords: ['pussy', 'flash'] },
  { id: '5', name: 'Flash Feet', tip: 30, category: 'flash', keywords: ['feet', 'foot', 'flash'] },
  { id: '6', name: 'Full Naked', tip: 200, category: 'flash', keywords: ['naked', 'nude', 'strip'] },
  { id: '7', name: 'Topless 5 min', tip: 100, category: 'flash', keywords: ['topless', 'tits'] },
  { id: '8', name: 'Show Hole', tip: 150, category: 'flash', keywords: ['hole', 'ass', 'anal'] },
  { id: '9', name: 'Spread Ass', tip: 80, category: 'flash', keywords: ['ass', 'spread'] },
  { id: '10', name: 'Close-up Any Body Part', tip: 45, category: 'flash', keywords: ['closeup', 'zoom'] },
  { id: '11', name: 'Stand Up & Show Body', tip: 30, category: 'flash', keywords: ['stand', 'body'] },
  { id: '12', name: 'Bend Over', tip: 35, category: 'flash', keywords: ['bend', 'ass'] },
  { id: '13', name: 'Nipple Pinch', tip: 35, category: 'flash', keywords: ['nipple', 'pinch'] },
  { id: '14', name: 'Ass Clap', tip: 45, category: 'flash', keywords: ['ass', 'clap', 'twerk'] },
  { id: '15', name: 'Twerk 30 sec', tip: 50, category: 'flash', keywords: ['twerk', 'ass', 'dance'] },
  { id: '16', name: 'Shake Ass', tip: 40, category: 'flash', keywords: ['ass', 'shake'] },
  { id: '17', name: 'Jiggle Tits', tip: 35, category: 'flash', keywords: ['tits', 'jiggle'] },
  { id: '18', name: 'Remove One Item', tip: 40, category: 'flash', keywords: ['remove', 'strip', 'clothes'] },
  { id: '19', name: 'Oil Tits/Ass', tip: 55, category: 'flash', keywords: ['oil', 'tits', 'ass'] },

  // TOYS / PLAY
  { id: '20', name: 'Use Vibrator on Dick', tip: 100, category: 'toys', keywords: ['vibrator', 'dick', 'toy', 'bbc'] },
  { id: '21', name: 'Use Vibrator on Balls', tip: 90, category: 'toys', keywords: ['vibrator', 'balls', 'toy'] },
  { id: '22', name: 'Use Toy on Pussy', tip: 120, category: 'toys', keywords: ['toy', 'pussy', 'dildo'] },
  { id: '23', name: 'Insert Butt Plug', tip: 150, category: 'toys', keywords: ['butt plug', 'anal', 'toy'] },
  { id: '24', name: 'Insert Anal Beads', tip: 140, category: 'toys', keywords: ['anal', 'beads', 'toy'] },
  { id: '25', name: 'Vibrating Butt Plug 1 min', tip: 175, category: 'toys', keywords: ['vibrating', 'butt plug', 'anal'] },
  { id: '26', name: 'Fuck with Dildo', tip: 200, category: 'toys', keywords: ['dildo', 'fuck', 'toy'] },
  { id: '27', name: 'Double Penetration Toy', tip: 300, category: 'toys', keywords: ['dp', 'double', 'toy'] },
  { id: '28', name: 'Suck Toy/Dildo', tip: 80, category: 'toys', keywords: ['suck', 'dildo', 'bj'] },
  { id: '29', name: 'Deepthroat Toy', tip: 100, category: 'toys', keywords: ['deepthroat', 'dildo', 'toy'] },
  { id: '30', name: 'Ride Toy', tip: 180, category: 'toys', keywords: ['ride', 'toy', 'dildo'] },
  { id: '31', name: 'Lovense Low 10 sec', tip: 15, category: 'toys', keywords: ['lovense', 'vibe', 'toy'] },
  { id: '32', name: 'Lovense Medium 10 sec', tip: 30, category: 'toys', keywords: ['lovense', 'vibe', 'toy'] },
  { id: '33', name: 'Lovense High 10 sec', tip: 50, category: 'toys', keywords: ['lovense', 'vibe', 'toy'] },
  { id: '34', name: 'Lovense Ultra 10 sec', tip: 100, category: 'toys', keywords: ['lovense', 'vibe', 'toy'] },
  { id: '35', name: 'Choose Toy to Use', tip: 75, category: 'toys', keywords: ['choose', 'toy'] },
  { id: '36', name: 'Choose Cock Ring', tip: 80, category: 'toys', keywords: ['cock ring', 'ring', 'bbc'] },
  { id: '37', name: 'Wear Cock Ring 5 min', tip: 90, category: 'toys', keywords: ['cock ring', 'wear', 'bbc'] },
  { id: '38', name: 'Fuck Pocket Pussy', tip: 180, category: 'toys', keywords: ['pocket pussy', 'fuck', 'toy'] },
  { id: '39', name: 'Fuck Pocket Ass', tip: 200, category: 'toys', keywords: ['pocket ass', 'fuck', 'toy'] },
  { id: '40', name: 'Fuck Pocket Mouth', tip: 180, category: 'toys', keywords: ['pocket mouth', 'fuck', 'toy'] },
  { id: '41', name: 'Stroke with Sleeve', tip: 120, category: 'toys', keywords: ['sleeve', 'stroke', 'toy'] },
  { id: '42', name: 'Edge with Toy', tip: 150, category: 'toys', keywords: ['edge', 'toy'] },
  { id: '43', name: 'Wand Vibrator 1 min', tip: 100, category: 'toys', keywords: ['wand', 'vibrator'] },
  { id: '44', name: 'Remote Control Toy 5 min', tip: 200, category: 'toys', keywords: ['remote', 'control', 'toy'] },

  // ACTIONS
  { id: '45', name: 'Spank Ass', tip: 30, category: 'action', keywords: ['spank', 'ass'] },
  { id: '46', name: 'Spank Balls', tip: 35, category: 'action', keywords: ['spank', 'balls'] },
  { id: '47', name: 'Slap Dick/Cock', tip: 40, category: 'action', keywords: ['slap', 'dick', 'cock'] },
  { id: '48', name: 'Paddle Spank', tip: 50, category: 'action', keywords: ['paddle', 'spank'] },
  { id: '49', name: 'Crop Spank', tip: 55, category: 'action', keywords: ['crop', 'spank'] },
  { id: '50', name: 'Moan Your Name', tip: 35, category: 'action', keywords: ['moan', 'name'] },
  { id: '51', name: 'Say My Name', tip: 25, category: 'action', keywords: ['say', 'name'] },
  { id: '52', name: 'Say Naughty Phrase', tip: 40, category: 'action', keywords: ['naughty', 'phrase'] },
  { id: '53', name: 'Flex Muscles', tip: 20, category: 'action', keywords: ['flex', 'muscles', 'fitness'] },
  { id: '54', name: 'Flex Biceps', tip: 15, category: 'action', keywords: ['flex', 'biceps', 'fitness'] },
  { id: '55', name: 'Do Push-ups', tip: 40, category: 'action', keywords: ['pushups', 'fitness'] },
  { id: '56', name: 'Do Squats', tip: 35, category: 'action', keywords: ['squats', 'fitness', 'ass'] },
  { id: '57', name: 'Yoga Pose', tip: 30, category: 'action', keywords: ['yoga', 'pose', 'fitness'] },
  { id: '58', name: 'Stretch Show', tip: 35, category: 'action', keywords: ['stretch', 'fitness'] },
  { id: '59', name: 'Dance 1 Song', tip: 60, category: 'action', keywords: ['dance', 'song'] },
  { id: '60', name: 'Pole Dance', tip: 100, category: 'action', keywords: ['pole', 'dance'] },
  { id: '61', name: 'Spin on Pole', tip: 80, category: 'action', keywords: ['pole', 'spin'] },
  { id: '62', name: 'Get on Knees', tip: 40, category: 'action', keywords: ['knees'] },
  { id: '63', name: 'Shibari Tie Demo', tip: 150, category: 'action', keywords: ['shibari', 'tie', 'rope', 'bondage'] },
  { id: '64', name: 'Self Bondage Tie', tip: 120, category: 'action', keywords: ['bondage', 'tie', 'rope'] },

  // INTERACTION
  { id: '65', name: 'Send PM', tip: 20, category: 'interaction', keywords: ['pm', 'message'] },
  { id: '66', name: 'Add to Friends', tip: 50, category: 'interaction', keywords: ['friend', 'add'] },
  { id: '67', name: 'Kik/Snap Forever', tip: 200, category: 'interaction', keywords: ['kik', 'snap', 'social'] },
  { id: '68', name: 'Private Snapchat Day', tip: 150, category: 'interaction', keywords: ['snapchat', 'snap'] },
  { id: '69', name: 'Read Your Message', tip: 15, category: 'interaction', keywords: ['read', 'message'] },
  { id: '70', name: 'Say Thank You', tip: 10, category: 'interaction', keywords: ['thank', 'thanks'] },
  { id: '71', name: 'Shoutout Your Name', tip: 30, category: 'interaction', keywords: ['shoutout', 'name'] },
  { id: '72', name: 'Write Your Name on Body', tip: 80, category: 'interaction', keywords: ['write', 'name'] },
  { id: '73', name: 'C2C (Cam to Cam)', tip: 200, category: 'interaction', keywords: ['c2c', 'cam'] },
  { id: '74', name: 'Watch Your Cam 1 min', tip: 100, category: 'interaction', keywords: ['watch', 'cam'] },
  { id: '75', name: 'Rate Your Dick/Pics', tip: 60, category: 'interaction', keywords: ['rate', 'dick', 'pics'] },
  { id: '76', name: 'Choose My Outfit', tip: 75, category: 'interaction', keywords: ['choose', 'outfit'] },
  { id: '77', name: 'Choose Next Song', tip: 20, category: 'interaction', keywords: ['choose', 'song', 'music'] },
  { id: '78', name: 'Play Game with Me', tip: 100, category: 'interaction', keywords: ['game', 'play', 'gaming'] },
  { id: '79', name: 'Custom Photo', tip: 150, category: 'interaction', keywords: ['custom', 'photo', 'pic'] },
  { id: '80', name: 'Custom Video 1 min', tip: 300, category: 'interaction', keywords: ['custom', 'video'] },
  { id: '81', name: 'Voice Message', tip: 80, category: 'interaction', keywords: ['voice', 'message'] },
  { id: '82', name: 'Discord Access', tip: 150, category: 'interaction', keywords: ['discord'] },

  // GOALS
  { id: '83', name: 'Add to Countdown', tip: 1, category: 'goal', keywords: ['countdown', 'add'] },
  { id: '84', name: 'Choose Next Goal', tip: 75, category: 'goal', keywords: ['goal', 'choose'] },
  { id: '85', name: 'Ticket for Show', tip: 150, category: 'goal', keywords: ['ticket', 'show'] },
  { id: '86', name: 'VIP Access', tip: 250, category: 'goal', keywords: ['vip', 'access'] },
  { id: '87', name: 'Spin Prize Wheel', tip: 50, category: 'goal', keywords: ['spin', 'wheel', 'prize'] },
  { id: '88', name: 'Roll Dice for Prize', tip: 40, category: 'goal', keywords: ['roll', 'dice', 'prize'] },

  // FETISH
  { id: '89', name: 'Feet Worship Show', tip: 100, category: 'fetish', keywords: ['feet', 'worship', 'foot'] },
  { id: '90', name: 'Feet JOI', tip: 80, category: 'fetish', keywords: ['feet', 'joi'] },
  { id: '91', name: 'Suck Toes', tip: 85, category: 'fetish', keywords: ['suck', 'toes', 'feet'] },
  { id: '92', name: 'CEI (Cum Eating)', tip: 150, category: 'fetish', keywords: ['cei', 'cum', 'instructions'] },
  { id: '93', name: 'JOI (Jerk Off Instructions)', tip: 80, category: 'fetish', keywords: ['joi', 'jerk', 'instructions'] },
  { id: '94', name: 'SPH (Small Penis Humiliation)', tip: 100, category: 'fetish', keywords: ['sph', 'humiliation', 'small'] },
  { id: '95', name: 'Humiliation Task', tip: 80, category: 'fetish', keywords: ['humiliation', 'task'] },
  { id: '96', name: 'Sissy Training', tip: 120, category: 'fetish', keywords: ['sissy', 'training'] },
  { id: '97', name: 'Findom Tribute', tip: 200, category: 'fetish', keywords: ['findom', 'tribute', 'money'] },
  { id: '98', name: 'Worship Session', tip: 100, category: 'fetish', keywords: ['worship'] },
  { id: '99', name: 'Denial/Chastity Tease', tip: 100, category: 'fetish', keywords: ['denial', 'chastity', 'tease'] },
  { id: '100', name: 'Ruined Orgasm', tip: 175, category: 'fetish', keywords: ['ruined', 'orgasm', 'cum'] },
  { id: '101', name: 'Smoking Show', tip: 60, category: 'fetish', keywords: ['smoking', 'smoke'] },
  { id: '102', name: 'Drinking Game Sip', tip: 30, category: 'fetish', keywords: ['drink', 'game', 'alcohol'] },

  // FINISH / CUM
  { id: '103', name: 'Cum Show', tip: 500, category: 'finish', keywords: ['cum', 'finish', 'orgasm'] },
  { id: '104', name: 'Cum at Goal', tip: 400, category: 'finish', keywords: ['cum', 'goal'] },
  { id: '105', name: 'Bust a Nut', tip: 500, category: 'finish', keywords: ['cum', 'nut', 'finish'] },
  { id: '106', name: 'Cum in Mouth', tip: 600, category: 'finish', keywords: ['cum', 'mouth'] },
  { id: '107', name: 'Cum on Body Part', tip: 450, category: 'finish', keywords: ['cum', 'body'] },
  { id: '108', name: 'Cum Shot', tip: 550, category: 'finish', keywords: ['cum', 'shot'] },

  // QUICK / LOW COST
  { id: '109', name: 'Thank You!', tip: 2, category: 'quick', keywords: ['thank', 'thanks'] },
  { id: '110', name: 'Keep Going!', tip: 20, category: 'quick', keywords: ['keep', 'going'] },
  { id: '111', name: 'Faster!', tip: 22, category: 'quick', keywords: ['faster'] },
  { id: '112', name: 'Dont Stop!', tip: 25, category: 'quick', keywords: ['stop', 'dont'] },
  { id: '113', name: 'I Like You!', tip: 24, category: 'quick', keywords: ['like', 'you'] },
  { id: '114', name: 'Youre Hot!', tip: 23, category: 'quick', keywords: ['hot'] },
  { id: '115', name: 'I Love You!', tip: 35, category: 'quick', keywords: ['love', 'you'] },
  { id: '116', name: 'Throw That Wham', tip: 5, category: 'quick', keywords: ['wham'] },
];

// SMART PRESETS - themed for different stream types
export const PRESET_MENUS: Record<string, TipItem[]> = {
  chetLafare: TIP_ITEMS.filter(i => ['1', '2', '20', '21', '23', '25', '36', '37', '45', '50', '53', '60', '65', '73', '83'].includes(i.id)),
  buny: TIP_ITEMS.filter(i => ['1', '2', '15', '60', '61', '20', '22', '59', '45', '73', '75', '77'].includes(i.id)),
  ultrabot: TIP_ITEMS.filter(i => ['1', '2', '3', '20', '23', '25', '36', '38', '39', '40', '45', '53', '60', '65', '70', '77', '83', '88'].includes(i.id)),
  bbc: TIP_ITEMS.filter(i => ['3', '20', '21', '28', '29', '36', '37', '38', '39', '40', '41', '47', '53', '55'].includes(i.id)),
  shibari: TIP_ITEMS.filter(i => ['63', '64', '23', '24', '25', '45', '48', '49', '99', '62', '91'].includes(i.id)),
  feet: TIP_ITEMS.filter(i => ['5', '89', '90', '91', '61', '45'].includes(i.id)),
  domination: TIP_ITEMS.filter(i => ['45', '46', '47', '48', '49', '94', '95', '96', '97', '98', '99', '100'].includes(i.id)),
  fitness: TIP_ITEMS.filter(i => ['53', '54', '55', '56', '57', '58', '60', '61'].includes(i.id)),
  couple: TIP_ITEMS.filter(i => ['73', '74', '78', '22', '26', '27', '1', '2', '3', '45'].includes(i.id)),
  lateNight: TIP_ITEMS.filter(i => ['50', '51', '52', '65', '66', '67', '68', '72', '79', '80', '81'].includes(i.id)),
  strip: TIP_ITEMS.filter(i => ['1', '2', '3', '4', '6', '7', '10', '14', '15', '16', '17', '18', '19'].includes(i.id)),
  toys: TIP_ITEMS.filter(i => ['20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30', '35', '36', '37', '42', '43', '44'].includes(i.id)),
  anal: TIP_ITEMS.filter(i => ['8', '23', '24', '25', '26', '27', '39'].includes(i.id)),
  joi: TIP_ITEMS.filter(i => ['93', '90', '52', '50', '51', '92', '99'].includes(i.id)),
};

export const CATEGORIES = [
  { id: 'flash', name: 'Flash/Show', icon: '👁️' },
  { id: 'toys', name: 'Toys/Play', icon: '🎁' },
  { id: 'action', name: 'Actions', icon: '🎬' },
  { id: 'interaction', name: 'Interaction', icon: '💬' },
  { id: 'goal', name: 'Goals', icon: '🎯' },
  { id: 'fetish', name: 'Fetish', icon: '🔥' },
  { id: 'finish', name: 'Finish/Cum', icon: '💦' },
  { id: 'quick', name: 'Quick Tips', icon: '⚡' },
];
