export interface ReferenceCard {
  id: string;
  title: string;
  category: 'pricing' | 'setup' | 'checklist' | 'emergency';
  content: ReferenceItem[];
  tips?: string[];
}

export interface ReferenceItem {
  label: string;
  value: string;
  notes?: string;
}

export const REFERENCE_CARDS: ReferenceCard[] = [
  {
    id: 'token-pricing',
    title: 'Token Pricing Guide',
    category: 'pricing',
    content: [
      { label: 'Token Value', value: '1 token ≈ $0.05 USD', notes: 'After platform cut, you get ~$0.04' },
      { label: 'Quick Flash', value: '30-50 tokens', notes: '$1.50-$2.50' },
      { label: 'Body Part Flash', value: '50-100 tokens', notes: '$2.50-$5' },
      { label: 'Spank/Slap', value: '20-50 tokens', notes: '$1-$2.50' },
      { label: 'Pole Dance', value: '75-150 tokens', notes: '$3.75-$7.50' },
      { label: 'Toy Play', value: '100-250 tokens', notes: '$5-$12.50' },
      { label: 'Get Naked', value: '300-500 tokens', notes: '$15-$25' },
      { label: 'Private Show', value: '300-600 tokens', notes: 'Per 15 min' },
      { label: 'Cum Show', value: '1000-3000 tokens', notes: 'Grand finale' },
      { label: 'Custom Video', value: '500-2000 tokens', notes: 'Varies by length' }
    ],
    tips: [
      'Start lower when building audience',
      'Raise prices as you gain followers',
      'Special events = premium pricing'
    ]
  },
  {
    id: 'platform-fees',
    title: 'Platform Fee Comparison',
    category: 'pricing',
    content: [
      { label: 'Chaturbate', value: '20-30%', notes: '20% tips, 30% privates' },
      { label: 'Stripchat', value: '20-25%', notes: 'Decreases with earnings' },
      { label: 'OnlyFans', value: '20%', notes: 'Flat rate' },
      { label: 'Fansly', value: '20%', notes: 'Flat rate' },
      { label: 'Camsoda', value: '20-30%', notes: 'Varies by type' },
      { label: 'Sinparty', value: '20%', notes: 'Euro-based' }
    ],
    tips: [
      'Multi-platform = more revenue streams',
      'Subscription platforms = stable income',
      'Cam sites = higher variance but potential for big tips'
    ]
  },
  {
    id: 'pre-stream-checklist',
    title: 'Pre-Stream Checklist',
    category: 'checklist',
    content: [
      { label: 'Camera', value: 'Check angle & focus', notes: 'Test in preview' },
      { label: 'Lighting', value: 'Ring light on, no shadows', notes: 'Check skin tones' },
      { label: 'Audio', value: 'Mic test, no echo', notes: 'Speak normally to test' },
      { label: 'Internet', value: 'Speed test, ethernet preferred', notes: '5+ Mbps upload' },
      { label: 'Apps Loaded', value: 'Tip menu, goals, etc.', notes: 'Test all work' },
      { label: 'Tip Menu', value: 'Set and visible', notes: 'Check prices' },
      { label: 'Goals Set', value: 'Target amounts configured', notes: 'Reset if needed' },
      { label: 'Toys Ready', value: 'Charged, connected, tested', notes: 'Lovense paired' },
      { label: 'Outfit', value: 'What you planned', notes: 'Have backup ready' },
      { label: 'Props', value: 'Toys, pole, etc. in position', notes: 'Within reach' },
      { label: 'Water', value: 'Hydration nearby', notes: 'Long streams need it' },
      { label: 'Phone Away', value: 'Distractions minimized', notes: 'Focus on viewers' }
    ]
  },
  {
    id: 'post-stream-checklist',
    title: 'Post-Stream Checklist',
    category: 'checklist',
    content: [
      { label: 'Thank Viewers', value: 'In chat before leaving', notes: 'Builds loyalty' },
      { label: 'Record Stats', value: 'Tips, viewers, new followers', notes: 'Track progress' },
      { label: 'Save Menu', value: 'Export if changed', notes: 'For next time' },
      { label: 'Update Goals', value: 'Reset for next stream', notes: 'Fresh start' },
      { label: 'Social Media', value: 'Post teaser/thank you', notes: 'Cross-promote' },
      { label: 'Upload Content', value: 'Clips to OF/Fansly', notes: 'Repurpose' },
      { label: 'Rest', value: 'Take care of yourself', notes: 'Hydrate, stretch' }
    ]
  },
  {
    id: 'dorothys-ultraapp-setup',
    title: 'Dorothy\'s UltraApp Setup',
    category: 'setup',
    content: [
      { label: 'Step 1', value: 'Apps & Bots → Search "UltraApp"', notes: 'Click "Launch App"' },
      { label: 'Step 2', value: 'Click Settings (gear icon)', notes: 'Opens configuration' },
      { label: 'Step 3', value: 'Find Tip Menu section', notes: 'Scroll down' },
      { label: 'Step 4', value: 'Paste menu items', notes: 'Format: tokens|action' },
      { label: 'Step 5', value: 'Set Goals in Goals section', notes: 'Format: target|reward' },
      { label: 'Step 6', value: 'Configure other features', notes: 'Lovense, notices, etc.' },
      { label: 'Step 7', value: 'Click Save Settings', notes: 'At bottom of page' },
      { label: 'Step 8', value: 'Test with a small tip', notes: 'Verify it works' }
    ]
  },
  {
    id: 'crazygoal-setup',
    title: 'CrazyGoal Setup',
    category: 'setup',
    content: [
      { label: 'Step 1', value: 'Apps & Bots → Search "CrazyGoal"', notes: 'Add to room' },
      { label: 'Step 2', value: 'Click Settings', notes: 'Gear icon' },
      { label: 'Step 3', value: 'Set Goal Amount', notes: 'Token target' },
      { label: 'Step 4', value: 'Set Goal Description', notes: 'What happens at goal' },
      { label: 'Step 5', value: 'Add multiple goals (optional)', notes: 'Goal 1, Goal 2, etc.' },
      { label: 'Step 6', value: 'Save Settings', notes: 'Ready to go!' }
    ]
  },
  {
    id: 'lovense-setup',
    title: 'Lovense Toy Setup',
    category: 'setup',
    content: [
      { label: 'Step 1', value: 'Download Lovense Connect app', notes: 'On phone/tablet' },
      { label: 'Step 2', value: 'Turn on toy (hold button)', notes: 'Wait for light' },
      { label: 'Step 3', value: 'Pair via Bluetooth in app', notes: 'Select your toy' },
      { label: 'Step 4', value: 'Connect to same WiFi', notes: 'Phone and streaming device' },
      { label: 'Step 5', value: 'On CB: Add Lovense app', notes: 'Apps & Bots section' },
      { label: 'Step 6', value: 'Enter connection code', notes: 'From Lovense app' },
      { label: 'Step 7', value: 'Test with tip', notes: 'Tip yourself to verify' },
      { label: 'Step 8', value: 'Set tip levels', notes: '10=low, 50=medium, 100=high' }
    ]
  },
  {
    id: 'emergency-guide',
    title: 'Emergency Troubleshooting',
    category: 'emergency',
    content: [
      { label: 'Stream Crashes', value: 'Don\'t panic, reconnect', notes: 'Viewers will wait' },
      { label: 'Audio Cuts Out', value: 'Check mute button first', notes: 'Then cable/connection' },
      { label: 'Video Freezes', value: 'Reduce quality, check CPU', notes: 'Close other apps' },
      { label: 'App Stops Working', value: 'Refresh page, re-add app', notes: 'Keep menu saved' },
      { label: 'Lovense Disconnects', value: 'Re-pair in app', notes: 'Keep charging nearby' },
      { label: 'Internet Drops', value: 'Mobile hotspot backup', notes: 'Let viewers know' },
      { label: 'Unwanted Viewer', value: 'Ban/silence immediately', notes: 'Don\'t engage' },
      { label: 'Forgot to Start App', value: 'Start mid-stream', notes: 'Better late than never' }
    ],
    tips: [
      'Keep backup equipment ready',
      'Have mod who can help manage chat',
      'Post on social if extended outage',
      'Don\'t stress - viewers understand'
    ]
  }
];

export const QUICK_TIPS = [
  'Greet everyone by name when they enter',
  'Thank tippers immediately and by name',
  'Ask questions to engage chat',
  'Set mini-goals to keep momentum',
  'Change positions/angles every 10-15 min',
  'Music keeps energy up - take requests',
  'Be consistent with schedule',
  'Cross-promote on social media',
  'Save your best tip menus for reuse',
  'Take breaks during long streams'
];
