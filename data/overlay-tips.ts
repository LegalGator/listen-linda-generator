export interface OverlayTip {
  id: string;
  category: string;
  title: string;
  description: string;
  tips: string[];
}

export const OVERLAY_TIPS: OverlayTip[] = [
  {
    id: "colors",
    category: "Colors",
    title: "Color Palette Selection",
    description: "Choose colors that match your brand and are easy to read",
    tips: [
      "Use high contrast: light text on dark background or vice versa",
      "Limit to 2-3 main colors for consistency",
      "Red/orange creates urgency for goals and tip menus",
      "Blue/purple creates calm, trustworthy vibes",
      "Pink/magenta is popular for adult streaming aesthetics",
      "Avoid neon colors - they strain the eyes",
      "Test readability on mobile devices",
      "Match colors to your room theme/outfit",
    ]
  },
  {
    id: "fonts",
    category: "Typography",
    title: "Font Selection & Readability",
    description: "Choose fonts that are readable and match your brand",
    tips: [
      "Sans-serif fonts are most readable on screen (Arial, Helvetica, Roboto)",
      "Avoid decorative/script fonts for main text",
      "Use 16-24px minimum for body text",
      "Larger text (28-36px) for headers and goals",
      "Bold important numbers (token counts, prices)",
      "Maximum 2 different fonts in your overlay",
      "Monospace fonts work great for token counters",
      "Test font readability at different stream resolutions",
    ]
  },
  {
    id: "layout",
    category: "Layout",
    title: "Overlay Layout Best Practices",
    description: "Position elements for maximum visibility without blocking content",
    tips: [
      "Place tip menu on the side (left or right)",
      "Goals work best at top or bottom center",
      "Don't cover your face/main content area",
      "Leave margins - don't push text to edges",
      "Group related information together",
      "Use rounded corners for softer, modern look",
      "Add subtle backgrounds/shadows behind text",
      "Mobile viewers see less - test responsive layout",
    ]
  },
  {
    id: "goals",
    category: "Goals",
    title: "Goal Display Design",
    description: "Make goals visible and motivating",
    tips: [
      "Progress bars are essential - show visual progress",
      "Include: current amount, target, and remaining",
      "Use animations when goals are reached",
      "Color-code progress (red→yellow→green)",
      "Show reward description clearly",
      "Add countdown for time-sensitive goals",
      "Celebrate milestones (25%, 50%, 75%)",
      "Multiple goals should be numbered clearly",
    ]
  },
  {
    id: "tip-menu",
    category: "Tip Menu",
    title: "Tip Menu Design",
    description: "Create scannable, easy-to-read tip menus",
    tips: [
      "List items from lowest to highest price",
      "Use consistent formatting: 'Action - XX tokens'",
      "Highlight popular items with color or emoji",
      "Group items by category if menu is long",
      "Keep menu updated during stream",
      "Use icons/emojis for quick scanning",
      "Consider separate menus for different activities",
      "Maximum 15-20 items visible at once",
    ]
  },
  {
    id: "branding",
    category: "Branding",
    title: "Brand Consistency",
    description: "Create a recognizable, professional brand",
    tips: [
      "Use same stage name across all platforms",
      "Create a simple logo or watermark",
      "Consistent color scheme everywhere (CB, OF, socials)",
      "Same profile pic/banner style across platforms",
      "Create signature intro/outro for streams",
      "Develop catchphrases or taglines",
      "Regular posting schedule = brand reliability",
      "Branded overlay templates save time",
    ]
  },
  {
    id: "obs-setup",
    category: "Technical",
    title: "OBS Setup Tips",
    description: "Technical tips for OBS stream overlays",
    tips: [
      "Use Text (GDI+) source for dynamic text from files",
      "Browser source for web-based overlays (StreamElements)",
      "Create scene collections for different show types",
      "Set up hotkeys for common actions",
      "Use image slideshow for rotating ads/info",
      "Test audio levels before going live",
      "Use 1920x1080 canvas for standard HD",
      "Enable preview stream to check overlay placement",
    ]
  },
  {
    id: "animations",
    category: "Animations",
    title: "Animation & Effects",
    description: "Add movement to engage viewers",
    tips: [
      "Subtle animations are better than flashy ones",
      "Animate on goal progress/milestones",
      "Tip alerts should be quick (2-3 seconds)",
      "Pulse effect on 'Tip Now' buttons",
      "Fade in/out for text changes",
      "Don't overuse - can be distracting",
      "Test animations don't cause lag",
      "CSS animations work well in browser sources",
    ]
  },
];

export const COLOR_PALETTES = [
  {
    name: "Passion Red",
    primary: "#ff4757",
    secondary: "#2f3542",
    accent: "#ffa502",
    background: "#1a1a2e",
    text: "#ffffff",
    description: "Bold, energetic, attention-grabbing"
  },
  {
    name: "Ocean Blue",
    primary: "#3742fa",
    secondary: "#1e3799",
    accent: "#0fbcf9",
    background: "#0a1128",
    text: "#ffffff",
    description: "Calm, trustworthy, professional"
  },
  {
    name: "Purple Rain",
    primary: "#9c88ff",
    secondary: "#6c5ce7",
    accent: "#fd79a8",
    background: "#2d1b4e",
    text: "#ffffff",
    description: "Sensual, mysterious, luxurious"
  },
  {
    name: "Pink Paradise",
    primary: "#ff6b9d",
    secondary: "#c44569",
    accent: "#ffb8d0",
    background: "#1a1a2e",
    text: "#ffffff",
    description: "Feminine, playful, sweet"
  },
  {
    name: "Neon Night",
    primary: "#00ff88",
    secondary: "#00ccff",
    accent: "#ff00ff",
    background: "#0d0d0d",
    text: "#ffffff",
    description: "Cyber, modern, edgy"
  },
  {
    name: "Golden Glow",
    primary: "#f9ca24",
    secondary: "#f0932b",
    accent: "#ffbe76",
    background: "#1a1a1a",
    text: "#ffffff",
    description: "Premium, luxurious, warm"
  },
  {
    name: "Dark Desire",
    primary: "#eb4d4b",
    secondary: "#30336b",
    accent: "#be2edd",
    background: "#0c0c0c",
    text: "#ffffff",
    description: "Dark, sultry, BDSM-friendly"
  },
  {
    name: "Fresh Green",
    primary: "#26de81",
    secondary: "#20bf6b",
    accent: "#fed330",
    background: "#1e272e",
    text: "#ffffff",
    description: "Fresh, natural, calming"
  },
];

export const FONT_RECOMMENDATIONS = [
  { name: "Roboto", category: "Sans-serif", use: "Body text, menus", googleFonts: true },
  { name: "Open Sans", category: "Sans-serif", use: "Body text, descriptions", googleFonts: true },
  { name: "Montserrat", category: "Sans-serif", use: "Headers, goals", googleFonts: true },
  { name: "Poppins", category: "Sans-serif", use: "Modern, friendly feel", googleFonts: true },
  { name: "Oswald", category: "Sans-serif", use: "Bold headers", googleFonts: true },
  { name: "Playfair Display", category: "Serif", use: "Elegant headers", googleFonts: true },
  { name: "Fira Code", category: "Monospace", use: "Token counters, numbers", googleFonts: true },
  { name: "Source Code Pro", category: "Monospace", use: "Technical, clean numbers", googleFonts: true },
];
