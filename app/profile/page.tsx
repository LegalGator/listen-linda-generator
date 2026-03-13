'use client';

import { useState } from 'react';
import Link from 'next/link';

// Profile section templates
const SECTION_TEMPLATES = {
  about: [
    { title: 'About Me', text: "Hey! I'm [NAME] and I love to have fun on cam! I'm here to make you smile and give you a great show. Tip menu active, goals running, PMs open for private shows!" },
    { title: 'About Me (Gaming)', text: "Gamer girl by day, cam model by night! 🎮 Love gaming, chatting, and making new friends. Tip for games, requests, or just to say hi!" },
    { title: 'About Me (Fitness)', text: "Fitness enthusiast who loves to flex! 💪 Join me for workout streams, yoga sessions, and maybe some naked stretching. Tips appreciated!" },
  ],
  rules: [
    { title: 'Room Rules', text: "1. Be respectful\n2. No spam\n3. Tip menu active\n4. PM for private shows\n5. Have fun!" },
    { title: 'Strict Rules', text: "1. Respect always\n2. No demands\n3. Tip menu required\n4. No freeloaders\n5. Follow room rules" },
  ],
  schedule: [
    { title: 'Schedule', text: "🕐 Mon-Fri: 7pm - 12am EST\n🕐 Sat-Sun: 2pm - 12am EST\n\nSee you soon! 💕" },
    { title: 'Schedule (Late Night)', text: "🌙 Late night streams!\nMon-Fri: 10pm - 3am EST\nWeekends: Flexible\n\nNight owls welcome! 🦉" },
  ],
};

const THEMES = {
  dark: {
    name: 'Dark',
    bg: '#1a1a2e',
    text: '#ffffff',
    accent: '#ff4757',
    card: '#2f3542',
  },
  neon: {
    name: 'Neon',
    bg: '#0a0a0a',
    text: '#00ff88',
    accent: '#ff00ff',
    card: '#1a1a1a',
  },
  pastel: {
    name: 'Pastel',
    bg: '#f5f5f5',
    text: '#333333',
    accent: '#ff6b9d',
    card: '#ffffff',
  },
  luxury: {
    name: 'Luxury',
    bg: '#1e140a',
    text: '#ffd700',
    accent: '#ff6b00',
    card: '#2e241a',
  },
};

export default function ProfilePage() {
  const [theme, setTheme] = useState('dark');
  const [about, setAbout] = useState(SECTION_TEMPLATES.about[0]);
  const [rules, setRules] = useState(SECTION_TEMPLATES.rules[0]);
  const [schedule, setSchedule] = useState(SECTION_TEMPLATES.schedule[0]);
  const [socialLinks, setSocialLinks] = useState({
    twitter: '',
    instagram: '',
    onlyfans: '',
    fansly: '',
  });
  const [wishlist, setWishlist] = useState('');
  const [copied, setCopied] = useState(false);

  const currentTheme = THEMES[theme as keyof typeof THEMES];

  const generateProfileHTML = () => {
    return `<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      background-color: ${currentTheme.bg};
      color: ${currentTheme.text};
      font-family: 'Segoe UI', Arial, sans-serif;
      margin: 0;
      padding: 20px;
      line-height: 1.6;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
    }
    .section {
      background: ${currentTheme.card};
      padding: 20px;
      margin-bottom: 15px;
      border-radius: 10px;
      border-left: 4px solid ${currentTheme.accent};
    }
    .section-title {
      color: ${currentTheme.accent};
      font-size: 18px;
      font-weight: bold;
      margin-bottom: 10px;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .section-text {
      white-space: pre-wrap;
    }
    .social-links {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      margin-top: 10px;
    }
    .social-btn {
      padding: 8px 15px;
      background: ${currentTheme.accent};
      color: white;
      text-decoration: none;
      border-radius: 5px;
      font-size: 14px;
      font-weight: bold;
    }
    .wishlist {
      margin-top: 15px;
      padding: 15px;
      background: rgba(0,0,0,0.2);
      border-radius: 5px;
      text-align: center;
    }
    .wishlist a {
      color: ${currentTheme.accent};
      font-weight: bold;
    }
  </style>
</head>
<body>
  <div class="container">
    ${about.text ? `
    <div class="section">
      <div class="section-title">${about.title}</div>
      <div class="section-text">${about.text}</div>
    </div>
    ` : ''}
    
    ${rules.text ? `
    <div class="section">
      <div class="section-title">${rules.title}</div>
      <div class="section-text">${rules.text}</div>
    </div>
    ` : ''}
    
    ${schedule.text ? `
    <div class="section">
      <div class="section-title">${schedule.title}</div>
      <div class="section-text">${schedule.text}</div>
    </div>
    ` : ''}
    
    ${socialLinks.twitter || socialLinks.instagram || socialLinks.onlyfans || socialLinks.fansly ? `
    <div class="section">
      <div class="section-title">Follow Me</div>
      <div class="social-links">
        ${socialLinks.twitter ? `<a href="${socialLinks.twitter}" class="social-btn" target="_blank">Twitter</a>` : ''}
        ${socialLinks.instagram ? `<a href="${socialLinks.instagram}" class="social-btn" target="_blank">Instagram</a>` : ''}
        ${socialLinks.onlyfans ? `<a href="${socialLinks.onlyfans}" class="social-btn" target="_blank">OnlyFans</a>` : ''}
        ${socialLinks.fansly ? `<a href="${socialLinks.fansly}" class="social-btn" target="_blank">Fansly</a>` : ''}
      </div>
    </div>
    ` : ''}
    
    ${wishlist ? `
    <div class="wishlist">
      <strong>Amazon Wishlist:</strong> <a href="${wishlist}" target="_blank">View & Tip</a>
    </div>
    ` : ''}
  </div>
</body>
</html>`;
  };

  const copyProfileHTML = () => {
    navigator.clipboard.writeText(generateProfileHTML());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen p-4 bg-[#1a1a2e]">
      <div className="max-w-5xl mx-auto">
        <Link href="/" className="text-gray-400 hover:text-white text-sm mb-4 inline-block">
          ← Back to Home
        </Link>
        
        <h1 className="text-2xl font-bold text-[#ff4757] mb-2">🎨 HTML Profile Generator</h1>
        <p className="text-gray-400 text-sm mb-6">
          Create professional Chaturbate profiles like Designurbate - one-click copy & paste
        </p>

        {/* Mode Instructions */}
        <div className="bg-[#2f3542] rounded-lg p-4 mb-6">
          <h2 className="font-bold mb-3">How to Use Profile Mode</h2>
          <ol className="text-sm text-gray-300 space-y-1 list-decimal list-inside">
            <li>Choose your sections (About Me, Rules, Schedule, Social Links)</li>
            <li>Select a theme that matches your style</li>
            <li>Click "Copy HTML" and paste into Chaturbate About Me field</li>
            <li>Your profile updates instantly!</li>
          </ol>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Editor Panel */}
          <div className="space-y-4">
            {/* Theme Selection */}
            <div className="bg-[#2f3542] rounded-lg p-4">
              <h3 className="font-bold mb-3">Theme</h3>
              <div className="flex gap-2 flex-wrap">
                {Object.entries(THEMES).map(([key, t]) => (
                  <button
                    key={key}
                    onClick={() => setTheme(key)}
                    className={`px-3 py-1 rounded text-sm ${
                      theme === key
                        ? 'bg-[#ff4757] text-white'
                        : 'bg-[#1a1a2e] hover:bg-[#3f4552]'
                    }`}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            </div>

            {/* About Me Section */}
            <div className="bg-[#2f3542] rounded-lg p-4">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-bold">About Me</h3>
                <select
                  value={about.title}
                  onChange={(e) => {
                    const selected = SECTION_TEMPLATES.about.find(s => s.title === e.target.value);
                    if (selected) setAbout(selected);
                  }}
                  className="bg-[#1a1a2e] text-xs px-2 py-1 rounded"
                >
                  {SECTION_TEMPLATES.about.map((s) => (
                    <option key={s.title} value={s.title}>{s.title}</option>
                  ))}
                </select>
              </div>
              <textarea
                value={about.text}
                onChange={(e) => setAbout({ ...about, text: e.target.value })}
                className="w-full bg-[#1a1a2e] border border-gray-600 rounded px-3 py-2 text-sm h-24"
              />
            </div>

            {/* Rules Section */}
            <div className="bg-[#2f3542] rounded-lg p-4">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-bold">Rules</h3>
                <select
                  value={rules.title}
                  onChange={(e) => {
                    const selected = SECTION_TEMPLATES.rules.find(s => s.title === e.target.value);
                    if (selected) setRules(selected);
                  }}
                  className="bg-[#1a1a2e] text-xs px-2 py-1 rounded"
                >
                  {SECTION_TEMPLATES.rules.map((s) => (
                    <option key={s.title} value={s.title}>{s.title}</option>
                  ))}
                </select>
              </div>
              <textarea
                value={rules.text}
                onChange={(e) => setRules({ ...rules, text: e.target.value })}
                className="w-full bg-[#1a1a2e] border border-gray-600 rounded px-3 py-2 text-sm h-20"
              />
            </div>

            {/* Schedule Section */}
            <div className="bg-[#2f3542] rounded-lg p-4">
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-bold">Schedule</h3>
                <select
                  value={schedule.title}
                  onChange={(e) => {
                    const selected = SECTION_TEMPLATES.schedule.find(s => s.title === e.target.value);
                    if (selected) setSchedule(selected);
                  }}
                  className="bg-[#1a1a2e] text-xs px-2 py-1 rounded"
                >
                  {SECTION_TEMPLATES.schedule.map((s) => (
                    <option key={s.title} value={s.title}>{s.title}</option>
                  ))}
                </select>
              </div>
              <textarea
                value={schedule.text}
                onChange={(e) => setSchedule({ ...schedule, text: e.target.value })}
                className="w-full bg-[#1a1a2e] border border-gray-600 rounded px-3 py-2 text-sm h-20"
              />
            </div>

            {/* Social Links */}
            <div className="bg-[#2f3542] rounded-lg p-4">
              <h3 className="font-bold mb-3">Social Links</h3>
              <div className="space-y-2">
                {[
                  { key: 'twitter', label: 'Twitter', icon: '🐦' },
                  { key: 'instagram', label: 'Instagram', icon: '📷' },
                  { key: 'onlyfans', label: 'OnlyFans', icon: '❤️' },
                  { key: 'fansly', label: 'Fansly', icon: '💎' },
                ].map(({ key, label, icon }) => (
                  <div key={key} className="flex gap-2 items-center">
                    <span className="text-sm w-24">{icon} {label}</span>
                    <input
                      type="text"
                      value={socialLinks[key as keyof typeof socialLinks]}
                      onChange={(e) => setSocialLinks({ ...socialLinks, [key]: e.target.value })}
                      placeholder="https://..."
                      className="flex-1 bg-[#1a1a2e] border border-gray-600 rounded px-2 py-1 text-sm"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Amazon Wishlist */}
            <div className="bg-[#2f3542] rounded-lg p-4">
              <h3 className="font-bold mb-2">Amazon Wishlist</h3>
              <input
                type="text"
                value={wishlist}
                onChange={(e) => setWishlist(e.target.value)}
                placeholder="https://amazon.com/hz/wishlist/..."
                className="w-full bg-[#1a1a2e] border border-gray-600 rounded px-3 py-2 text-sm"
              />
            </div>

            {/* Copy Button */}
            <button
              onClick={copyProfileHTML}
              className={`w-full font-bold py-3 rounded ${
                copied ? 'bg-green-500' : 'bg-[#ff4757] hover:bg-[#ff4757]/80'
              } text-white`}
            >
              {copied ? '✓ Copied to Clipboard!' : '📋 Copy Profile HTML'}
            </button>
          </div>

          {/* Preview Panel */}
          <div className="space-y-4">
            <div className="bg-[#2f3542] rounded-lg p-4">
              <h2 className="font-bold mb-3">Preview</h2>
              
              <div
                className="rounded-lg p-4 space-y-3"
                style={{
                  background: currentTheme.bg,
                  color: currentTheme.text,
                }}
              >
                {/* About Me Preview */}
                {about.text && (
                  <div
                    style={{
                      background: currentTheme.card,
                      padding: '15px',
                      borderRadius: '8px',
                      borderLeft: `4px solid ${currentTheme.accent}`,
                    }}
                  >
                    <div
                      style={{
                        color: currentTheme.accent,
                        fontWeight: 'bold',
                        marginBottom: '5px',
                        textTransform: 'uppercase',
                      }}
                    >
                      {about.title}
                    </div>
                    <div className="text-sm whitespace-pre-wrap">
                      {about.text.substring(0, 100)}...
                    </div>
                  </div>
                )}

                {/* Rules Preview */}
                {rules.text && (
                  <div
                    style={{
                      background: currentTheme.card,
                      padding: '15px',
                      borderRadius: '8px',
                      borderLeft: `4px solid ${currentTheme.accent}`,
                    }}
                  >
                    <div
                      style={{
                        color: currentTheme.accent,
                        fontWeight: 'bold',
                        marginBottom: '5px',
                      }}
                    >
                      {rules.title}
                    </div>
                    <div className="text-sm whitespace-pre-wrap">
                      {rules.text.substring(0, 80)}...
                    </div>
                  </div>
                )}

                {/* Social Links Preview */}
                {(socialLinks.twitter || socialLinks.onlyfans) && (
                  <div
                    style={{
                      background: currentTheme.card,
                      padding: '15px',
                      borderRadius: '8px',
                    }}
                  >
                    <div
                      style={{
                        color: currentTheme.accent,
                        fontWeight: 'bold',
                        marginBottom: '5px',
                      }}
                    >
                      Follow Me
                    </div>
                    <div className="flex gap-2 flex-wrap">
                      {socialLinks.twitter && (
                        <span className="px-3 py-1 rounded text-xs" style={{ background: currentTheme.accent }}>
                          Twitter
                        </span>
                      )}
                      {socialLinks.onlyfans && (
                        <span className="px-3 py-1 rounded text-xs" style={{ background: currentTheme.accent }}>
                          OnlyFans
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* How to Use Guide */}
            <div className="bg-[#ff4757]/20 border-2 border-[#ff4757] rounded-lg p-4">
              <h3 className="font-bold text-[#ff4757] mb-2">How to Add to Chaturbate</h3>
              <ol className="text-sm text-gray-300 space-y-1 list-decimal list-inside">
                <li>Click "Copy Profile HTML"</li>
                <li>Go to your Chaturbate room</li>
                <li>Click "Edit Profile" (top right)</li>
                <li>Paste into "About Me" field</li>
                <li>Click "Save Changes"</li>
              </ol>
              <div className="mt-3 text-xs text-gray-400">
                HTML is safe to use - Chaturbate supports it in the About Me section!
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
