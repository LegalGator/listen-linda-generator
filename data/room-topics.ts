export interface RoomTopicTemplate {
  id: string;
  text: string;
  category: string;
  tags: string[];
}

export interface TopicPart {
  openers: string[];
  activities: string[];
  callsToAction: string[];
  hashtags: string[];
}

export const TOPIC_PARTS: TopicPart = {
  openers: [
    "🎮 Gaming + Vibes",
    "✨ Chill show tonight",
    "🔥 Hot & ready to play",
    "💪 Flex Friday special",
    "🎵 Music session live",
    "🎭 Roleplay fun",
    "🪢 Shibari practice",
    "🍆 BBC ready",
    "💃 Pole dancing tonight",
    "🌙 Late night vibes",
    "☀️ Morning coffee stream",
    "🍷 Wine down Wednesday",
    "🎊 Party stream!",
    "📍 Location: your dreams",
    "💦 Wet & wild tonight",
    "🎪 Circus of pleasure",
    "🌟 Star of your show",
    "💋 Kiss cam active",
    "🎯 Target: your heart",
    "⚡ Electric vibes only",
  ],
  activities: [
    "Tip menu active!",
    "Goals in progress",
    "Private shows available",
    "Join the fun!",
    "Let's play together!",
    "Requests welcome",
    "Interactive toys ON",
    "Lovense connected",
    "Countdown started",
    "Mystery prize unlocked",
    "Fan club perks active",
    "Ticket show soon",
    "Roll the dice!",
    "Spin the wheel!",
    "Token keno ready",
    "Auction starting",
    "Game night mode",
    "Q&A session open",
    "ASMR tingles",
    "Dance party vibes",
  ],
  callsToAction: [
    "Tip for requests!",
    "Subscribe for more!",
    "Follow for updates!",
    "PM for privates!",
    "Check tip menu!",
    "Join fan club!",
    "Make it rain!",
    "Be my hero!",
    "Don't be shy!",
    "Let's have fun!",
    "Your wish = my command",
    "Tokens = love",
    "Spoil me!",
    "Let's get wild!",
    "Ready to play?",
    "Come say hi!",
    "Don't miss out!",
    "Limited time!",
    "Exclusive content!",
    "VIP access available!",
  ],
  hashtags: [
    "#shibari", "#bbc", "#pole", "#toys", "#gaming", "#music",
    "#yoga", "#fitness", "#bdsm", "#domination", "#submission",
    "#lovense", "#lush", "#cumshow", "#anal", "#feet", "#pussy",
    "#ass", "#tits", "#natural", "#petite", "#curvy", "#milf",
    "#teen", "#asian", "#latina", "#ebony", "#blonde", "#brunette",
    "#redhead", "#tattooed", "#pierced", "#hairy", "#shaved",
    "#squirt", "#deepthroat", "#blowjob", "#roleplay", "#cosplay",
    "#dance", "#strip", "#oil", "#smoke", "#shower", "#outside",
    "#femdom", "#findom", "#mistress", "#slave", "#bondage",
    "#sissy", "#joi", "#sph", "#cuckold", "#taboo", "#daddy",
    "#petite", "#hunks", "#bi", "#gay", "#straight", "#trans",
    "#couple", "#group", "#private", "#hd", "#new", "#fun",
  ],
};

export const ROOM_TOPIC_TEMPLATES: RoomTopicTemplate[] = [
  { id: "1", text: "🎮 Gaming night! | Tip menu ON | Come play with me!", category: "interactive", tags: ["gaming", "fun"] },
  { id: "2", text: "🪢 Shibari session | Learning new ties | Requests welcome!", category: "niche", tags: ["shibari", "bdsm"] },
  { id: "3", text: "🎵 Music + Vibes | DJ set tonight | Tip for song requests!", category: "creative", tags: ["music", "dj"] },
  { id: "4", text: "💪 Flex & Play | Goals active! | Let's get sweaty!", category: "fitness", tags: ["fitness", "flex"] },
  { id: "5", text: "🎭 Roleplay fun | PM for customs | Your fantasy awaits!", category: "interactive", tags: ["roleplay", "custom"] },
  { id: "6", text: "🧘 Yoga stream | Tips appreciated | Namaste naughty!", category: "fitness", tags: ["yoga", "stretching"] },
  { id: "7", text: "🍆 BBC special | Interactive toys ON | Make me moan!", category: "niche", tags: ["bbc", "toys"] },
  { id: "8", text: "💃 Pole dancing | Requests open | Watch me spin!", category: "creative", tags: ["pole", "dance"] },
  { id: "9", text: "🌙 Late night vibes | Chill chat | Lovense connected", category: "mood", tags: ["chill", "lovense"] },
  { id: "10", text: "🎲 Game night! | Play with me | Winner gets a prize!", category: "interactive", tags: ["games", "fun"] },
  { id: "11", text: "🔥 Hot show tonight! | Countdown started | Don't miss out!", category: "mood", tags: ["hot", "countdown"] },
  { id: "12", text: "💦 Wet & wild | Shower show @ goal | Get your tokens ready!", category: "show", tags: ["shower", "wet"] },
  { id: "13", text: "🎪 Token Keno | Pick your numbers | Win big prizes!", category: "game", tags: ["keno", "game"] },
  { id: "14", text: "🎰 Spin the wheel | Every tip spins! | Random rewards!", category: "game", tags: ["wheel", "random"] },
  { id: "15", text: "🎟️ Ticket show @ 8pm | Limited spots | VIP access!", category: "show", tags: ["ticket", "vip"] },
  { id: "16", text: "💎 Fan club special | Exclusive content | Join today!", category: "promo", tags: ["fanclub", "exclusive"] },
  { id: "17", text: "💋 Kiss cam active | Tip for kisses | Spread the love!", category: "interactive", tags: ["kiss", "love"] },
  { id: "18", text: "⚡ Electric vibes | Lovense lush IN | Control me!", category: "interactive", tags: ["lovense", "control"] },
  { id: "19", text: "🎬 Movie night! | Naked commentary | Vote for the film!", category: "creative", tags: ["movie", "fun"] },
  { id: "20", text: "📚 Story time | AMA session | Get to know me!", category: "chat", tags: ["story", "ama"] },
  { id: "21", text: "🎤 Karaoke stream | Song requests | Tip to sing!", category: "creative", tags: ["karaoke", "music"] },
  { id: "22", text: "🎨 Art stream | Drawing live | Suggest what to draw!", category: "creative", tags: ["art", "drawing"] },
  { id: "23", text: "🍳 Cooking naked | What should I make? | Food + fun!", category: "creative", tags: ["cooking", "naked"] },
  { id: "24", text: "🛁 Bath time! | Bubbles & more | Join my bath!", category: "show", tags: ["bath", "bubbles"] },
  { id: "25", text: "🏃 Workout stream | Get fit with me | Exercise = endorphins!", category: "fitness", tags: ["workout", "fitness"] },
  { id: "26", text: "👗 Try on haul | New outfits! | Vote for your fave!", category: "show", tags: ["tryon", "outfits"] },
  { id: "27", text: "🎁 Unboxing new toys! | First test | Help me break them in!", category: "show", tags: ["unboxing", "toys"] },
  { id: "28", text: "🍷 Wine Wednesday | Tipsy vibes | Let's get silly!", category: "mood", tags: ["wine", "tipsy"] },
  { id: "29", text: "🌙 Midnight special | Secrets revealed | Late night confession!", category: "mood", tags: ["midnight", "secrets"] },
  { id: "30", text: "🎮 PS5 live | Playing [GAME] | Watch me play!", category: "gaming", tags: ["ps5", "gaming"] },
  { id: "31", text: "🎭 Cosplay night | Character: [NAME] | Roleplay enabled!", category: "niche", tags: ["cosplay", "roleplay"] },
  { id: "32", text: "🎪 Strip tease countdown | Tokens remove clothes! | Let's go!", category: "show", tags: ["strip", "countdown"] },
  { id: "33", text: "🔮 Fortune telling | Tarot readings | Tip for your future!", category: "creative", tags: ["tarot", "fortune"] },
  { id: "34", text: "💃 Dance party! | Request songs | Let's boogie!", category: "creative", tags: ["dance", "party"] },
  { id: "35", text: "🎯 Goal: Get naked! | Token countdown | Help me strip!", category: "goal", tags: ["goal", "strip"] },
  { id: "36", text: "🔥 Milestone celebration! | Thank you all! | Special show!", category: "promo", tags: ["milestone", "celebration"] },
  { id: "37", text: "🎂 Birthday month! | Special treats | Celebrate with me!", category: "promo", tags: ["birthday", "special"] },
  { id: "38", text: "🌴 Vacation vibes | Streaming from [PLACE] | Join my trip!", category: "mood", tags: ["vacation", "travel"] },
  { id: "39", text: "🎃 Theme night | Tonight: [THEME] | Get into character!", category: "niche", tags: ["theme", "costume"] },
  { id: "40", text: "💡 Idea factory | What should I do? | Your suggestions!", category: "interactive", tags: ["ideas", "suggestions"] },
  { id: "41", text: "🎵 Beat making live | Music production | Watch me create!", category: "creative", tags: ["music", "production"] },
  { id: "42", text: "🎸 Jam session | Instrument practice | Request songs!", category: "creative", tags: ["music", "instrument"] },
  { id: "43", text: "🧸 Stuffie collection | Show & tell | Cute & cuddly!", category: "chat", tags: ["stuffie", "cute"] },
  { id: "44", text: "💅 Makeup tutorial | Get ready with me | Beauty tips!", category: "creative", tags: ["makeup", "beauty"] },
  { id: "45", text: "📸 Photo shoot | Behind the scenes | Help me pick pics!", category: "creative", tags: ["photos", "bts"] },
  { id: "46", text: "🎭 Improv night | Your prompts | I act it out!", category: "interactive", tags: ["improv", "acting"] },
  { id: "47", text: "🎪 Fetish friendly | Open minded | Tell me your kinks!", category: "niche", tags: ["fetish", "kink"] },
  { id: "48", text: "🦶 Feet focus | Special requests | Pedicure show!", category: "niche", tags: ["feet", "pedicure"] },
  { id: "49", text: "🪶 ASMR tingles | Relax with me | Ear attention!", category: "niche", tags: ["asmr", "relax"] },
  { id: "50", text: "🔥 Spank bank | Tip for spanks! | Count along!", category: "interactive", tags: ["spank", "count"] },
];

export const HASHTAG_CATEGORIES = {
  body: ["#smalltits", "#bigtits", "#natural", "#petite", "#curvy", "#bbw", "#fit", "#blonde", "#brunette", "#redhead", "#tattooed", "#pierced", "#hairy", "#shaved", "#milf", "#asian", "#latina", "#ebony", "#white", "#pale"],
  activity: ["#lovense", "#lush", "#domi", "#hush", "#cum", "#squirt", "#anal", "#feet", "#dp", "#deepthroat", "#blowjob", "#roleplay", "#cosplay", "#dance", "#strip", "#oil", "#smoke", "#shower", "#outside", "#bbc"],
  theme: ["#femdom", "#findom", "#mistress", "#submissive", "#slave", "#bdsm", "#bondage", "#sissy", "#joi", "#sph", "#humiliation", "#cuckold", "#taboo", "#daddy", "#mommy", "#petplay", "#goddess", "#worship"],
  show: ["#private", "#group", "#ticket", "#voyeur", "#hidden", "#spy", "#couples", "#lesbian", "#solo", "#male", "#trans", "#gay", "#straight", "#bisexual", "#hd", "#new"],
  engagement: ["#new", "#fun", "#friendly", "#chat", "#horny", "#wet", "#cumshow", "#goal", "#countdown", "#tipping", "#tokens", "#fanclub", "#follow", "#subscribe", "#vip"],
};

export const TIME_BASED_TOPICS = {
  morning: [
    "☀️ Morning coffee & chat | Just woke up | Still sleepy!",
    "🥐 Breakfast stream | Naked cooking | Start your day right!",
    "🌅 Early bird special | Morning vibes | Fresh & ready!",
    "☕ Coffee & cum | Wake up with me | Morning wood welcome!",
  ],
  afternoon: [
    "🌞 Afternoon delight | Mid-day break | Quickie time!",
    "🍽️ Lunch break stream | Bite sized fun | Back to work after!",
    "😎 Sunny vibes | Feeling good | Come hang out!",
    "⏰ Power hour | 60 min special | Don't miss it!",
  ],
  evening: [
    "🌆 Evening entertainment | Dinner & show | Prime time!",
    "🌙 Night owl vibes | Up late | Let's get weird!",
    "🍷 Wine down | End of day | Relax with me!",
    "🎬 Main event | Tonight's the night | Big show planned!",
  ],
  lateNight: [
    "🌙 Midnight madness | Can't sleep | Neither can I!",
    "👻 After hours | Secret show | Shhh don't tell!",
    "🦇 Night creature | Up all night | Join the insomnia club!",
    "💤 Sleepy stream | Bedtime stories | Tuck me in!",
  ],
};

export const generateRandomTopic = (): string => {
  const opener = TOPIC_PARTS.openers[Math.floor(Math.random() * TOPIC_PARTS.openers.length)];
  const activity = TOPIC_PARTS.activities[Math.floor(Math.random() * TOPIC_PARTS.activities.length)];
  const cta = TOPIC_PARTS.callsToAction[Math.floor(Math.random() * TOPIC_PARTS.callsToAction.length)];
  return `${opener} | ${activity} | ${cta}`;
};

export const generateRandomHashtags = (count: number = 5): string[] => {
  const allTags = TOPIC_PARTS.hashtags;
  const shuffled = [...allTags].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
};

// Export GOAL_TEMPLATES and HASHTAG_SETS for backwards compatibility with goals/page.tsx
export const GOAL_TEMPLATES = [
  { name: 'Get Naked', target: 500, reward: 'Full nudity!' },
  { name: 'Full Show', target: 1000, reward: 'Special performance' },
  { name: 'Cum Show', target: 2000, reward: 'Finale' },
  { name: 'Private Show', target: 1500, reward: '1 min private' },
];

export const HASHTAG_SETS = HASHTAG_CATEGORIES;
