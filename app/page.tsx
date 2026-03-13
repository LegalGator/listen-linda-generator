'use client';

import { useState, useMemo } from 'react';
import { TIP_ITEMS, PRESET_MENUS, CATEGORIES, TipItem } from '@/data/tip-items';
import { ROOM_TOPIC_TEMPLATES, TOPIC_PARTS, generateRandomTopic, generateRandomHashtags } from '@/data/room-topics';
import { GAME_IDEAS } from '@/data/games';
import { KEYWORD_LIBRARY, ALL_KEYWORDS } from '@/data/keyword-library';
import SentimentDetector from '@/components/SentimentDetector';

// SMART KEYWORD MAPPING - auto-generates relevant items
const SMART_KEYWORDS: Record<string, { items: string[]; goals: string[]; hashtags: string[] }> = {
  'bbc': { 
    items: ['Flash Dick', 'Use Vibrator on Dick', 'Choose Cock Ring', 'Fuck Pocket Pussy', 'Stroke with Sleeve', 'Cum Show'],
    goals: ['Get hard', 'Edge', 'Cum'],
    hashtags: ['#bbc', '#bigcock', '#dick', '#stroke']
  },
  'shibari': { 
    items: ['Shibari Tie Demo', 'Self Bondage Tie', 'Get on Knees', 'Spank Ass', 'Paddle Spank'],
    goals: ['Shibari demo', 'Tie me up', 'Bondage show'],
    hashtags: ['#shibari', '#bondage', '#rope', '#bdsm']
  },
  'pole': { 
    items: ['Pole Dance', 'Spin on Pole', 'Dance 1 Song', 'Shake Ass', 'Twerk 30 sec'],
    goals: ['Pole dance show', 'Full routine'],
    hashtags: ['#pole', '#dance', '#stripper']
  },
  'gaming': { 
    items: ['Play Game with Me', 'Choose Next Song', 'Flash Tits', 'Flash Ass', 'Spank Ass'],
    goals: ['Game session', 'Naked gaming'],
    hashtags: ['#gaming', '#gamer', '#ps5', '#twitch']
  },
  'music': { 
    items: ['Choose Next Song', 'Dance 1 Song', 'Pole Dance', 'Moan Your Name'],
    goals: ['DJ set', 'Dance show'],
    hashtags: ['#music', '#dj', '#dance']
  },
  'yoga': { 
    items: ['Yoga Pose', 'Stretch Show', 'Do Squats', 'Flex Muscles', 'Flash Ass'],
    goals: ['Yoga session', 'Naked yoga'],
    hashtags: ['#yoga', '#fitness', '#stretch']
  },
  'fitness': { 
    items: ['Flex Muscles', 'Do Push-ups', 'Do Squats', 'Yoga Pose', 'Stretch Show'],
    goals: ['Workout show', 'Get sweaty'],
    hashtags: ['#fitness', '#muscle', '#workout']
  },
  'feet': { 
    items: ['Flash Feet', 'Feet Worship Show', 'Feet JOI', 'Suck Toes'],
    goals: ['Feet show', 'Foot worship'],
    hashtags: ['#feet', '#footfetish', '#toes']
  },
  'anal': { 
    items: ['Show Hole', 'Insert Butt Plug', 'Insert Anal Beads', 'Vibrating Butt Plug', 'Fuck with Dildo'],
    goals: ['Anal training', 'Plug show'],
    hashtags: ['#anal', '#ass', '#buttplug']
  },
  'toys': { 
    items: ['Use Vibrator on Dick', 'Insert Butt Plug', 'Lovense High', 'Fuck with Dildo', 'Ride Toy'],
    goals: ['Toy show', 'Lovense control'],
    hashtags: ['#toys', '#lovense', '#vibrator']
  },
  'strip': { 
    items: ['Flash Tits', 'Flash Ass', 'Flash Dick', 'Full Naked', 'Remove One Item', 'Oil Tits/Ass'],
    goals: ['Shirt off', 'Pants off', 'Full naked'],
    hashtags: ['#strip', '#naked', '#nude']
  },
  'late night': { 
    items: ['Moan Your Name', 'Say Naughty Phrase', 'Send PM', 'Custom Photo', 'C2C'],
    goals: ['Late night cum', 'Intimate show'],
    hashtags: ['#latenight', '#horny', '#wet']
  },
  'couple': { 
    items: ['C2C', 'Watch Your Cam', 'Play Game with Me', 'Flash Tits', 'Flash Dick'],
    goals: ['Couple show', 'Together time'],
    hashtags: ['#couple', '#c2c', '#together']
  },
  'domination': { 
    items: ['Spank Ass', 'Paddle Spank', 'JOI', 'SPH', 'Humiliation Task', 'Sissy Training'],
    goals: ['Dom session', 'Serve me'],
    hashtags: ['#domination', '#dom', '#mistress', '#bdsm']
  },
  'submission': { 
    items: ['Get on Knees', 'Spank Ass', 'Say Naughty Phrase', 'Worship Session'],
    goals: ['Be dominated', 'Submit'],
    hashtags: ['#submissive', '#sub', '#slave']
  },
  'cum': { 
    items: ['Cum Show', 'Cum at Goal', 'Ruined Orgasm', 'CEI', 'Edge with Toy'],
    goals: ['Cum show', 'Bust a nut', 'Finish'],
    hashtags: ['#cum', '#cumshow', '#finish']
  },
  'squirt': { 
    items: ['Squirt Show', 'Squirt Challenge', 'Wet Play', 'Splash!', 'Gush'],
    goals: ['Squirt goal', 'Make me wet', 'Splash show'],
    hashtags: ['#squirt', '#wet', '#gush', '#splash']
  },
  'latex': { 
    items: ['Latex Outfit', 'Latex Fetish', 'Rubber Play', 'Shiny Latex', 'Tight Latex'],
    goals: ['Latex reveal', 'Outfit change', 'Rubber show'],
    hashtags: ['#latex', '#rubber', '#shiny', '#fetish']
  },
  'cosplay': { 
    items: ['Costume Reveal', 'Cosplay Role', 'Character Play', 'Costume Change', 'Fan Service'],
    goals: ['Cosplay goal', 'Character reveal', 'Costume show'],
    hashtags: ['#cosplay', '#costume', '#character', '#anime']
  },
  'joi': { 
    items: ['Jerk Off Instruction', 'JOI Challenge', 'Countdown JOI', 'Eyes JOI', 'Pov JOI'],
    goals: ['JOI goal', 'Cum to instruction', 'Follow along'],
    hashtags: ['#joi', '#instruction', '#guided', '#pov']
  },
  'pvt': { 
    items: ['Private Show', 'Secret Show', 'Exclusive Content', 'PVT Only', 'Behind Closed Doors'],
    goals: ['Private goal', 'Secret reveal', 'Exclusive'],
    hashtags: ['#private', '#pvt', '#secret', '#exclusive']
  },
};

const DOROTHY_INSTRUCTIONS = [
  "1. Go to your Chaturbate room",
  "2. Click the Apps & Bots tab at the top",
  "3. Search for 'Dorothy's UltraApp' and click it",
  "4. Click the gear icon (Settings)",
  "5. Scroll down to TIP MENU section",
  "6. Click inside the text box",
  "7. Press Ctrl+V (Windows) or Cmd+V (Mac) to paste",
  "8. Scroll to bottom and click SAVE SETTINGS",
];

export default function Home() {
  const [prompt, setPrompt] = useState('');
  const [generated, setGenerated] = useState<{
    menu: TipItem[];
    goals: { target: number; reward: string }[];
    topic: string;
    hashtags: string[];
    games: string[];
  } | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [showPresetPanel, setShowPresetPanel] = useState(false);
  const [showItemBank, setShowItemBank] = useState(false);
  const [searchBank, setSearchBank] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // SMART GENERATION
  const generate = () => {
    if (!prompt.trim()) return;

    const promptLower = prompt.toLowerCase();
    
    // Find matching keywords
    const matchedKeywords: string[] = [];
    Object.keys(SMART_KEYWORDS).forEach(keyword => {
      if (promptLower.includes(keyword)) {
        matchedKeywords.push(keyword);
      }
    });

    // Default to strip/toys if no keywords matched
    const keywords = matchedKeywords.length > 0 ? matchedKeywords : ['strip', 'toys'];

    // Build menu from keywords
    const itemNames = new Set<string>();
    keywords.forEach(kw => {
      SMART_KEYWORDS[kw]?.items.forEach(item => itemNames.add(item));
    });

    // Find matching items from database
    let menuItems = TIP_ITEMS.filter(item => 
      itemNames.has(item.name) || 
      item.keywords.some(kw => keywords.includes(kw))
    );

    // Add essential items
    const essentials = TIP_ITEMS.filter(i => 
      ['Send PM', 'Say Thank You', 'Flash Tits', 'Flash Ass', 'Spank Ass', 'Moan Your Name'].includes(i.name)
    );
    
    // Merge and dedupe
    const allItems = [...menuItems, ...essentials];
    let uniqueItems = [...new Map(allItems.map(i => [i.name, i])).values()];
    
    // If we don't have enough items, fill from the rest of TIP_ITEMS
    if (uniqueItems.length < 20) {
      const remaining = TIP_ITEMS.filter(i => !uniqueItems.find(u => u.name === i.name));
      uniqueItems = [...uniqueItems, ...remaining.slice(0, 20 - uniqueItems.length)];
    }
    
    menuItems = uniqueItems.slice(0, 30); // Increased limit to 30

    // Generate goals from keywords (excluding interactive/remote-controlled toys like Lovense)
    const goalNames = new Set<string>();
    keywords.forEach(kw => {
      SMART_KEYWORDS[kw]?.goals.forEach(g => {
        // Exclude goals that involve interactive/remote-controlled toys (Lovense)
        // But allow regular toy items like "Insert Butt Plug", "Fuck with Dildo", etc.
        if (!g.toLowerCase().includes('lovense') && 
            !g.toLowerCase().includes('remote') &&
            !g.toLowerCase().includes('control')) {
          goalNames.add(g);
        }
      });
    });
    
    // Default goals that don't involve interactive toys
    const defaultGoals = [
      'Shirt off', 'Pants off', 'Full naked', 'Special show', 
      'Dance show', 'Strip tease', 'Spreading', 'Body shot',
      'Use Toy', 'Insert Butt Plug', 'Fuck with Dildo'
    ];
    defaultGoals.forEach(g => goalNames.add(g));
    
    const goals = Array.from(goalNames).slice(0, 4).map((reward, i) => ({
      target: [300, 600, 1000, 2000][i],
      reward
    }));

    // Generate hashtags
    const hashtags: string[] = [];
    keywords.forEach(kw => {
      SMART_KEYWORDS[kw]?.hashtags.forEach(h => hashtags.push(h));
    });
    hashtags.push('#new', '#fun');

    // SMART TOPIC GENERATION - truly random every time
    const generateTopic = (): string => {
      // Step 1: Find ALL matching templates (not just the first)
      const matchingTemplates = ROOM_TOPIC_TEMPLATES.filter(t => 
        t.tags.some(tag => 
          keywords.some(kw => {
            const tagLower = tag.toLowerCase();
            const kwLower = kw.toLowerCase();
            return tagLower.includes(kwLower) || kwLower.includes(tagLower);
          })
        )
      );
      
      // Step 2: 60% chance to use dynamic parts generation (more variety)
      // 40% chance to use a matching template if available
      const useDynamicGeneration = Math.random() < 0.6 || matchingTemplates.length === 0;
      
      if (useDynamicGeneration) {
        // Build a topic from parts, mixing keyword-specific content with random elements
        let opener = '';
        let activity = '';
        let cta = '';
        
        // Try to find keyword-specific openers
        const keywordOpeners: string[] = [];
        keywords.forEach(kw => {
          TOPIC_PARTS.openers.forEach(op => {
            if (op.toLowerCase().includes(kw)) {
              keywordOpeners.push(op);
            }
          });
        });
        
        // Pick opener: keyword-specific or random
        if (keywordOpeners.length > 0 && Math.random() < 0.5) {
          opener = keywordOpeners[Math.floor(Math.random() * keywordOpeners.length)];
        } else {
          opener = TOPIC_PARTS.openers[Math.floor(Math.random() * TOPIC_PARTS.openers.length)];
        }
        
        // Activity: always random for variety
        activity = TOPIC_PARTS.activities[Math.floor(Math.random() * TOPIC_PARTS.activities.length)];
        
        // CTA: always random for variety
        cta = TOPIC_PARTS.callsToAction[Math.floor(Math.random() * TOPIC_PARTS.callsToAction.length)];
        
        return `${opener} | ${activity} | ${cta}`;
      } else {
        // Use a random matching template
        const randomIndex = Math.floor(Math.random() * matchingTemplates.length);
        return matchingTemplates[randomIndex].text;
      }
    };

    const topic = generateTopic();

    // Suggest games
    const suggestedGames = GAME_IDEAS
      .filter(g => keywords.some(kw => g.name.toLowerCase().includes(kw) || g.category.includes(kw)))
      .slice(0, 3)
      .map(g => g.name);
    
    if (suggestedGames.length === 0) {
      suggestedGames.push('Roll the Dice', 'Tip War', 'Truth or Dare');
    }

    setGenerated({ menu: menuItems, goals, topic, hashtags: [...new Set(hashtags)].slice(0, 6), games: suggestedGames });
    setShowPresetPanel(false);
    setShowItemBank(false);
  };

  const getOutput = (items: TipItem[]) => {
    return [...items].sort((a, b) => a.tip - b.tip).map(i => `${i.tip}|${i.name}`).join('\n');
  };

  const copy = async (text: string, label: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 3000);
  };

  const updateTip = (id: string, tip: number) => {
    if (!generated) return;
    setGenerated({ ...generated, menu: generated.menu.map(i => i.id === id ? { ...i, tip } : i) });
  };

  const removeItem = (id: string) => {
    if (!generated) return;
    setGenerated({ ...generated, menu: generated.menu.filter(i => i.id !== id) });
  };

  const addItem = (item: TipItem) => {
    if (!generated) return;
    setGenerated({ ...generated, menu: [...generated.menu, { ...item, id: `${item.id}-${Date.now()}` }] });
    setShowItemBank(false);
  };

  const loadPreset = (preset: string) => {
    const items = PRESET_MENUS[preset];
    if (!items) return;

    // If we have a generated menu, append new items (avoiding duplicates by name)
    if (generated) {
      const existingNames = new Set(generated.menu.map(m => m.name));
      const newItems = items
        .filter(i => !existingNames.has(i.name))
        .map(i => ({ ...i, id: `${i.id}-${Date.now()}-${Math.random()}` }));
      
      setGenerated({ 
        ...generated, 
        menu: [...generated.menu, ...newItems].slice(0, 30) // Limit total items
      });
    } else {
      // If nothing generated yet, create a new state
      setGenerated({
        menu: items.map(i => ({ ...i, id: `${i.id}-${Date.now()}` })),
        goals: [{ target: 500, reward: 'Get naked' }, { target: 1000, reward: 'Special show' }],
        topic: `${preset} show | Tips appreciated!`,
        hashtags: ['#fun', '#hot'],
        games: ['Roll the Dice']
      });
    }
    setShowPresetPanel(false);
  };

  const filteredBank = TIP_ITEMS.filter(i => {
    const matchSearch = searchBank === '' || i.name.toLowerCase().includes(searchBank.toLowerCase());
    const matchCat = selectedCategory === 'all' || i.category === selectedCategory;
    const notInMenu = !generated?.menu.find(m => m.name === i.name);
    return matchSearch && matchCat && notInMenu;
  });

  return (
    <main className="min-h-screen p-4 bg-[#1a1a2e]">
      <div className="max-w-5xl mx-auto">
        
        <h1 className="text-3xl font-bold text-[#ff4757] text-center mb-1">Listen Linda</h1>
        <p className="text-gray-400 text-center mb-4 text-sm">Type what you want → Get everything instantly</p>
        
        {/* MODE SELECTOR */}
        <div className="flex flex-wrap justify-center gap-2 mb-4">
          <button 
            className="px-4 py-2 bg-[#ff4757] text-white rounded-lg text-sm font-medium"
            title="Main tip menu generator with goals and topics"
          >
            📋 Tip Menu Mode
          </button>
          <a 
            href="/overlay" 
            className="px-4 py-2 bg-[#2f3542] hover:bg-[#3f4552] text-white rounded-lg text-sm font-medium"
            title="OBS browser source overlay for streaming"
          >
            🖥️ Overlay Mode
          </a>
          <a 
            href="/profile" 
            className="px-4 py-2 bg-[#2f3542] hover:bg-[#3f4552] text-white rounded-lg text-sm font-medium"
            title="Chaturbate profile HTML generator"
          >
            🎨 Profile Mode
          </a>
          <a 
            href="/quick-tools" 
            className="px-4 py-2 bg-[#2f3542] hover:bg-[#3f4552] text-white rounded-lg text-sm font-medium"
            title="Random menus, themes, batch export"
          >
            ⚡ Quick Tools
          </a>
          <a 
            href="/reference" 
            className="px-4 py-2 bg-[#2f3542] hover:bg-[#3f4552] text-white rounded-lg text-sm font-medium"
            title="Top 15 apps guide with setup instructions"
          >
            📱 Popular Apps
          </a>
        </div>

        {/* PROMPT INPUT */}
        <div className="bg-[#2f3542] rounded-lg p-3 mb-3">
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs text-gray-400">What's on your mind?</span>
            <SentimentDetector text={prompt} />
          </div>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), generate())}
            placeholder="Examples: bbc stream late night, shibari with pole, fitness flex show, couples anal play..."
            className="w-full bg-[#1a1a2e] border border-gray-600 rounded p-3 text-white text-base resize-none h-16"
          />
          <button
            onClick={generate}
            className="w-full mt-2 bg-[#ff4757] hover:bg-[#ff4757]/80 text-white font-bold py-3 rounded text-lg"
          >
            GENERATE MENU + GOALS + TOPIC
          </button>
        </div>

        {/* QUICK PRESET BUTTONS */}
        <div className="flex flex-wrap gap-1 mb-3">
          <span className="text-xs text-gray-500 py-1 mr-1">Quick:</span>
          {Object.keys(PRESET_MENUS).slice(0, 8).map(preset => (
            <button
              key={preset}
              onClick={() => loadPreset(preset)}
              className="text-xs px-2 py-1 bg-[#2f3542] hover:bg-[#ff4757]/20 rounded"
            >
              {preset.charAt(0).toUpperCase() + preset.slice(1)}
            </button>
          ))}
        </div>

        {/* GENERATED OUTPUT */}
        {generated && (
          <div className="space-y-3">
            
            {/* MENU */}
            <div className="bg-[#2f3542] rounded-lg p-3">
              <div className="flex justify-between items-center mb-2">
                <h2 className="font-bold">Tip Menu ({generated.menu.length} items)</h2>
                <div className="flex gap-1">
                  <button onClick={() => setShowPresetPanel(!showPresetPanel)} className="text-xs px-2 py-1 bg-[#1a1a2e] rounded">Presets</button>
                  <button onClick={() => setShowItemBank(!showItemBank)} className="text-xs px-2 py-1 bg-[#1a1a2e] rounded">+Add Items</button>
                  <button 
                    onClick={() => {
                      const ticketItem = { id: `ticket-${Date.now()}`, name: 'Ticket Show', tip: 1500, category: 'goal', keywords: ['ticket', 'show'] };
                      setGenerated({ ...generated, menu: [...generated.menu, ticketItem] });
                    }}
                    className="text-xs px-2 py-1 bg-[#1a1a2e] rounded hover:bg-[#ff4757]/20"
                  >
                    +Ticket
                  </button>
                  <button 
                    onClick={() => {
                      const privateItem = { id: `private-${Date.now()}`, name: 'Private Show', tip: 2000, category: 'goal', keywords: ['private', 'show'] };
                      setGenerated({ ...generated, menu: [...generated.menu, privateItem] });
                    }}
                    className="text-xs px-2 py-1 bg-[#1a1a2e] rounded hover:bg-[#ff4757]/20"
                  >
                    +Private
                  </button>
                  <button
                    onClick={() => copy(getOutput(generated.menu), 'menu')}
                    className={`px-3 py-1 rounded font-medium text-sm ${
                      copied === 'menu' ? 'bg-green-500 text-white' : 'bg-[#ff4757] text-white'
                    }`}
                  >
                    {copied === 'menu' ? '✓ Copied!' : 'COPY'}
                  </button>
                </div>
              </div>

              {/* Preset Panel */}
              {showPresetPanel && (
                <div className="grid grid-cols-4 gap-1 mb-2 p-2 bg-[#1a1a2e] rounded">
                  {Object.keys(PRESET_MENUS).map(preset => (
                    <button
                      key={preset}
                      onClick={() => loadPreset(preset)}
                      className="text-xs p-2 bg-[#2f3542] hover:bg-[#ff4757]/20 rounded"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              )}

              {/* Item Bank */}
              {showItemBank && (
                <div className="mb-2 p-2 bg-[#1a1a2e] rounded">
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      placeholder="Search items..."
                      value={searchBank}
                      onChange={(e) => setSearchBank(e.target.value)}
                      className="flex-1 bg-[#2f3542] border border-gray-600 rounded px-2 py-1 text-sm"
                    />
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="bg-[#2f3542] border border-gray-600 rounded px-2 py-1 text-sm"
                    >
                      <option value="all">All</option>
                      {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.icon} {c.name}</option>)}
                    </select>
                  </div>
                  <div className="max-h-32 overflow-y-auto flex flex-wrap gap-1">
                    {filteredBank.slice(0, 20).map(item => (
                      <button
                        key={item.id}
                        onClick={() => addItem(item)}
                        className="text-xs px-2 py-1 bg-[#2f3542] hover:bg-[#ff4757]/20 rounded"
                      >
                        +{item.name.slice(0, 15)}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Menu Items */}
              <div className="grid grid-cols-2 gap-1 max-h-64 overflow-y-auto">
                {generated.menu.sort((a, b) => a.tip - b.tip).map(item => (
                  <div key={item.id} className="flex items-center gap-1 bg-[#1a1a2e] rounded p-1">
                    <span className="text-xs flex-1 truncate">{item.name}</span>
                    <input
                      type="number"
                      value={item.tip}
                      onChange={(e) => updateTip(item.id, parseInt(e.target.value) || 0)}
                      className="w-12 bg-transparent border border-gray-600 rounded px-1 py-0.5 text-right text-[#ff4757] font-mono text-xs"
                    />
                    <button onClick={() => removeItem(item.id)} className="text-red-400 text-xs px-1">×</button>
                  </div>
                ))}
              </div>
            </div>

            {/* Goals */}
            <div className="bg-[#2f3542] rounded-lg p-3">
              <div className="flex justify-between items-center mb-2">
                <h2 className="font-bold">Goals</h2>
                <div className="flex gap-1">
                  <button 
                    onClick={() => {
                      const newGoal = { target: 500, reward: 'New Goal' };
                      setGenerated({ ...generated, goals: [...generated.goals, newGoal] });
                    }}
                    className="text-xs px-2 py-1 bg-[#1a1a2e] rounded hover:bg-[#ff4757]/20"
                  >
                    +Add
                  </button>
                  <button 
                    onClick={() => {
                      const ticketGoal = { target: 1500, reward: 'Ticket Show' };
                      setGenerated({ ...generated, goals: [...generated.goals, ticketGoal] });
                    }}
                    className="text-xs px-2 py-1 bg-[#1a1a2e] rounded hover:bg-[#ff4757]/20"
                  >
                    +Ticket
                  </button>
                  <button 
                    onClick={() => {
                      const privateGoal = { target: 2000, reward: 'Private Show' };
                      setGenerated({ ...generated, goals: [...generated.goals, privateGoal] });
                    }}
                    className="text-xs px-2 py-1 bg-[#1a1a2e] rounded hover:bg-[#ff4757]/20"
                  >
                    +Private
                  </button>
                  <button
                    onClick={() => copy(generated.goals.map(g => `${g.target}|${g.reward}`).join('\n'), 'goals')}
                    className={`px-3 py-1 rounded font-medium text-sm ${
                      copied === 'goals' ? 'bg-green-500 text-white' : 'bg-[#ff4757] text-white'
                    }`}
                  >
                    {copied === 'goals' ? '✓ Copied!' : 'COPY'}
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {generated.goals.map((goal, i) => (
                  <div key={i} className="bg-[#1a1a2e] rounded p-2">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-gray-400">Goal {i + 1}</span>
                      <button 
                        onClick={() => {
                          const newGoals = [...generated.goals];
                          newGoals.splice(i, 1);
                          setGenerated({ ...generated, goals: newGoals });
                        }}
                        className="text-red-400 text-xs px-1"
                      >
                        ×
                      </button>
                    </div>
                    <input
                      type="number"
                      value={goal.target}
                      onChange={(e) => {
                        const newGoals = [...generated.goals];
                        newGoals[i] = { ...newGoals[i], target: parseInt(e.target.value) || 0 };
                        setGenerated({ ...generated, goals: newGoals });
                      }}
                      className="w-full bg-transparent border border-gray-600 rounded px-1 py-0.5 text-right text-[#ff4757] font-mono text-xs mb-1"
                    />
                    <input
                      type="text"
                      value={goal.reward}
                      onChange={(e) => {
                        const newGoals = [...generated.goals];
                        newGoals[i] = { ...newGoals[i], reward: e.target.value };
                        setGenerated({ ...generated, goals: newGoals });
                      }}
                      className="w-full bg-transparent border border-gray-600 rounded px-1 py-0.5 text-center text-xs"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Topic */}
            <div className="bg-[#2f3542] rounded-lg p-3">
              <div className="flex justify-between items-center mb-2">
                <div className="flex items-center gap-2">
                  <h2 className="font-bold">Room Topic</h2>
                  <SentimentDetector text={generated.topic} />
                </div>
                <button
                  onClick={() => copy(`${generated.topic} ${generated.hashtags.join(' ')}`, 'topic')}
                  className={`px-3 py-1 rounded font-medium text-sm ${
                    copied === 'topic' ? 'bg-green-500 text-white' : 'bg-[#ff4757] text-white'
                  }`}
                >
                  {copied === 'topic' ? '✓ Copied!' : 'COPY'}
                </button>
              </div>
              <textarea
                value={generated.topic}
                onChange={(e) => setGenerated({ ...generated, topic: e.target.value })}
                className="w-full bg-[#1a1a2e] border border-gray-600 rounded p-2 text-sm text-white resize-none h-16 mb-2"
              />
              <div className="flex flex-wrap gap-1 items-center">
                {generated.hashtags.map((tag, i) => (
                  <span key={i} className="text-xs bg-[#1a1a2e] rounded px-2 py-1 flex items-center gap-1">
                    {tag}
                    <button 
                      onClick={() => {
                        const newTags = [...generated.hashtags];
                        newTags.splice(i, 1);
                        setGenerated({ ...generated, hashtags: newTags });
                      }}
                      className="text-red-400 hover:text-red-300"
                    >
                      ×
                    </button>
                  </span>
                ))}
                <input
                  type="text"
                  placeholder="+Add tag"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && e.currentTarget.value.trim()) {
                      let newTag = e.currentTarget.value.trim();
                      if (!newTag.startsWith('#')) newTag = '#' + newTag;
                      if (!generated.hashtags.includes(newTag)) {
                        setGenerated({ ...generated, hashtags: [...generated.hashtags, newTag] });
                      }
                      e.currentTarget.value = '';
                    }
                  }}
                  className="text-xs bg-transparent border-b border-gray-600 w-20 px-1 focus:outline-none focus:border-[#ff4757]"
                />
              </div>
            </div>

            {/* HOW TO PASTE IN DOROTHY'S - ALWAYS VISIBLE */}
            <div className="bg-[#ff4757]/20 border-2 border-[#ff4757] rounded-lg p-4">
              <h2 className="font-bold text-lg mb-2 text-[#ff4757]">How to Paste into Dorothy's UltraApp</h2>
              <ol className="grid md:grid-cols-2 gap-x-4 gap-y-1 text-sm">
                {DOROTHY_INSTRUCTIONS.map((step, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="bg-[#ff4757] text-white rounded-full w-5 h-5 flex items-center justify-center text-xs flex-shrink-0">{i + 1}</span>
                    <span>{step.replace(/^\d+\. /, '')}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-3 p-2 bg-[#1a1a2e] rounded text-xs">
                <strong>Keyboard:</strong> Ctrl+V (Windows) or Cmd+V (Mac) to paste
              </div>
            </div>

            {/* Games suggestion */}
            <div className="bg-[#2f3542] rounded-lg p-3">
              <div className="flex justify-between items-center mb-2">
                <h2 className="font-bold">Suggested Games</h2>
                <a href="/games" className="text-xs text-[#ff4757] hover:text-[#ff4757]/80">View All Games →</a>
              </div>
              <div className="flex flex-wrap gap-1 mb-3">
                {generated.games.map((game, i) => (
                  <span key={i} className="text-xs bg-[#1a1a2e] rounded px-2 py-1">{game}</span>
                ))}
              </div>
              <div className="text-xs text-gray-400">
                <strong>How to use games:</strong> 
                <span className="ml-1">Click "View All Games" → Choose game → Copy tip menu → Paste into Dorothy's!</span>
              </div>
            </div>

            {/* More tools */}
            <div className="flex flex-wrap gap-2 justify-center text-sm">
              <a href="/platforms" className="px-3 py-1 bg-[#2f3542] rounded hover:bg-[#2f3542]/80">🌐 Platforms</a>
              <a href="/schedule-planner" className="px-3 py-1 bg-[#2f3542] rounded hover:bg-[#2f3542]/80">📅 Schedule</a>
              <a href="/reference" className="px-3 py-1 bg-[#2f3542] rounded hover:bg-[#2f3542]/80">📋 Cheat Sheet</a>
              <a href="/games" className="px-3 py-1 bg-[#2f3542] rounded hover:bg-[#2f3542]/80">🎮 Games</a>
              <a href="/docs" className="px-3 py-1 bg-[#2f3542] rounded hover:bg-[#2f3542]/80">📚 Docs</a>
            </div>
            
            {/* AI Tools Section */}
            <div className="flex flex-wrap gap-2 justify-center text-sm mt-2">
              <a href="/ai-sidekick" className="px-3 py-1 bg-[#ff4757]/20 text-[#ff4757] rounded hover:bg-[#ff4757]/30">🤖 AI Sidekick</a>
              <a href="/trends" className="px-3 py-1 bg-[#ff4757]/20 text-[#ff4757] rounded hover:bg-[#ff4757]/30">📈 Trends</a>
              <a href="/scripts" className="px-3 py-1 bg-[#ff4757]/20 text-[#ff4757] rounded hover:bg-[#ff4757]/30">📝 Scripts</a>
              <a href="/docs" className="px-3 py-1 bg-[#ff4757]/20 text-[#ff4757] rounded hover:bg-[#ff4757]/30">📚 Keywords</a>
            </div>
          </div>
        )}

        {/* Example prompts */}
        {!generated && (
          <div className="bg-[#2f3542] rounded-lg p-3">
            <h3 className="font-semibold mb-2 text-sm">Try these:</h3>
            <div className="grid grid-cols-2 gap-1">
              {[
                'bbc late night stream',
                'shibari pole dancing',
                'gaming with toys',
                'fitness flex domination',
                'couples anal play',
                'feet worship joi',
                'strip tease cum show',
                'yoga naked stretch',
              ].map((example, i) => (
                <button
                  key={i}
                  onClick={() => { setPrompt(example); }}
                  className="text-left p-2 bg-[#1a1a2e] rounded hover:bg-[#ff4757]/20 text-xs"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
