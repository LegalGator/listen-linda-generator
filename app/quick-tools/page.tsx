'use client';

import { useState } from 'react';
import Link from 'next/link';
import { TIP_ITEMS } from '@/data/tip-items';

// Visual themes for tip menus
const VISUAL_THEMES = {
  dark: {
    name: 'Dark',
    bg: '#1a1a2e',
    text: '#ffffff',
    accent: '#ff4757',
    border: '#3f4552',
  },
  neon: {
    name: 'Neon',
    bg: '#0a0a0a',
    text: '#00ff88',
    accent: '#ff00ff',
    border: '#00ff88',
  },
  pastel: {
    name: 'Pastel',
    bg: '#f5f5f5',
    text: '#333333',
    accent: '#ff6b9d',
    border: '#e0e0e0',
  },
  luxury: {
    name: 'Luxury',
    bg: '#1e140a',
    text: '#ffd700',
    accent: '#ff6b00',
    border: '#ffd700',
  },
  cyberpunk: {
    name: 'Cyberpunk',
    bg: '#000014',
    text: '#00f0ff',
    accent: '#ff0080',
    border: '#00f0ff',
  },
  minimal: {
    name: 'Minimal',
    bg: '#ffffff',
    text: '#333333',
    accent: '#ff4757',
    border: '#e0e0e0',
  },
};

// Preset item counts for random menu
const ITEM_COUNTS = [5, 7, 10, 12, 15];

export default function QuickToolsPage() {
  const [activeTab, setActiveTab] = useState('themes');
  const [selectedTheme, setSelectedTheme] = useState('dark');
  const [randomPrice, setRandomPrice] = useState(50);
  const [randomCount, setRandomCount] = useState(7);
  const [randomItems, setRandomItems] = useState<string[]>([]);
  const [batchItems, setBatchItems] = useState('');
  const [exportFormat, setExportFormat] = useState('text');
  const [copied, setCopied] = useState(false);

  const currentTheme = VISUAL_THEMES[selectedTheme as keyof typeof VISUAL_THEMES];

  // Generate random menu
  const generateRandomMenu = () => {
    const shuffled = [...TIP_ITEMS].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, randomCount).map(item => item.name);
    setRandomItems(selected);
  };

  // Copy to clipboard
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Format batch export
  const formatBatchExport = () => {
    const items = batchItems.split('\n').filter(line => line.trim());
    if (exportFormat === 'text') {
      return items.map((item, i) => `${randomPrice}|${item}`).join('\n');
    } else if (exportFormat === 'html') {
      return items.map((item, i) => `<div class="menu-item">${item} - ${randomPrice}</div>`).join('\n');
    } else {
      return items.map((item, i) => `${item}: ${randomPrice}`).join(', ');
    }
  };

  return (
    <main className="min-h-screen p-4 bg-[#1a1a2e]">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="text-gray-400 hover:text-white text-sm mb-4 inline-block">
          ← Back to Home
        </Link>
        
        <h1 className="text-2xl font-bold text-[#ff4757] mb-2">⚡ Quick Tools</h1>
        <p className="text-gray-400 text-sm mb-6">
          Random menu generator, visual themes, and batch export tools
        </p>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6">
          {[
            { id: 'themes', label: '🎨 Visual Themes' },
            { id: 'random', label: '🎲 Random Menu' },
            { id: 'batch', label: '📋 Batch Export' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded text-sm font-medium ${
                activeTab === tab.id
                  ? 'bg-[#ff4757] text-white'
                  : 'bg-[#2f3542] hover:bg-[#3f4552] text-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Themes Tab */}
        {activeTab === 'themes' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[#2f3542] rounded-lg p-4">
              <h2 className="font-bold mb-3">Choose a Theme</h2>
              <div className="grid grid-cols-2 gap-2 mb-4">
                {Object.entries(VISUAL_THEMES).map(([key, theme]) => (
                  <button
                    key={key}
                    onClick={() => setSelectedTheme(key)}
                    className={`p-3 rounded text-left ${
                      selectedTheme === key
                        ? 'bg-[#ff4757] text-white'
                        : 'bg-[#1a1a2e] hover:bg-[#3f4552]'
                    }`}
                  >
                    <div className="font-medium">{theme.name}</div>
                    <div
                      className="w-full h-2 mt-2 rounded"
                      style={{ background: theme.accent }}
                    />
                  </button>
                ))}
              </div>
              <div className="text-sm text-gray-400">
                <strong>Best for:</strong>
                <ul className="list-disc list-inside mt-1">
                  <li>Dark: General use, professional</li>
                  <li>Neon: Gaming, tech, edgy</li>
                  <li>Pastel: Soft, friendly, cute</li>
                  <li>Luxury: High-end, VIP, exclusive</li>
                  <li>Cyberpunk: Futuristic, intense</li>
                  <li>Minimal: Clean, simple, elegant</li>
                </ul>
              </div>
            </div>

            <div className="bg-[#2f3542] rounded-lg p-4">
              <h2 className="font-bold mb-3">Preview</h2>
              <div
                className="rounded-lg p-4 space-y-2"
                style={{
                  background: currentTheme.bg,
                  color: currentTheme.text,
                }}
              >
                <div
                  className="text-center font-bold uppercase tracking-wider"
                  style={{ color: currentTheme.accent }}
                >
                  💰 Tip Menu
                </div>
                {['Flash Tits', 'Spank Ass', 'Use Toy', 'Get Naked'].map((item, i) => (
                  <div key={i} className="flex justify-between px-3 py-2 rounded">
                    <span>{item}</span>
                    <span style={{ color: currentTheme.accent }}>{(i + 1) * 50}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 text-sm text-gray-400">
                Theme: <strong style={{ color: currentTheme.accent }}>{currentTheme.name}</strong>
              </div>
            </div>
          </div>
        )}

        {/* Random Menu Tab */}
        {activeTab === 'random' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="bg-[#2f3542] rounded-lg p-4">
                <h2 className="font-bold mb-3">Random Menu Generator</h2>
                <p className="text-sm text-gray-400 mb-4">
                  Create a "lucky dip" menu where all items have the same price and one is selected randomly when tipped.
                </p>
                
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-gray-400 block mb-1">Price per item (tokens)</label>
                    <input
                      type="number"
                      value={randomPrice}
                      onChange={(e) => setRandomPrice(parseInt(e.target.value) || 0)}
                      className="w-full bg-[#1a1a2e] border border-gray-600 rounded px-3 py-2"
                    />
                  </div>

                  <div>
                    <label className="text-sm text-gray-400 block mb-1">Number of items</label>
                    <div className="flex gap-2 flex-wrap">
                      {ITEM_COUNTS.map((count) => (
                        <button
                          key={count}
                          onClick={() => setRandomCount(count)}
                          className={`px-3 py-1 rounded text-sm ${
                            randomCount === count
                              ? 'bg-[#ff4757] text-white'
                              : 'bg-[#1a1a2e] hover:bg-[#3f4552]'
                          }`}
                        >
                          {count}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={generateRandomMenu}
                    className="w-full bg-[#ff4757] hover:bg-[#ff4757]/80 text-white font-bold py-3 rounded"
                  >
                    🎲 Generate Random Menu
                  </button>
                </div>
              </div>

              {/* Generated Items */}
              {randomItems.length > 0 && (
                <div className="bg-[#2f3542] rounded-lg p-4">
                  <h3 className="font-bold mb-2">Generated Items</h3>
                  <div className="space-y-1">
                    {randomItems.map((item, i) => (
                      <div key={i} className="flex justify-between text-sm bg-[#1a1a2e] px-3 py-2 rounded">
                        <span>{item}</span>
                        <span className="text-[#ff4757]">{randomPrice}</span>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => copyToClipboard(randomItems.map(i => `${randomPrice}|${i}`).join('\n'))}
                    className="w-full mt-3 bg-[#2f3542] hover:bg-[#3f4552] text-white py-2 rounded text-sm"
                  >
                    {copied ? '✓ Copied!' : '📋 Copy for Dorothy\'s UltraApp'}
                  </button>
                </div>
              )}
            </div>

            {/* How to Use */}
            <div className="bg-[#ff4757]/20 border-2 border-[#ff4757] rounded-lg p-4">
              <h3 className="font-bold text-[#ff4757] mb-3">How to Use Random Menus</h3>
              <div className="space-y-4 text-sm">
                <div>
                  <strong>When to use:</strong>
                  <ul className="list-disc list-inside text-gray-300 mt-1">
                    <li>Quick games during stream</li>
                    <li>Engaging viewers with surprises</li>
                    <li>When you want to tip for action, not specific item</li>
                  </ul>
                </div>
                <div>
                  <strong>How it works:</strong>
                  <ol className="list-decimal list-inside text-gray-300 mt-1 space-y-1">
                    <li>Viewer tips the random price amount</li>
                    <li>You spin/draw a random item</li>
                    <li>Execute that action</li>
                  </ol>
                </div>
                <div>
                  <strong>Pro tip:</strong> Display the random items in chat or on a small overlay so viewers know what they could get!
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Batch Export Tab */}
        {activeTab === 'batch' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="bg-[#2f3542] rounded-lg p-4">
                <h2 className="font-bold mb-3">Batch Item Export</h2>
                <p className="text-sm text-gray-400 mb-4">
                  Paste multiple items (one per line) and export in various formats
                </p>
                
                <div className="mb-4">
                  <label className="text-sm text-gray-400 block mb-1">Items (one per line)</label>
                  <textarea
                    value={batchItems}
                    onChange={(e) => setBatchItems(e.target.value)}
                    placeholder="Flash Tits&#10;Spank Ass&#10;Use Toy&#10;Get Naked"
                    className="w-full bg-[#1a1a2e] border border-gray-600 rounded px-3 py-2 h-32 text-sm"
                  />
                </div>

                <div className="mb-4">
                  <label className="text-sm text-gray-400 block mb-1">Price per item</label>
                  <input
                    type="number"
                    value={randomPrice}
                    onChange={(e) => setRandomPrice(parseInt(e.target.value) || 0)}
                    className="w-full bg-[#1a1a2e] border border-gray-600 rounded px-3 py-2"
                  />
                </div>

                <div className="mb-4">
                  <label className="text-sm text-gray-400 block mb-1">Export Format</label>
                  <div className="flex gap-2">
                    {[
                      { id: 'text', label: 'Dorothy\'s' },
                      { id: 'html', label: 'HTML' },
                      { id: 'csv', label: 'CSV' },
                    ].map((format) => (
                      <button
                        key={format.id}
                        onClick={() => setExportFormat(format.id)}
                        className={`px-3 py-1 rounded text-sm ${
                          exportFormat === format.id
                            ? 'bg-[#ff4757] text-white'
                            : 'bg-[#1a1a2e] hover:bg-[#3f4552]'
                        }`}
                      >
                        {format.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => copyToClipboard(formatBatchExport())}
                  className="w-full bg-[#ff4757] hover:bg-[#ff4757]/80 text-white font-bold py-3 rounded"
                >
                  {copied ? '✓ Copied!' : '📋 Copy Export'}
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-[#2f3542] rounded-lg p-4">
                <h3 className="font-bold mb-2">Preview</h3>
                <pre className="bg-[#1a1a2e] p-3 rounded text-xs overflow-x-auto whitespace-pre-wrap">
                  {batchItems
                    ? formatBatchExport().substring(0, 500) + (formatBatchExport().length > 500 ? '...' : '')
                    : 'Enter items to see preview'}
                </pre>
              </div>

              <div className="bg-[#ff4757]/20 border-2 border-[#ff4757] rounded-lg p-4">
                <h3 className="font-bold text-[#ff4757] mb-2">Export Formats</h3>
                <div className="text-sm space-y-2">
                  <div>
                    <strong>Dorothy's UltraApp:</strong> <code className="text-[#ff4757]">50|Item Name</code>
                  </div>
                  <div>
                    <strong>HTML:</strong> <code className="text-[#ff4757]">&lt;div&gt;Item - 50&lt;/div&gt;</code>
                  </div>
                  <div>
                    <strong>CSV:</strong> <code className="text-[#ff4757]">Item: 50, Item 2: 50</code>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
