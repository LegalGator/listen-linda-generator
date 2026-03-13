'use client';

import { useState } from 'react';
import { TIP_ITEMS, PRESET_MENUS } from '@/data/tip-items';
import Link from 'next/link';

// Overlay themes
const OVERLAY_THEMES = {
  dark: {
    name: 'Dark',
    bg: 'rgba(26, 26, 46, 0.95)',
    text: '#ffffff',
    highlight: '#ff4757',
    border: '#3f4552',
  },
  neon: {
    name: 'Neon',
    bg: 'rgba(0, 0, 0, 0.9)',
    text: '#00ff88',
    highlight: '#ff00ff',
    border: '#00ff88',
  },
  minimal: {
    name: 'Minimal',
    bg: 'rgba(255, 255, 255, 0.95)',
    text: '#333333',
    highlight: '#ff4757',
    border: '#cccccc',
  },
  luxury: {
    name: 'Luxury',
    bg: 'rgba(30, 20, 10, 0.95)',
    text: '#ffd700',
    highlight: '#ff6b00',
    border: '#ffd700',
  },
};

export default function OverlayPage() {
  const [menuItems, setMenuItems] = useState([
    { id: 1, name: 'Flash Tits', tip: 50 },
    { id: 2, name: 'Flash Ass', tip: 50 },
    { id: 3, name: 'Spank Ass', tip: 100 },
    { id: 4, name: 'Use Toy', tip: 150 },
    { id: 5, name: 'Get Naked', tip: 500 },
  ]);
  const [theme, setTheme] = useState('dark');
  const [title, setTitle] = useState('💰 Tip Menu');
  const [highlightedIndex, setHighlightedIndex] = useState<number | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const currentTheme = OVERLAY_THEMES[theme as keyof typeof OVERLAY_THEMES];

  const updateItem = (id: number, field: 'name' | 'tip', value: string | number) => {
    setMenuItems(items =>
      items.map(item =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const addItem = () => {
    const newId = Math.max(...menuItems.map(i => i.id), 0) + 1;
    setMenuItems([...menuItems, { id: newId, name: 'New Item', tip: 50 }]);
  };

  const removeItem = (id: number) => {
    setMenuItems(items => items.filter(item => item.id !== id));
  };

  const loadPreset = (presetName: string) => {
    const preset = PRESET_MENUS[presetName];
    if (preset) {
      setMenuItems(preset.map((item, index) => ({
        id: index + 1,
        name: item.name,
        tip: item.tip,
      })));
    }
  };

  // Generate overlay HTML
  const generateOverlayHTML = () => {
    const itemsHTML = menuItems
      .map((item, i) => `
        <div class="menu-item ${i === highlightedIndex ? 'highlighted' : ''}" data-tip="${item.tip}">
          <span class="item-name">${item.name}</span>
          <span class="item-tip">${item.tip}</span>
        </div>
      `)
      .join('');

    return `<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      margin: 0;
      padding: 0;
      background: transparent;
      font-family: 'Segoe UI', Arial, sans-serif;
    }
    .container {
      background: ${currentTheme.bg};
      padding: 15px;
      border-radius: 10px;
      border: 2px solid ${currentTheme.border};
      min-width: 300px;
    }
    .title {
      color: ${currentTheme.text};
      font-size: 18px;
      font-weight: bold;
      margin-bottom: 10px;
      text-align: center;
      text-transform: uppercase;
      letter-spacing: 2px;
    }
    .menu-item {
      display: flex;
      justify-content: space-between;
      padding: 8px 12px;
      margin: 4px 0;
      background: rgba(0,0,0,0.3);
      border-radius: 5px;
      color: ${currentTheme.text};
      transition: all 0.3s;
    }
    .menu-item.highlighted {
      background: ${currentTheme.highlight};
      color: white;
      transform: scale(1.02);
    }
    .item-name {
      font-weight: 500;
    }
    .item-tip {
      font-weight: bold;
      color: ${currentTheme.highlight};
    }
    .menu-item.highlighted .item-tip {
      color: white;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="title">${title}</div>
    ${itemsHTML}
  </div>
</body>
</html>`;
  };

  const copyOverlayHTML = () => {
    navigator.clipboard.writeText(generateOverlayHTML());
    setCopied('html');
    setTimeout(() => setCopied(null), 2000);
  };

  const getOverlayURL = () => {
    const itemsParam = encodeURIComponent(JSON.stringify(menuItems));
    const themeParam = encodeURIComponent(theme);
    const titleParam = encodeURIComponent(title);
    return `${window.location.origin}/overlay/view?items=${itemsParam}&theme=${themeParam}&title=${titleParam}`;
  };

  const copyOverlayURL = () => {
    const url = getOverlayURL();
    navigator.clipboard.writeText(url);
    setCopied('url');
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <main className="min-h-screen p-4 bg-[#1a1a2e]">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="text-gray-400 hover:text-white text-sm mb-4 inline-block">
          ← Back to Home
        </Link>
        
        <h1 className="text-2xl font-bold text-[#ff4757] mb-2">🖥️ OBS Overlay Generator</h1>
        <p className="text-gray-400 text-sm mb-6">
          Create browser-source overlays for OBS, Streamlabs, or your streaming software
        </p>

        {/* Mode Navigation */}
        <div className="bg-[#2f3542] rounded-lg p-4 mb-6">
          <h2 className="font-bold mb-3">How to Use OBS Overlay Mode</h2>
          <ol className="text-sm text-gray-300 space-y-1 list-decimal list-inside">
            <li>Create your tip menu using the editor below</li>
            <li>Select a theme (Dark, Neon, Minimal, Luxury)</li>
            <li>Click "Copy Overlay HTML"</li>
            <li>In OBS: Add Browser Source → Paste HTML → Set dimensions</li>
          </ol>
          <div className="mt-3 p-2 bg-[#1a1a2e] rounded text-xs">
            <strong>Best Practices:</strong> Use 300-400px width, position on right side (x: 1500-1600)
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Editor Panel */}
          <div className="space-y-4">
            <div className="bg-[#2f3542] rounded-lg p-4">
              <div className="flex justify-between items-center mb-3">
                <h2 className="font-bold">Menu Editor</h2>
                <div className="flex gap-2">
                  <button
                    onClick={addItem}
                    className="text-xs px-2 py-1 bg-[#1a1a2e] rounded hover:bg-[#ff4757]/20"
                  >
                    + Add Item
                  </button>
                </div>
              </div>
              
              {/* Preset buttons */}
              <div className="flex flex-wrap gap-1 mb-3">
                <span className="text-xs text-gray-400">Presets:</span>
                {['chetLafare', 'bbc', 'shibari', 'fitness', 'toys', 'strip'].map(preset => (
                  <button
                    key={preset}
                    onClick={() => loadPreset(preset)}
                    className="text-xs px-2 py-1 bg-[#ff4757]/20 hover:bg-[#ff4757]/40 rounded"
                  >
                    {preset.charAt(0).toUpperCase() + preset.slice(1)}
                  </button>
                ))}
              </div>
              
              {menuItems.map((item) => (
                <div key={item.id} className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) => updateItem(item.id, 'name', e.target.value)}
                    className="flex-1 bg-[#1a1a2e] border border-gray-600 rounded px-2 py-1 text-sm"
                  />
                  <input
                    type="number"
                    value={item.tip}
                    onChange={(e) => updateItem(item.id, 'tip', parseInt(e.target.value) || 0)}
                    className="w-20 bg-[#1a1a2e] border border-gray-600 rounded px-2 py-1 text-sm text-right"
                  />
                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-400 px-2 hover:text-red-300"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>

            {/* Theme Selection */}
            <div className="bg-[#2f3542] rounded-lg p-4">
              <h3 className="font-bold mb-3">Theme</h3>
              <div className="flex gap-2 flex-wrap">
                {Object.entries(OVERLAY_THEMES).map(([key, t]) => (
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

            {/* Title Input */}
            <div className="bg-[#2f3542] rounded-lg p-4">
              <h3 className="font-bold mb-2">Menu Title</h3>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-[#1a1a2e] border border-gray-600 rounded px-3 py-2"
              />
            </div>

            {/* Copy Buttons */}
            <div className="space-y-2">
              <button
                onClick={copyOverlayURL}
                className={`w-full font-bold py-3 rounded ${
                  copied === 'url' 
                    ? 'bg-green-500 text-white' 
                    : 'bg-[#2f3542] hover:bg-[#3f4552] text-white'
                }`}
              >
                {copied === 'url' ? '✓ URL Copied!' : '🌐 Copy Overlay URL (Best for OBS)'}
              </button>
              <button
                onClick={copyOverlayHTML}
                className={`w-full font-bold py-3 rounded ${
                  copied === 'html' 
                    ? 'bg-green-500 text-white' 
                    : 'bg-[#ff4757] hover:bg-[#ff4757]/80 text-white'
                }`}
              >
                {copied === 'html' ? '✓ HTML Copied!' : '📋 Copy HTML Code'}
              </button>
            </div>
          </div>

          {/* Preview Panel */}
          <div className="space-y-4">
            <div className="bg-[#2f3542] rounded-lg p-4">
              <h2 className="font-bold mb-3">Preview</h2>
              
              {/* Visual Preview */}
              <div
                className="rounded-lg p-4"
                style={{
                  background: currentTheme.bg,
                  border: `2px solid ${currentTheme.border}`,
                  minHeight: '200px',
                }}
              >
                <div
                  className="text-center font-bold mb-3 uppercase tracking-wider"
                  style={{ color: currentTheme.text }}
                >
                  {title}
                </div>
                {menuItems.map((item, i) => (
                  <div
                    key={item.id}
                    className="flex justify-between px-3 py-2 mb-1 rounded"
                    style={{
                      background: 'rgba(0,0,0,0.3)',
                      color: currentTheme.text,
                    }}
                  >
                    <span>{item.name}</span>
                    <span style={{ color: currentTheme.highlight }}>
                      {item.tip}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* OBS Instructions */}
            <div className="bg-[#ff4757]/20 border-2 border-[#ff4757] rounded-lg p-4">
              <h3 className="font-bold text-[#ff4757] mb-2">🖥️ OBS Setup Instructions</h3>
              <ol className="text-sm text-gray-300 space-y-2 list-decimal list-inside">
                <li>
                  <span className="text-white">Copy the Overlay URL</span>
                  <div className="text-xs text-gray-400 ml-4">Use the "Copy Overlay URL" button above</div>
                </li>
                <li>
                  <span className="text-white">Add Browser Source in OBS</span>
                  <div className="text-xs text-gray-400 ml-4">Click + under Sources → Select Browser</div>
                </li>
                <li>
                  <span className="text-white">Paste the URL</span>
                  <div className="text-xs text-gray-400 ml-4">Paste the URL into the URL field</div>
                </li>
                <li>
                  <span className="text-white">Set Dimensions</span>
                  <div className="text-xs text-gray-400 ml-4">Width: 350px, Height: 500px</div>
                </li>
                <li>
                  <span className="text-white">Position the Overlay</span>
                  <div className="text-xs text-gray-400 ml-4">Drag to right side of screen (x: 1500-1600)</div>
                </li>
              </ol>
              <div className="mt-3 p-2 bg-[#1a1a2e] rounded text-xs">
                <strong>Pro Tips:</strong>
                <ul className="list-disc list-inside ml-2 mt-1">
                  <li>Right-click browser source → "Interact" to test</li>
                  <li>Check "Refresh browser when scene active"</li>
                  <li>Use hotkeys to show/hide the overlay</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
