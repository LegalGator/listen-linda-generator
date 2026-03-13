'use client';

import { useState } from 'react';
import Link from 'next/link';

const CONTENT_FORMATS = [
  { id: 'opening', name: 'Opening Hook', icon: '🎬', time: '2-3 min', description: 'Grab attention in first 60 seconds' },
  { id: 'midstream', name: 'Mid-Stream Segments', icon: '🔄', time: '5-10 min', description: 'Keep engagement during stream' },
  { id: 'closing', name: 'Closing/CTA', icon: '👋', time: '2-3 min', description: 'End strong with call to action' },
  { id: 'donation', name: 'Donation Reactions', icon: '💰', time: '30 sec', description: 'Acknowledge tips with flair' },
  { id: 'gameplay', name: 'Gameplay Commentary', icon: '🎮', time: 'Variable', description: 'Engaging play-by-play' },
  { id: 'chat', name: 'Chat Interaction', icon: '💬', time: 'Variable', description: 'Respond to viewer comments' },
];

const HOOK_TEMPLATES = [
  { style: 'Curiosity', template: 'What happens when I [UNUSUAL ACTION]? Stay tuned to find out!' },
  { style: 'Challenge', template: 'Can I achieve [GOAL] before [TIME LIMIT]? Let\'s find out!' },
  { style: 'Tease', template: 'I\'ve got a SPECIAL surprise coming later... you won\'t want to miss it!' },
  { style: 'Direct', template: 'Hey everyone! Welcome to tonight\'s stream - let\'s have some fun!' },
];

const OUTLINE_TEMPLATES = [
  {
    name: 'Gaming Stream Outline',
    segments: [
      '👋 Opening hook + greeting',
      '🎮 Game selection with viewer input',
      '🎯 Set goals for the stream',
      '🔄 Rotate games every 30 min',
      '👀 Chat interactions',
      '🎉 Donation reactions',
      '👋 Closing CTA',
    ]
  },
  {
    name: 'Just Chatting/IRL Outline',
    segments: [
      '👋 Opening hook + topic intro',
      '💬 Q&A with chat',
      '🎲 Poll for next topic',
      '🔥 Hot take/controversial opinion',
      '👀 Viewer story sharing',
      '🎯 Tips & advice segment',
      '👋 Wrap up + next stream teaser',
    ]
  },
  {
    name: 'Fitness/Workout Stream',
    segments: [
      '💪 Warm-up & intro',
      '🎯 Set workout goals',
      '🔄 Main workout routine',
      '💦 Cool down stretch',
      '💬 Q&A about fitness',
      '🎉 Celebrate progress',
      '👋 Next stream preview',
    ]
  },
];

export default function ScriptsPage() {
  const [activeTab, setActiveTab] = useState('hooks');
  const [selectedFormat, setSelectedFormat] = useState<string | null>(null);
  const [customTopic, setCustomTopic] = useState('');
  const [generatedOutline, setGeneratedOutline] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const generateOutline = () => {
    const templates = OUTLINE_TEMPLATES;
    const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
    setGeneratedOutline(randomTemplate.segments);
  };

  const copyGenerated = () => {
    const text = generatedOutline.join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const copyAllHooks = () => {
    const text = HOOK_TEMPLATES.map(h => `[${h.style}] ${h.template}`).join('\n');
    navigator.clipboard.writeText(text);
    alert('All hooks copied!');
  };

  return (
    <main className="min-h-screen p-4 bg-[#1a1a2e]">
      <div className="max-w-5xl mx-auto">
        <Link href="/" className="text-gray-400 hover:text-white text-sm mb-4 inline-block">
          ← Back to Home
        </Link>
        
        <h1 className="text-2xl font-bold text-[#ff4757] mb-2">📝 Script & Outline Generator</h1>
        <p className="text-gray-400 text-sm mb-6">
          Generate hooks, outlines, and scripts for your content based on successful formats
        </p>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6">
          {[
            { id: 'hooks', label: '🎬 Hooks' },
            { id: 'outlines', label: '📋 Outlines' },
            { id: 'segments', label: '🔄 Segments' },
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

        {/* Hooks Tab */}
        {activeTab === 'hooks' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[#2f3542] rounded-lg p-4">
              <div className="flex justify-between items-center mb-3">
                <h2 className="font-bold">🎬 Hook Templates</h2>
                <button
                  onClick={copyAllHooks}
                  className="text-xs px-2 py-1 bg-[#1a1a2e] rounded hover:bg-[#3f4552]"
                >
                  Copy All
                </button>
              </div>

              <div className="space-y-3">
                {HOOK_TEMPLATES.map((hook, i) => (
                  <div key={i} className="bg-[#1a1a2e] p-3 rounded">
                    <div className="text-xs text-[#ff4757] mb-1">{hook.style}</div>
                    <div className="text-sm text-gray-300">{hook.template}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-[#2f3542] rounded-lg p-4">
                <h2 className="font-bold mb-3">🎯 Custom Hook Generator</h2>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-gray-400 block mb-1">Your Topic/Niche</label>
                    <input
                      type="text"
                      placeholder="e.g., Late night gaming, Fitness, ASMR"
                      value={customTopic}
                      onChange={(e) => setCustomTopic(e.target.value)}
                      className="w-full bg-[#1a1a2e] border border-gray-600 rounded px-3 py-2 text-sm"
                    />
                  </div>
                  <button
                    onClick={() => setGeneratedOutline([`Hook for ${customTopic || 'your topic'}:`, `Welcome to tonight's stream! We're doing something SPECIAL - ${customTopic || 'your content'}! Don't go anywhere!`])}
                    className="w-full bg-[#ff4757] hover:bg-[#ff4757]/80 text-white font-bold py-3 rounded"
                  >
                    Generate Custom Hook
                  </button>
                </div>
              </div>

              <div className="bg-[#ff4757]/20 border-2 border-[#ff4757] rounded-lg p-4">
                <h3 className="font-bold text-[#ff4757] mb-2">💡 Hook Writing Tips</h3>
                <ul className="text-sm text-gray-300 space-y-1 list-disc list-inside">
                  <li>Start with curiosity or surprise</li>
                  <li>Keep it under 10 words for the first sentence</li>
                  <li>Promise value or entertainment</li>
                  <li>Create urgency ("Don't miss this!")</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Outlines Tab */}
        {activeTab === 'outlines' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="bg-[#2f3542] rounded-lg p-4">
                <h2 className="font-bold mb-3">📋 Pre-Made Outlines</h2>
                <div className="space-y-3">
                  {OUTLINE_TEMPLATES.map((template, i) => (
                    <div key={i} className="bg-[#1a1a2e] p-3 rounded cursor-pointer hover:bg-[#3f4552]">
                      <div className="font-medium mb-2">{template.name}</div>
                      <ol className="text-xs text-gray-400 space-y-1 list-decimal list-inside">
                        {template.segments.map((seg, j) => (
                          <li key={j}>{seg}</li>
                        ))}
                      </ol>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-[#2f3542] rounded-lg p-4">
                <h2 className="font-bold mb-3">🎲 Random Outline Generator</h2>
                <p className="text-sm text-gray-400 mb-3">
                  Get a randomized outline based on successful stream formats
                </p>
                
                <button
                  onClick={generateOutline}
                  className="w-full bg-[#ff4757] hover:bg-[#ff4757]/80 text-white font-bold py-3 rounded mb-4"
                >
                  🎲 Generate Random Outline
                </button>

                {generatedOutline.length > 0 && (
                  <>
                    <div className="bg-[#1a1a2e] p-3 rounded mb-3">
                      <ol className="text-sm text-gray-300 space-y-2 list-decimal list-inside">
                        {generatedOutline.map((item, i) => (
                          <li key={i}>{item}</li>
                        ))}
                      </ol>
                    </div>
                    <button
                      onClick={copyGenerated}
                      className="w-full bg-[#2f3542] hover:bg-[#3f4552] text-white py-2 rounded text-sm"
                    >
                      {copied ? '✓ Copied!' : '📋 Copy Outline'}
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Segments Tab */}
        {activeTab === 'segments' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[#2f3542] rounded-lg p-4">
              <h2 className="font-bold mb-3">🔄 Content Segments</h2>
              <p className="text-sm text-gray-400 mb-4">
                Pre-built segments you can mix and match for your stream
              </p>

              <div className="space-y-2">
                {CONTENT_FORMATS.map((format) => (
                  <div
                    key={format.id}
                    onClick={() => setSelectedFormat(selectedFormat === format.id ? null : format.id)}
                    className={`flex justify-between items-center p-3 rounded cursor-pointer ${
                      selectedFormat === format.id ? 'bg-[#ff4757]/20 border border-[#ff4757]' : 'bg-[#1a1a2e] hover:bg-[#3f4552]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{format.icon}</span>
                      <div>
                        <div className="font-medium">{format.name}</div>
                        <div className="text-xs text-gray-400">{format.description}</div>
                      </div>
                    </div>
                    <span className="text-xs text-gray-500">{format.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {selectedFormat && (
                <div className="bg-[#2f3542] rounded-lg p-4">
                  <h2 className="font-bold mb-3">
                    {CONTENT_FORMATS.find(f => f.id === selectedFormat)?.icon}{' '}
                    {CONTENT_FORMATS.find(f => f.id === selectedFormat)?.name}
                  </h2>
                  
                  <div className="bg-[#1a1a2e] p-3 rounded text-sm">
                    <h4 className="font-medium mb-2">Script Template:</h4>
                    <p className="text-gray-300">
                      "Hey everyone! Welcome back to the stream. {CONTENT_FORMATS.find(f => f.id === selectedFormat)?.name} time - let's get this started!
                      <br/><br/>
                      [INSERT CONTENT HERE]
                      <br/><br/>
                      What do you guys think? Let me know in the chat!"
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      const text = `Segment: ${CONTENT_FORMATS.find(f => f.id === selectedFormat)?.name}\n\nScript Template:\n"Hey everyone! Welcome back to the stream. ${CONTENT_FORMATS.find(f => f.id === selectedFormat)?.name} time - let's get this started!"`;
                      navigator.clipboard.writeText(text);
                      alert('Segment copied!');
                    }}
                    className="w-full mt-3 bg-[#ff4757] hover:bg-[#ff4757]/80 text-white py-2 rounded text-sm"
                  >
                    📋 Copy Segment
                  </button>
                </div>
              )}

              <div className="bg-[#ff4757]/20 border-2 border-[#ff4757] rounded-lg p-4">
                <h3 className="font-bold text-[#ff4757] mb-2">⚡ Stream Flow Tips</h3>
                <ul className="text-sm text-gray-300 space-y-1 list-disc list-inside">
                  <li>Start strong with a hook</li>
                  <li>Change segments every 5-15 minutes</li>
                  <li>Always have a "Plan B" if engagement drops</li>
                  <li>End with a clear call to action</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
