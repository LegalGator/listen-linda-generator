export interface PlatformFormat {
  id: string;
  name: string;
  type: 'cam' | 'subscription' | 'gaming' | 'hybrid';
  menuFormat: string;
  goalFormat: string;
  formatExample: string[];
  platformFee: string;
  payoutInfo: string;
  tips: string[];
  color: string;
}

export const PLATFORMS: PlatformFormat[] = [
  {
    id: 'chaturbate',
    name: 'Chaturbate',
    type: 'cam',
    menuFormat: 'tokens|action (one per line)',
    goalFormat: 'target|reward',
    formatExample: [
      '50|Flash Tits',
      '100|Spank Ass',
      '200|Pole Dance',
      '--- Goals ---',
      '500|Get Naked',
      '1000|Cum Show'
    ],
    platformFee: '20% of tips, 30% of private shows',
    payoutInfo: 'Weekly payouts, minimum $50',
    tips: [
      'Use apps like Dorothy\'s UltraApp for all-in-one features',
      'Prime time: 7pm-11pm EST',
      'Hashtags help with discoverability'
    ],
    color: '#ff4757'
  },
  {
    id: 'stripchat',
    name: 'Stripchat',
    type: 'cam',
    menuFormat: 'tokens action (space separated)',
    goalFormat: 'target: reward',
    formatExample: [
      '50 Flash',
      '100 Spank',
      '200 Pole Dance',
      '--- Goals ---',
      '500: Get Naked',
      '1000: Cum Show'
    ],
    platformFee: '20-25% depending on earnings',
    payoutInfo: 'Weekly payouts, multiple payment options',
    tips: [
      'Use "Tip Menu" and "Goal" widgets',
      'Contests run frequently with bonus tokens',
      'Interactive toys work great here'
    ],
    color: '#f39c12'
  },
  {
    id: 'fansly',
    name: 'Fansly',
    type: 'subscription',
    menuFormat: 'Price tiers ($X for Y)',
    goalFormat: 'Subscription/follower goals',
    formatExample: [
      'Tip Menu (tips):',
      '$5 - Flash',
      '$10 - Custom pic',
      '$20 - Custom video (1 min)',
      '',
      'Subscription Tiers:',
      '$5/mo - Basic access',
      '$15/mo - Exclusive content',
      '$30/mo - VIP + customs'
    ],
    platformFee: '20% of all earnings',
    payoutInfo: 'Monthly payouts, minimum $20',
    tips: [
      'Schedule posts to keep feed active',
      'Offer PPV content to free followers',
      'Use polls to engage subscribers'
    ],
    color: '#3498db'
  },
  {
    id: 'onlyfans',
    name: 'OnlyFans',
    type: 'subscription',
    menuFormat: '$amount for action',
    goalFormat: 'Subscription/follower goals',
    formatExample: [
      'Tip Menu:',
      '$5 = Flash pic',
      '$10 = Spank video',
      '$20 = Custom request',
      '',
      'PPV Messages:',
      'Locked content: $5-$50'
    ],
    platformFee: '20% of all earnings',
    payoutInfo: 'Monthly payouts, 7-21 day hold',
    tips: [
      'Post consistently (1-2x daily)',
      'Use stories for engagement',
      'PPV messages = 60-80% of earnings for many creators'
    ],
    color: '#00aff0'
  },
  {
    id: 'camsoda',
    name: 'Camsoda',
    type: 'cam',
    menuFormat: 'tokens|action',
    goalFormat: 'target|reward',
    formatExample: [
      '50|Flash',
      '100|Spank',
      '200|Toy Play',
      '--- Goals ---',
      '500|Get Naked'
    ],
    platformFee: '20-30%',
    payoutInfo: 'Weekly payouts',
    tips: [
      'Great for fetish content',
      'Virtual reality streaming available',
      'Promotional tools built-in'
    ],
    color: '#9b59b6'
  },
  {
    id: 'sinparty',
    name: 'Sinparty',
    type: 'hybrid',
    menuFormat: '€amount - action',
    goalFormat: 'Euro-based goals',
    formatExample: [
      '€5 - Flash',
      '€10 - Spank',
      '€20 - Custom request',
      '',
      'Monthly subscription: €10-50'
    ],
    platformFee: '20%',
    payoutInfo: 'Monthly payouts, Euro-based',
    tips: [
      'Popular in European market',
      'Both cam and subscription features',
      'Multi-language support'
    ],
    color: '#e74c3c'
  },
  {
    id: 'joystick',
    name: 'Joystick',
    type: 'gaming',
    menuFormat: 'tokens: action',
    goalFormat: 'token goals',
    formatExample: [
      '10: Shoutout',
      '50: Flash',
      '100: Game with me',
      '',
      'Goals:',
      '500: Special show'
    ],
    platformFee: '20-25%',
    payoutInfo: 'Weekly payouts',
    tips: [
      'Gaming-focused audience',
      'Play games while streaming',
      'Combine gaming + adult content'
    ],
    color: '#2ecc71'
  }
];

export const PLATFORM_COMPARISON = [
  { feature: 'Tip Menu Support', chaturbate: 'Yes', stripchat: 'Yes', fansly: 'Tips only', onlyfans: 'Tips only', camsoda: 'Yes', sinparty: 'Tips', joystick: 'Yes' },
  { feature: 'Goal Tracking', chaturbate: 'Yes (apps)', stripchat: 'Yes', fansly: 'Limited', onlyfans: 'No', camsoda: 'Yes', sinparty: 'Limited', joystick: 'Yes' },
  { feature: 'Subscription', chaturbate: 'Fan Club', stripchat: 'Yes', fansly: 'Primary', onlyfans: 'Primary', camsoda: 'Limited', sinparty: 'Yes', joystick: 'No' },
  { feature: 'Private Shows', chaturbate: 'Yes', stripchat: 'Yes', fansly: 'No', onlyfans: 'No', camsoda: 'Yes', sinparty: 'No', joystick: 'No' },
  { feature: 'Interactive Toys', chaturbate: 'Lovense', stripchat: 'Lovense', fansly: 'No', onlyfans: 'No', camsoda: 'Yes', sinparty: 'No', joystick: 'Limited' },
  { feature: 'Mobile Streaming', chaturbate: 'Yes', stripchat: 'Yes', fansly: 'Upload', onlyfans: 'Upload', camsoda: 'Yes', sinparty: 'Yes', joystick: 'Yes' },
];

export function formatForPlatform(items: { name: string; tip: number }[], platformId: string): string {
  const platform = PLATFORMS.find(p => p.id === platformId);
  if (!platform) {
    return items.map(i => `${i.tip}|${i.name}`).join('\n');
  }

  switch (platformId) {
    case 'chaturbate':
    case 'camsoda':
      return items.map(i => `${i.tip}|${i.name}`).join('\n');
    case 'stripchat':
      return items.map(i => `${i.tip} ${i.name}`).join('\n');
    case 'fansly':
    case 'onlyfans':
      return items.map(i => `$${Math.ceil(i.tip / 20)} = ${i.name}`).join('\n');
    case 'sinparty':
      return items.map(i => `€${Math.ceil(i.tip / 22)} - ${i.name}`).join('\n');
    case 'joystick':
      return items.map(i => `${i.tip}: ${i.name}`).join('\n');
    default:
      return items.map(i => `${i.tip}|${i.name}`).join('\n');
  }
}

export const TOKEN_CONVERSION = {
  chaturbate: { tokenValue: 0.05, currency: 'USD' },
  stripchat: { tokenValue: 0.05, currency: 'USD' },
  camsoda: { tokenValue: 0.05, currency: 'USD' },
  joystick: { tokenValue: 0.05, currency: 'USD' },
};
