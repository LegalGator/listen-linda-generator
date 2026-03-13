'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function AISidekickPage() {
  const [activeTab, setActiveTab] = useState('virtual-host');
  const [chatResponses, setChatResponses] = useState([
    { trigger: 'hello', response: 'Hey there! Thanks for stopping by! 💕' },
    { trigger: 'how are you', response: 'I\'m doing great, thanks for asking! How are you today?' },
    { trigger: 'love you', response: 'Aww, you\'re so sweet! Thanks for the love! ❤️' },
    { trigger: 'tip', response: 'Thanks for the tip! You\'re amazing! 💕' },
  ]);
  const [newTrigger, setNewTrigger] = useState('');
  const [newResponse, setNewResponse] = useState('');
  const [copied, setCopied] = useState(false);

  const addChatResponse = () => {
    if (newTrigger && newResponse) {
      setChatResponses([...chatResponses, { trigger: newTrigger, response: newResponse }]);
      setNewTrigger('');
      setNewResponse('');
    }
  };

  const removeChatResponse = (index: number) => {
    setChatResponses(chatResponses.filter((_, i) => i !== index));
  };

  const copyChatResponses = () => {
    const text = chatResponses.map(r => `${r.trigger}|${r.response}`).join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Generate Python code for chat bot
  const generatePythonCode = () => {
    return `import discord
import asyncio

class ChatBot:
    def __init__(self):
        self.responses = {
${chatResponses.map(r => `            "${r.trigger}": "${r.response}"`).join(',\n')}
        }
    
    def get_response(self, message):
        msg_lower = message.lower()
        for trigger, response in self.responses.items():
            if trigger in msg_lower:
                return response
        return None

# Usage in your stream bot
bot = ChatBot()
`;
  };

  return (
    <main className="min-h-screen p-4 bg-[#1a1a2e]">
      <div className="max-w-5xl mx-auto">
        <Link href="/" className="text-gray-400 hover:text-white text-sm mb-4 inline-block">
          ← Back to Home
        </Link>
        
        <h1 className="text-2xl font-bold text-[#ff4757] mb-2">🤖 AI Virtual Sidekick</h1>
        <p className="text-gray-400 text-sm mb-6">
          Create an AI assistant that interacts with your chat, answers questions, and keeps the conversation flowing
        </p>

        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6">
          {[
            { id: 'virtual-host', label: '👤 Virtual Host' },
            { id: 'sentiment', label: '📊 Sentiment Analysis' },
            { id: 'triggers', label: '⚡ Trigger Responses' },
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

        {/* Virtual Host Tab */}
        {activeTab === 'virtual-host' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[#2f3542] rounded-lg p-4">
              <h2 className="font-bold mb-3">👤 Virtual Host Configuration</h2>
              <p className="text-sm text-gray-400 mb-4">
                Set up responses for common viewer questions and interactions
              </p>

              <div className="space-y-4">
                <div>
                  <label className="text-sm text-gray-400 block mb-1">Greeting Response</label>
                  <input
                    type="text"
                    defaultValue="Hey there! Thanks for stopping by! 💕"
                    className="w-full bg-[#1a1a2e] border border-gray-600 rounded px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-400 block mb-1">About Me Response</label>
                  <input
                    type="text"
                    defaultValue="I'm here to keep the chat fun and engaging while the streamer is busy!"
                    className="w-full bg-[#1a1a2e] border border-gray-600 rounded px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-400 block mb-1">Tip Acknowledgment</label>
                  <input
                    type="text"
                    defaultValue="OMG thank you SO much! You're the best! 💕🎉"
                    className="w-full bg-[#1a1a2e] border border-gray-600 rounded px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-400 block mb-1">Room Topic Reminder</label>
                  <input
                    type="text"
                    defaultValue="Don't forget to check out the tip menu! Click the 💰 icon!"
                    className="w-full bg-[#1a1a2e] border border-gray-600 rounded px-3 py-2 text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="bg-[#2f3542] rounded-lg p-4">
              <h2 className="font-bold mb-3">🎯 Use Cases</h2>
              <div className="space-y-3 text-sm">
                <div className="bg-[#1a1a2e] p-3 rounded">
                  <strong>During quiet periods:</strong>
                  <p className="text-gray-400">Ask viewers questions, share fun facts, or start conversations</p>
                </div>
                <div className="bg-[#1a1a2e] p-3 rounded">
                  <strong>When streamer is busy:</strong>
                  <p className="text-gray-400">Answer common questions about tip menu, goals, or schedule</p>
                </div>
                <div className="bg-[#1a1a2e] p-3 rounded">
                  <strong>Engagement booster:</strong>
                  <p className="text-gray-400">Acknowledge tips, welcome new viewers, and keep energy up</p>
                </div>
                <div className="bg-[#1a1a2e] p-3 rounded">
                  <strong>Moderation helper:</strong>
                  <p className="text-gray-400">Gently remind users of room rules when needed</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Sentiment Analysis Tab */}
        {activeTab === 'sentiment' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-[#2f3542] rounded-lg p-4">
              <h2 className="font-bold mb-3">📊 Chat Sentiment Analysis</h2>
              <p className="text-sm text-gray-400 mb-4">
                Monitor chat for negative sentiment and spam
              </p>

              <div className="space-y-4">
                <div className="flex items-center justify-between bg-[#1a1a2e] p-3 rounded">
                  <div>
                    <div className="font-medium">Enable Negative Sentiment Detection</div>
                    <div className="text-xs text-gray-400">Detects rude or hostile messages</div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#ff4757]"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between bg-[#1a1a2e] p-3 rounded">
                  <div>
                    <div className="font-medium">Spam Detection</div>
                    <div className="text-xs text-gray-400">Detect repeated messages and caps</div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#ff4757]"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between bg-[#1a1a2e] p-3 rounded">
                  <div>
                    <div className="font-medium">Auto-Timeout on Violation</div>
                    <div className="text-xs text-gray-400">Automatically timeout repeat offenders</div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#ff4757]"></div>
                  </label>
                </div>
              </div>
            </div>

            <div className="bg-[#2f3542] rounded-lg p-4">
              <h2 className="font-bold mb-3">⚠️ Moderation Rules</h2>
              <div className="space-y-3 text-sm">
                <div className="bg-[#1a1a2e] p-3 rounded">
                  <strong>Spam Keywords:</strong>
                  <p className="text-gray-400">Lists, !commands, excessive CAPS, repeated characters</p>
                </div>
                <div className="bg-[#1a1a2e] p-3 rounded">
                  <strong>Negative Sentiment:</strong>
                  <p className="text-gray-400">Rude language, hate speech, harassment</p>
                </div>
                <div className="bg-[#1a1a2e] p-3 rounded">
                  <strong>Response Actions:</strong>
                  <p className="text-gray-400">Warn → Delete → Timeout → Ban</p>
                </div>
                <div className="bg-[#1a1a2e] p-3 rounded">
                  <strong>Auto-Response:</strong>
                  <p className="text-gray-400">"Please be respectful in chat! 💕"</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Trigger Responses Tab */}
        {activeTab === 'triggers' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="bg-[#2f3542] rounded-lg p-4">
                <h2 className="font-bold mb-3">⚡ Trigger Response Editor</h2>
                <p className="text-sm text-gray-400 mb-4">
                  Add custom responses that trigger when viewers type specific words
                </p>

                <div className="space-y-2 mb-4">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Trigger word (e.g., hello)"
                      value={newTrigger}
                      onChange={(e) => setNewTrigger(e.target.value)}
                      className="flex-1 bg-[#1a1a2e] border border-gray-600 rounded px-3 py-2 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Response"
                      value={newResponse}
                      onChange={(e) => setNewResponse(e.target.value)}
                      className="flex-1 bg-[#1a1a2e] border border-gray-600 rounded px-3 py-2 text-sm"
                    />
                    <button
                      onClick={addChatResponse}
                      className="px-4 bg-[#ff4757] hover:bg-[#ff4757]/80 text-white rounded text-sm"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {chatResponses.map((item, index) => (
                    <div key={index} className="flex items-center gap-2 bg-[#1a1a2e] p-2 rounded text-sm">
                      <span className="bg-[#ff4757]/20 text-[#ff4757] px-2 py-0.5 rounded">
                        {item.trigger}
                      </span>
                      <span className="flex-1 text-gray-300">{item.response}</span>
                      <button
                        onClick={() => removeChatResponse(index)}
                        className="text-red-400 hover:text-red-300"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>

                <button
                  onClick={copyChatResponses}
                  className="w-full mt-4 bg-[#2f3542] hover:bg-[#3f4552] text-white py-2 rounded text-sm"
                >
                  {copied ? '✓ Copied!' : '📋 Copy Trigger Config'}
                </button>
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-[#2f3542] rounded-lg p-4">
                <h2 className="font-bold mb-3">🤖 Python Code Example</h2>
                <p className="text-sm text-gray-400 mb-3">
                  Copy this code to use with your stream bot (requires Python)
                </p>
                <pre className="bg-[#1a1a2e] p-3 rounded text-xs overflow-x-auto text-gray-300">
                  {generatePythonCode()}
                </pre>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(generatePythonCode());
                    alert('Code copied!');
                  }}
                  className="w-full mt-3 bg-[#ff4757] hover:bg-[#ff4757]/80 text-white py-2 rounded text-sm"
                >
                  📋 Copy Python Code
                </button>
              </div>

              <div className="bg-[#ff4757]/20 border-2 border-[#ff4757] rounded-lg p-4">
                <h3 className="font-bold text-[#ff4757] mb-2">💡 Tips for Trigger Responses</h3>
                <ul className="text-sm text-gray-300 space-y-1 list-disc list-inside">
                  <li>Use common greetings (hello, hey, hi)</li>
                  <li>Trigger on tip-related words (tip, donate, gift)</li>
                  <li>Respond to questions about you/stream</li>
                  <li>Keep responses short and energetic</li>
                  <li>Use emojis to add personality</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
