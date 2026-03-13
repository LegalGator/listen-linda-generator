'use client';

import { useState, useCallback } from 'react';
import { PLATFORMS, PLATFORM_COMPARISON, formatForPlatform, TOKEN_CONVERSION } from '@/data/platforms';
import { PRESET_MENUS, TipItem } from '@/data/tip-items';

export default function PlatformsPage() {
  const [selectedPlatform, setSelectedPlatform] = useState(PLATFORMS[0]);
  const [menuItems, setMenuItems] = useState<TipItem[]>([]);
  const [tokenInput, setTokenInput] = useState(100);
  const [showComparison, setShowComparison] = useState(false);

  const loadPreset = useCallback((presetName: string) => {
    const preset = PRESET_MENUS[presetName];
    if (preset) {
      setMenuItems(preset.map(item => ({ ...item, id: `${item.id}-${Date.now()}` })));
    }
  }, []);

  const getFormattedOutput = useCallback(() => {
    if (menuItems.length === 0) return 'Load a preset or items first';
    return formatForPlatform(menuItems, selectedPlatform.id);
  }, [menuItems, selectedPlatform]);

  const copyOutput = useCallback(() => {
    const output = getFormattedOutput();
    navigator.clipboard.writeText(output);
    alert(`Copied for ${selectedPlatform.name}!`);
  }, [getFormattedOutput, selectedPlatform]);

  const convertTokens = useCallback((tokens: number) => {
    const conversion = TOKEN_CONVERSION[selectedPlatform.id as keyof typeof TOKEN_CONVERSION];
    if (conversion) {
      return tokens * conversion.tokenValue;
    }
    return tokens * 0.05;
  }, [selectedPlatform]);

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <a href="/" className="text-gray-400 hover:text-white">← Back</a>
          <h1 className="text-2xl font-bold">Multi-Platform Export</h1>
        </div>

        <div className="mb-4 p-4 bg-secondary/20 rounded-lg border border-gray-700">
          <p className="text-sm text-gray-400">
            Generate menus formatted for Chaturbate, Stripchat, Fansly, OnlyFans, Camsoda, Sinparty, and Joystick.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <div className="card mb-4">
              <h2 className="text-lg font-semibold mb-4">Platforms</h2>
              <div className="space-y-2">
                {PLATFORMS.map(platform => (
                  <button
                    key={platform.id}
                    onClick={() => setSelectedPlatform(platform)}
                    className={`w-full text-left p-3 rounded border transition-colors ${
                      selectedPlatform.id === platform.id 
                        ? 'border-primary bg-primary/10' 
                        : 'border-gray-700 bg-secondary/30 hover:border-gray-500'
                    }`}
                    style={{ borderLeftWidth: '4px', borderLeftColor: platform.color }}
                  >
                    <span className="font-medium">{platform.name}</span>
                    <span className="text-xs text-gray-400 block">{platform.type}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="card">
              <h2 className="text-sm font-semibold mb-2">Token Calculator</h2>
              <div className="flex gap-2 mb-2">
                <input
                  type="number"
                  value={tokenInput}
                  onChange={(e) => setTokenInput(parseInt(e.target.value) || 0)}
                  className="input-field w-24"
                />
                <span className="text-gray-400">tokens</span>
              </div>
              <div className="text-lg font-bold text-primary">
                = ${convertTokens(tokenInput).toFixed(2)} USD
              </div>
              <p className="text-xs text-gray-500 mt-1">
                After {selectedPlatform.name} takes their cut
              </p>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-6">
            <div className="card">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-xl font-bold" style={{ color: selectedPlatform.color }}>
                    {selectedPlatform.name}
                  </h2>
                  <p className="text-gray-400">{selectedPlatform.type} platform</p>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-400">Platform Fee</div>
                  <div className="text-primary font-semibold">{selectedPlatform.platformFee}</div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <div className="p-3 bg-secondary/30 rounded">
                  <h3 className="text-sm font-semibold text-gray-400 mb-1">Menu Format</h3>
                  <p className="text-sm font-mono">{selectedPlatform.menuFormat}</p>
                </div>
                <div className="p-3 bg-secondary/30 rounded">
                  <h3 className="text-sm font-semibold text-gray-400 mb-1">Goal Format</h3>
                  <p className="text-sm font-mono">{selectedPlatform.goalFormat}</p>
                </div>
              </div>

              <div className="mb-4">
                <h3 className="text-sm font-semibold mb-2">Tips for {selectedPlatform.name}</h3>
                <ul className="space-y-1">
                  {selectedPlatform.tips.map((tip, i) => (
                    <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                      <span className="text-primary">•</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="card">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Generate Export</h2>
                <div className="flex gap-2">
                  {Object.keys(PRESET_MENUS).map(preset => (
                    <button
                      key={preset}
                      onClick={() => loadPreset(preset)}
                      className="px-3 py-1 text-sm bg-secondary hover:bg-secondary/80 rounded"
                    >
                      {preset === 'chetLafare' ? 'Chet' : preset === 'ultrabot' ? 'Ultra' : preset.slice(0, 4)}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-400">
                    {menuItems.length} items loaded
                  </span>
                  <button onClick={copyOutput} className="btn-primary text-sm">
                    Copy for {selectedPlatform.name}
                  </button>
                </div>
                <pre className="bg-dark p-4 rounded text-sm overflow-x-auto max-h-64 overflow-y-auto font-mono">
                  {getFormattedOutput()}
                </pre>
              </div>

              <div className="p-3 bg-secondary/30 rounded">
                <h3 className="text-sm font-semibold mb-2">Format Example</h3>
                <pre className="text-xs text-gray-400 font-mono whitespace-pre-wrap">
                  {selectedPlatform.formatExample.join('\n')}
                </pre>
              </div>
            </div>

            <div className="card">
              <button
                onClick={() => setShowComparison(!showComparison)}
                className="flex justify-between items-center w-full"
              >
                <h2 className="text-lg font-semibold">Platform Comparison</h2>
                <span className="text-gray-400">{showComparison ? '▲' : '▼'}</span>
              </button>

              {showComparison && (
                <div className="mt-4 overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-gray-700">
                        <th className="text-left p-2">Feature</th>
                        {PLATFORMS.slice(0, 5).map(p => (
                          <th key={p.id} className="text-left p-2">{p.name}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {PLATFORM_COMPARISON.map(row => (
                        <tr key={row.feature} className="border-b border-gray-800">
                          <td className="p-2 text-gray-400">{row.feature}</td>
                          {PLATFORMS.slice(0, 5).map(p => (
                            <td key={p.id} className="p-2">
                              {(row as Record<string, string>)[p.id] || '-'}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
