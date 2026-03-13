export interface DaySchedule {
  day: string;
  slots: TimeSlot[];
}

export interface TimeSlot {
  time: string;
  platform: string;
  theme: string;
  notes: string;
}

export interface ThemeDay {
  day: string;
  theme: string;
  description: string;
  hashtags: string[];
  outfitIdeas: string[];
  activityIdeas: string[];
}

export const WEEKLY_THEMES: ThemeDay[] = [
  {
    day: 'Monday',
    theme: 'Manic Monday',
    description: 'Start the week with energy!',
    hashtags: ['#manicmonday', '#newweek', '#freshstart'],
    outfitIdeas: ['Business casual', 'Secretary look', 'Office attire'],
    activityIdeas: ['Q&A to start the week', 'New content preview', 'Goal setting with viewers']
  },
  {
    day: 'Tuesday',
    theme: 'Tit Tuesday',
    description: 'Focus on upper body appreciation',
    hashtags: ['#tittuesday', '#boobs', '#breasts'],
    outfitIdeas: ['Low cut top', 'Sheer lingerie', 'Pasties'],
    activityIdeas: ['Oil show', 'Bouncing/jumping', 'Close-ups']
  },
  {
    day: 'Wednesday',
    theme: 'Hump Day / Wellness Wednesday',
    description: 'Mid-week energy - wellness or naughty!',
    hashtags: ['#humpday', '#wellnesswednesday', '#yoga'],
    outfitIdeas: ['Yoga pants', 'Athletic wear', 'Or go the other way...'],
    activityIdeas: ['Yoga session', 'Workout stream', 'Or "hump" themed content']
  },
  {
    day: 'Thursday',
    theme: 'Thirsty Thursday',
    description: 'End of week is near, get thirsty!',
    hashtags: ['#thirstythursday', '#thirst', '#wet'],
    outfitIdeas: ['Wet t-shirt ready', 'Swimwear', 'Shower-ready'],
    activityIdeas: ['Drink games', 'Shower show teaser', 'Get tipsy and chat']
  },
  {
    day: 'Friday',
    theme: 'Fetish Friday',
    description: 'Explore kinks and fetishes',
    hashtags: ['#fetishfriday', '#kink', '#bdsm'],
    outfitIdeas: ['Latex', 'Leather', 'Lingerie', 'Costume'],
    activityIdeas: ['Fetish Q&A', 'Try something new', 'Shibari demo', 'Dom/sub roleplay']
  },
  {
    day: 'Saturday',
    theme: 'Super Saturday',
    description: 'Big show night!',
    hashtags: ['#saturdayspecial', '#weekend', '#partystream'],
    outfitIdeas: ['Glam', 'Full makeup', 'Special outfit'],
    activityIdeas: ['Long show', 'Special event', 'Collab', 'Party vibes']
  },
  {
    day: 'Sunday',
    theme: 'Seductive Sunday / Chill Sunday',
    description: 'Relax or seduce, your choice',
    hashtags: ['#sundayfunday', '#chill', '#seduction'],
    outfitIdeas: ['Pajamas', 'Lazy sexy', 'Or dress up'],
    activityIdeas: ['Chill chat', 'Movie night', 'Story time', 'AMA']
  }
];

export const DEFAULT_SCHEDULE: DaySchedule[] = [
  { day: 'Monday', slots: [
    { time: '7:00 PM', platform: 'Chaturbate', theme: 'Manic Monday', notes: 'Q&A + goals' }
  ]},
  { day: 'Tuesday', slots: [
    { time: '7:00 PM', platform: 'Chaturbate', theme: 'Tit Tuesday', notes: 'Oil show' }
  ]},
  { day: 'Wednesday', slots: [
    { time: '6:00 PM', platform: 'Stripchat', theme: 'Hump Day', notes: 'Yoga stream' },
    { time: '9:00 PM', platform: 'Chaturbate', theme: 'Hump Day', notes: 'Main show' }
  ]},
  { day: 'Thursday', slots: [
    { time: '8:00 PM', platform: 'Chaturbate', theme: 'Thirsty Thursday', notes: 'Drinking + chat' }
  ]},
  { day: 'Friday', slots: [
    { time: '7:00 PM', platform: 'Chaturbate', theme: 'Fetish Friday', notes: 'Shibari + kinks' }
  ]},
  { day: 'Saturday', slots: [
    { time: '6:00 PM', platform: 'Chaturbate', theme: 'Super Saturday', notes: 'Long show' }
  ]},
  { day: 'Sunday', slots: [
    { time: '5:00 PM', platform: 'Fansly', theme: 'Chill Sunday', notes: 'Post content' },
    { time: '8:00 PM', platform: 'Chaturbate', theme: 'Chill Sunday', notes: 'Relaxed stream' }
  ]}
];

export const SPECIAL_EVENTS = [
  { month: 'January', events: ['New Year specials', 'Resolution shows'] },
  { month: 'February', events: ['Valentine\'s Day (big event)', 'Galentine\'s'] },
  { month: 'March', events: ['St Patrick\'s Day', 'Spring themes'] },
  { month: 'April', events: ['Easter', 'April Fools', 'Spring break'] },
  { month: 'May', events: ['Mother\'s Day themes', 'Memorial Day'] },
  { month: 'June', events: ['Pride Month (big)', 'Summer starts'] },
  { month: 'July', events: ['Independence Day', 'Summer specials'] },
  { month: 'August', events: ['Back to school themes', 'Summer ending'] },
  { month: 'September', events: ['Fall themes', 'Football season'] },
  { month: 'October', events: ['Halloween (huge event)', 'Spooky all month'] },
  { month: 'November', events: ['Thanksgiving', 'Cozy vibes'] },
  { month: 'December', events: ['Holiday season (huge)', 'Christmas', 'New Year\'s Eve'] }
];

export const MILESTONE_TEMPLATES = [
  { type: 'followers', label: 'Followers', targets: [100, 500, 1000, 2500, 5000, 10000] },
  { type: 'tips', label: 'Daily Tips', targets: [500, 1000, 2500, 5000, 10000] },
  { type: 'members', label: 'Channel Members', targets: [10, 25, 50, 100, 250, 500] },
  { type: 'privates', label: 'Private Shows', targets: [5, 10, 25, 50, 100] },
  { type: 'hours', label: 'Stream Hours', targets: [10, 50, 100, 250, 500, 1000] }
];
