// Comprehensive Keyword Library for Listen Linda
// 50+ keywords commonly used by cam models and streamers

export interface KeywordCategory {
  id: string;
  name: string;
  icon: string;
  keywords: string[];
  description: string;
}

export const KEYWORD_LIBRARY: KeywordCategory[] = [
  {
    id: 'appearance',
    name: 'Appearance',
    icon: '💅',
    description: 'Body type, hair color, and physical traits',
    keywords: [
      'petite',
      'brunette',
      'blonde',
      'redhead',
      'ginger',
      'curvy',
      'bbw',
      'skinny',
      'fit',
      'muscle',
      'natural',
      'tattoo',
      'hairy',
      'shaved',
      'piercings',
    ],
  },
  {
    id: 'ethnicity',
    name: 'Ethnicity',
    icon: '🌍',
    description: 'Regional and ethnic identifiers',
    keywords: [
      'latina',
      'asian',
      'ebony',
      'latino',
      'german',
      'mixed',
      'ethnic',
      'exotic',
    ],
  },
  {
    id: 'actions',
    name: 'Actions',
    icon: '🔥',
    description: 'Popular performance actions',
    keywords: [
      'squirt',
      'anal',
      'cumshow',
      'blowjob',
      'deepthroat',
      'tease',
      'twerk',
      'masturbate',
      'orgasm',
      'fuckpussy',
    ],
  },
  {
    id: 'fetish',
    name: 'Fetish',
    icon: '🦴',
    description: 'Popular fetish categories',
    keywords: [
      'bdsm',
      'bondage',
      'findom',
      'cosplay',
      'pantyhose',
      'stockings',
      'heels',
      'ahegao',
      'watersports',
      'cuckold',
    ],
  },
  {
    id: 'roleplay',
    name: 'Roleplay',
    icon: '🎭',
    description: 'Costume and scenario roles',
    keywords: [
      'maid',
      'nurse',
      'teacher',
      'schoolgirl',
      'secretary',
      'police',
      'doctor',
      'daddy',
      'mistress',
      'sissy',
    ],
  },
  {
    id: 'performance',
    name: 'Performance',
    icon: '🎬',
    description: 'Show style and interaction types',
    keywords: [
      'private',
      'pvt',
      'c2c',
      'joi',
      'lovense',
      'lush',
      'smoking',
      'dildo',
      'fuckmachine',
      'vibrator',
    ],
  },
  {
    id: 'relationship',
    name: 'Relationship',
    icon: '💕',
    description: 'Dynamic and connection styles',
    keywords: [
      'girlfriend',
      'gfe',
      'couple',
      'lesbian',
      'daddysgirl',
      'submissive',
      'dominant',
    ],
  },
  {
    id: 'age',
    name: 'Age',
    icon: '📅',
    description: 'Age-related categories',
    keywords: [
      'teen',
      'milf',
      'mature',
      'young',
      '18',
      '19',
      '20',
    ],
  },
  {
    id: 'aesthetic',
    name: 'Aesthetic',
    icon: '✨',
    description: 'Visual style and vibe',
    keywords: [
      'goth',
      'softgirl',
      'egirl',
      'alt',
      'kawaii',
      'pastel',
      'pink',
      'cute',
    ],
  },
  {
    id: 'special',
    name: 'Special',
    icon: '🌟',
    description: 'Special events and occasions',
    keywords: [
      'halloween',
      'christmas',
      'birthday',
      'new',
      'holiday',
    ],
  },
];

// Flat list of all keywords for quick access
export const ALL_KEYWORDS = KEYWORD_LIBRARY.flatMap(cat => cat.keywords);

// Popular keyword combinations for content generation
export const POPULAR_COMBINATIONS = [
  'brunette petite',
  'blonde teen',
  'latina bigass',
  'ebony bbw',
  'asian cute',
  'redhead goth',
  'ginger cosplay',
  'petite joi',
  'curvy fitness',
  'muscle dominant',
];
