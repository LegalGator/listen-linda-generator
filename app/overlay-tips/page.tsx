'use client';

import { useState } from 'react';
import { OVERLAY_TIPS, COLOR_PALETTES, FONT_RECOMMENDATIONS } from '@/data/overlay-tips';

export default function OverlayTipsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredTips = selectedCategory === 'all' 
    ? OVERLAY_TIPS 
    : OVERLAY_TIPS.filter(tip => tip.category.toLowerCase() === selectedCategory);

  const categories = [...new Set(OVERLAY_TIPS.map(t => t.category))];

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <a href="/" className="text-gray-400 hover:text-white">← Back</a>
          <h1 className="text-2xl font-bold">Overlay Design Tips</h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="card">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Design Tips</h2>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className={`px-3 py-1 text-sm rounded ${selectedCategory === 'all' ? 'bg-primary' : 'bg-secondary'}`}
                  >
                    All
                  </button>
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat.toLowerCase())}
                      className={`px-3 py-1 text-sm rounded ${selectedCategory === cat.toLowerCase() ? 'bg-primary' : 'bg-secondary'}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {filteredTips.map(tip => (
                  <div key={tip.id} className="p-4 bg-secondary/30 rounded border border-gray-700">
                    <h3 className="font-semibold mb-1">{tip.title}</h3>
                    <p className="text-sm text-gray-400 mb-3">{tip.description}</p>
                    <ul className="space-y-1">
                      {tip.tips.map((t, i) => (
                        <li key={i} className="text-sm flex items-start gap-2">
                          <span className="text-primary">•</span>
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="card">
              <h2 className="text-lg font-semibold mb-4">Color Palettes</h2>
              <div className="space-y-3">
                {COLOR_PALETTES.map(palette => (
                  <div key={palette.name} className="p-3 bg-secondary/30 rounded">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium text-sm">{palette.name}</span>
                      <span className="text-xs text-gray-500">{palette.description}</span>
                    </div>
                    <div className="flex gap-1">
                      <div className="w-8 h-8 rounded" style={{ backgroundColor: palette.primary }} title="Primary" />
                      <div className="w-8 h-8 rounded" style={{ backgroundColor: palette.secondary }} title="Secondary" />
                      <div className="w-8 h-8 rounded" style={{ backgroundColor: palette.accent }} title="Accent" />
                      <div className="w-8 h-8 rounded border border-gray-600" style={{ backgroundColor: palette.background }} title="Background" />
                    </div>
                    <div className="mt-2 text-xs font-mono text-gray-500">
                      {palette.primary}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <h2 className="text-lg font-semibold mb-4">Font Recommendations</h2>
              <div className="space-y-2">
                {FONT_RECOMMENDATIONS.map(font => (
                  <div key={font.name} className="p-2 bg-secondary/30 rounded">
                    <div className="flex justify-between items-center">
                      <span className="font-medium" style={{ fontFamily: font.name }}>{font.name}</span>
                      <span className="text-xs text-gray-500">{font.category}</span>
                    </div>
                    <p className="text-xs text-gray-400">Use for: {font.use}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-3 bg-accent/20 rounded text-sm">
                <strong>Tip:</strong> Load these fonts from <a href="https://fonts.google.com" target="_blank" rel="noopener" className="text-primary underline">Google Fonts</a> for free.
              </div>
            </div>

            <div className="card">
              <h2 className="text-lg font-semibold mb-4">Quick OBS Setup</h2>
              <ol className="text-sm space-y-2">
                <li className="flex gap-2">
                  <span className="text-primary font-bold">1.</span>
                  <span>Add Text (GDI+) source</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">2.</span>
                  <span>Check "Read from file"</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">3.</span>
                  <span>Select downloaded .txt file</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">4.</span>
                  <span>Customize font and colors</span>
                </li>
                <li className="flex gap-2">
                  <span className="text-primary font-bold">5.</span>
                  <span>Position in scene</span>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
