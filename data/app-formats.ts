export interface AppFormat {
  id: string;
  name: string;
  users: number;
  description: string;
  menuFormat: string;
  goalFormat: string;
  example: string[];
  notes: string;
  features: string[];
}

export const APP_FORMATS: AppFormat[] = [
  {
    id: "ticket-show",
    name: "Ticket Show",
    users: 304,
    description: "Paid ticket shows - viewers pay to access hidden content",
    menuFormat: "N/A - uses ticket price",
    goalFormat: "N/A",
    example: ["Ticket Price: 100 tokens", "Show Duration: 30 minutes"],
    notes: "Set ticket price in app settings. Viewers pay once to access.",
    features: ["Ticket sales", "Auto start/stop", "Hidden show"]
  },
  {
    id: "ticket-show-automated",
    name: "Ticket Show - Automated",
    users: 167,
    description: "Automated ticket shows with auto-start functionality",
    menuFormat: "N/A - uses ticket price",
    goalFormat: "N/A",
    example: ["Ticket Price: 150 tokens", "Auto-start at: 50 tickets"],
    notes: "Automatically starts show when ticket goal is reached.",
    features: ["Auto-start", "Ticket tracking", "Show timer"]
  },
  {
    id: "webmodels",
    name: "WEBMODELS",
    users: 151,
    description: "Premium animated panels for your room",
    menuFormat: "Panel-based input",
    goalFormat: "Panel-based input",
    example: ["Custom panel design", "Animated graphics"],
    notes: "Premium panels with anti-spam features. Visual focused.",
    features: ["Custom panels", "Animations", "Anti-spam"]
  },
  {
    id: "dorothys-ultraapp",
    name: "Dorothy's UltraApp",
    users: 85,
    description: "All-in-one: Ticket Show, Goals, Menu, Lovense support",
    menuFormat: "tokens|action (one per line)",
    goalFormat: "target|goal name",
    example: ["50|Flash", "100|Spank", "200|Private tease", "--- Goals ---", "500|Get naked", "1000|Cum show"],
    notes: "Most comprehensive all-in-one app. Supports everything.",
    features: ["Tip menu", "Goals", "Ticket show", "Lovense", "Notices"]
  },
  {
    id: "crazygoal",
    name: "CrazyGoal",
    users: 90,
    description: "Simple goal tracking with visual progress bar",
    menuFormat: "N/A",
    goalFormat: "target|reward description",
    example: ["500|Get naked!", "1000|Oil show", "2000|Cum show"],
    notes: "Focus on goals only. Clean visual progress bar.",
    features: ["Goal tracking", "Progress bar", "Auto-reset"]
  },
  {
    id: "ohmibod-sex7284",
    name: "OhMiBod_sex7284",
    users: 90,
    description: "Toy control app for OhMiBod devices",
    menuFormat: "Level|Intensity|Duration",
    goalFormat: "target|toy action",
    example: ["10|Low|5sec", "50|Medium|10sec", "100|High|30sec", "500|Ultra|1min"],
    notes: "Set vibration levels and durations for tip amounts.",
    features: ["Toy control", "Vibration levels", "Duration settings"]
  },
  {
    id: "lovense-lush-tip-image",
    name: "Lovense lush - tip image",
    users: 66,
    description: "Lovense integration with visual tip images",
    menuFormat: "tokens|action with toy",
    goalFormat: "target|toy goal",
    example: ["10|Buzz 2sec", "50|Wave 10sec", "100|Pulse 30sec", "500|Earthquake 1min"],
    notes: "Combine toy control with visual feedback.",
    features: ["Lovense control", "Visual tips", "Custom images"]
  },
  {
    id: "tip-goal-countdown",
    name: "Tip Goal: Countdown",
    users: 66,
    description: "Countdown style goals - counts down to zero",
    menuFormat: "N/A",
    goalFormat: "start_amount|goal name",
    example: ["1000|Countdown to cum show", "Start with: 1000", "Tip to reduce!"],
    notes: "Different from regular goals - tips reduce the number.",
    features: ["Countdown style", "Visual timer", "Urgency builder"]
  },
  {
    id: "keep-it-going",
    name: "Keep It Going",
    users: 72,
    description: "Tips keep the show going - stop tipping and show ends",
    menuFormat: "N/A",
    goalFormat: "threshold|time extension",
    example: ["Per 100 tokens = 1 minute extra", "Minimum: 100 tokens/min"],
    notes: "Creates urgency - viewers must keep tipping to continue.",
    features: ["Time extension", "Urgency", "Auto-stop"]
  },
  {
    id: "countdown-tip-goal",
    name: "Countdown Tip Goal",
    users: 71,
    description: "Countdown timer with goal rewards",
    menuFormat: "N/A",
    goalFormat: "target|reward",
    example: ["Goal: 500 for strip", "Timer: 10 minutes", "Reach goal before timer!"],
    notes: "Combine countdown with goals for excitement.",
    features: ["Timer", "Goals", "Time pressure"]
  },
  {
    id: "goal-hidden-show",
    name: "GOAL and HIDDEN SHOW",
    users: 71,
    description: "Goals plus hidden/cam show functionality",
    menuFormat: "tokens|action",
    goalFormat: "target|reward",
    example: ["500|Get naked", "1000|Hidden show access", "Hidden show: 200 tokens"],
    notes: "Goals unlock hidden content access.",
    features: ["Goals", "Hidden shows", "Access control"]
  },
  {
    id: "lovense-lush",
    name: "Lovense Lush",
    users: 57,
    description: "Standard Lovense Lush integration",
    menuFormat: "tokens|vibration level",
    goalFormat: "target|toy action",
    example: ["1|Low vibration", "10|Medium", "50|High", "100|Ultra"],
    notes: "Standard Lovense toy control app.",
    features: ["Toy control", "Level settings", "Real-time response"]
  },
  {
    id: "goalcounter-mmb",
    name: "GoalCounter-MMB v2.2",
    users: 55,
    description: "Simple auto-reset goal counter",
    menuFormat: "N/A",
    goalFormat: "target|reward",
    example: ["Goal: 500 - Get Naked", "Auto-resets when reached"],
    notes: "Simple, clean goal counter with auto-reset.",
    features: ["Auto-reset", "Counter", "Simple setup"]
  },
  {
    id: "tip-multi-goal-extended",
    name: "Tip Multi Goal Extended",
    users: 47,
    description: "Multiple sequential goals with extended options",
    menuFormat: "N/A",
    goalFormat: "target|reward (one per goal)",
    example: ["Goal 1: 100|Flash", "Goal 2: 250|Topless", "Goal 3: 500|Naked", "Goal 4: 1000|Cum show"],
    notes: "Set up multiple goals that progress sequentially.",
    features: ["Multiple goals", "Progression", "Extended options"]
  },
  {
    id: "dorothys-tip-goals",
    name: "Dorothy's Tip Goals",
    users: 38,
    description: "Single or multi-goal app with personalization",
    menuFormat: "tokens|action",
    goalFormat: "target|reward",
    example: ["500|Get naked", "1000|Oil show", "2000|Cum show"],
    notes: "Clean goal app with lots of customization.",
    features: ["Single/Multi goals", "Customization", "Notices"]
  },
];

export const FORMAT_HELPERS = {
  standardFormat: "tokens|action",
  example: "50|Flash Tits",
  tip: "Copy and paste directly into the app's menu items field",
};

export function formatForApp(items: { name: string; tip: number }[], appId: string): string {
  const app = APP_FORMATS.find(a => a.id === appId);
  if (!app) {
    return items.map(i => `${i.tip}|${i.name}`).join('\n');
  }
  
  if (app.menuFormat === "N/A - uses ticket price" || app.menuFormat === "N/A") {
    return "This app does not use tip menus. Configure in app settings.";
  }
  
  return items.map(i => `${i.tip}|${i.name}`).join('\n');
}
