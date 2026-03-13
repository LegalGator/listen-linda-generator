'use client';

import { useState, useCallback, useEffect } from 'react';

interface OverlayConfig {
  name: string;
  content: string;
  showProgress: boolean;
  goalName: string;
  goalCurrent: number;
  goalTarget: number;
  menuTitle: string;
  menuItems: { name: string; tip: number }[];
}

const DEFAULT_CONFIG: OverlayConfig = {
  name: 'My Overlay',
  content: '',
  showProgress: true,
  goalName: 'Get Naked',
  goalCurrent: 0,
  goalTarget: 500,
  menuTitle: 'Tip Menu',
  menuItems: [
    { name: 'Flash', tip: 50 },
    { name: 'Spank', tip: 30 },
    { name: 'PM', tip: 20 },
  ],
};

export default function OBSPage() {
  const [config, setConfig] = useState<OverlayConfig>(DEFAULT_CONFIG);
  const [activeTab, setActiveTab] = useState<'goal' | 'menu' | 'custom'>('goal');

  useEffect(() => {
    const saved = localStorage.getItem('obsConfig');
    if (saved) {
      setConfig(JSON.parse(saved));
    }
  }, []);

  const saveConfig = useCallback(() => {
    localStorage.setItem('obsConfig', JSON.stringify(config));
    alert('Configuration saved!');
  }, [config]);

  const generateGoalText = useCallback(() => {
    const remaining = config.goalTarget - config.goalCurrent;
    const percent = Math.min(100, (config.goalCurrent / config.goalTarget) * 100);
    return `🎯 ${config.goalName}: ${config.goalCurrent}/${config.goalTarget} (${percent.toFixed(1)}%) | ${remaining} remaining`;
  }, [config]);

  const generateMenuText = useCallback(() => {
    const items = config.menuItems
      .sort((a, b) => a.tip - b.tip)
      .map(item => `${item.name}: ${item.tip}`)
      .join(' | ');
    return `${config.menuTitle}\n${items}`;
  }, [config]);

  const downloadFile = useCallback((filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  }, []);

  const downloadGoalFile = useCallback(() => {
    downloadFile('goal.txt', generateGoalText());
  }, [downloadFile, generateGoalText]);

  const downloadMenuFile = useCallback(() => {
    downloadFile('menu.txt', generateMenuText());
  }, [downloadFile, generateMenuText]);

  const downloadCustomFile = useCallback(() => {
    downloadFile('custom.txt', config.content);
  }, [downloadFile, config.content]);

  const addMenuItem = useCallback(() => {
    setConfig(prev => ({
      ...prev,
      menuItems: [...prev.menuItems, { name: 'New Item', tip: 50 }]
    }));
  }, []);

  const updateMenuItem = useCallback((index: number, field: 'name' | 'tip', value: string | number) => {
    setConfig(prev => ({
      ...prev,
      menuItems: prev.menuItems.map((item, i) => 
        i === index ? { ...item, [field]: value } : item
      )
    }));
  }, []);

  const removeMenuItem = useCallback((index: number) => {
    setConfig(prev => ({
      ...prev,
      menuItems: prev.menuItems.filter((_, i) => i !== index)
    }));
  }, []);

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <a href="/" className="text-gray-400 hover:text-white">← Back</a>
          <h1 className="text-2xl font-bold">OBS Overlay Generator</h1>
        </div>

        <div className="card mb-6">
          <p className="text-gray-400 text-sm mb-2">
            Generate text files to use as OBS text sources. Edit values, then download and point OBS to the file.
          </p>
          <button onClick={saveConfig} className="btn-secondary text-sm">Save Configuration</button>
        </div>

        <div className="flex gap-2 mb-6">
          {(['goal', 'menu', 'custom'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded transition-colors ${
                activeTab === tab ? 'bg-primary text-white' : 'bg-secondary hover:bg-secondary/80'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="card">
            {activeTab === 'goal' && (
              <>
                <h2 className="text-lg font-semibold mb-4">Goal Overlay</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm mb-1">Goal Name</label>
                    <input
                      type="text"
                      value={config.goalName}
                      onChange={(e) => setConfig(prev => ({ ...prev, goalName: e.target.value }))}
                      className="input-field w-full"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm mb-1">Current</label>
                      <input
                        type="number"
                        value={config.goalCurrent}
                        onChange={(e) => setConfig(prev => ({ ...prev, goalCurrent: parseInt(e.target.value) || 0 }))}
                        className="input-field w-full"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-1">Target</label>
                      <input
                        type="number"
                        value={config.goalTarget}
                        onChange={(e) => setConfig(prev => ({ ...prev, goalTarget: parseInt(e.target.value) || 0 }))}
                        className="input-field w-full"
                      />
                    </div>
                  </div>
                  <button onClick={downloadGoalFile} className="btn-primary w-full">
                    Download goal.txt
                  </button>
                </div>
              </>
            )}

            {activeTab === 'menu' && (
              <>
                <h2 className="text-lg font-semibold mb-4">Menu Overlay</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm mb-1">Menu Title</label>
                    <input
                      type="text"
                      value={config.menuTitle}
                      onChange={(e) => setConfig(prev => ({ ...prev, menuTitle: e.target.value }))}
                      className="input-field w-full"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-sm">Menu Items</label>
                      <button onClick={addMenuItem} className="text-primary text-sm">+ Add</button>
                    </div>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {config.menuItems.map((item, i) => (
                        <div key={i} className="flex gap-2">
                          <input
                            type="text"
                            value={item.name}
                            onChange={(e) => updateMenuItem(i, 'name', e.target.value)}
                            className="input-field flex-1"
                          />
                          <input
                            type="number"
                            value={item.tip}
                            onChange={(e) => updateMenuItem(i, 'tip', parseInt(e.target.value) || 0)}
                            className="input-field w-20"
                          />
                          <button onClick={() => removeMenuItem(i)} className="text-red-400">×</button>
                        </div>
                      ))}
                    </div>
                  </div>
                  <button onClick={downloadMenuFile} className="btn-primary w-full">
                    Download menu.txt
                  </button>
                </div>
              </>
            )}

            {activeTab === 'custom' && (
              <>
                <h2 className="text-lg font-semibold mb-4">Custom Overlay</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm mb-1">Custom Text</label>
                    <textarea
                      value={config.content}
                      onChange={(e) => setConfig(prev => ({ ...prev, content: e.target.value }))}
                      className="input-field w-full h-48 resize-none"
                      placeholder="Enter any custom text for your overlay..."
                    />
                  </div>
                  <button onClick={downloadCustomFile} className="btn-primary w-full">
                    Download custom.txt
                  </button>
                </div>
              </>
            )}
          </div>

          <div className="card">
            <h2 className="text-lg font-semibold mb-4">Preview</h2>
            <div className="bg-dark p-4 rounded border border-gray-700 font-mono text-sm">
              <pre className="whitespace-pre-wrap">
                {activeTab === 'goal' && generateGoalText()}
                {activeTab === 'menu' && generateMenuText()}
                {activeTab === 'custom' && (config.content || 'Enter custom text...')}
              </pre>
            </div>

            <div className="mt-6 p-4 bg-secondary/20 rounded">
              <h3 className="font-semibold mb-2">How to use in OBS:</h3>
              <ol className="text-sm text-gray-400 space-y-1">
                <li>1. Download the .txt file</li>
                <li>2. In OBS, add a "Text (GDI+)" source</li>
                <li>3. Check "Read from file"</li>
                <li>4. Select the downloaded .txt file</li>
                <li>5. Style as needed</li>
                <li>6. Update values here and download again to refresh</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
