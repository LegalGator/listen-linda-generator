'use client';

import { useState, useCallback } from 'react';
import { GAME_IDEAS, GAME_CATEGORIES, GameIdea } from '@/data/games';

export default function GamesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedGame, setSelectedGame] = useState<GameIdea | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredGames = GAME_IDEAS.filter(game => {
    const matchesCategory = selectedCategory === 'all' || game.category === selectedCategory;
    const matchesSearch = game.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          game.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const copyGameSetup = useCallback((game: GameIdea) => {
    const text = `🎮 ${game.name}\n\n` +
      `📋 Setup:\n${game.setup.map((s, i) => `${i + 1}. ${s}`).join('\n')}\n\n` +
      `📜 Rules:\n${game.rules.map((r, i) => `${i + 1}. ${r}`).join('\n')}\n\n` +
      `💰 Tip Suggestions:\n${game.tipSuggestions.map(t => `${t.tokens} tokens - ${t.action}`).join('\n')}`;
    navigator.clipboard.writeText(text);
    alert('Game setup copied!');
  }, []);

  const copyTipMenu = useCallback((game: GameIdea) => {
    const text = game.tipSuggestions.map(t => `${t.tokens}|${t.action}`).join('\n');
    navigator.clipboard.writeText(text);
    alert('Tip menu copied in CB format!');
  }, []);

  return (
    <main className="min-h-screen p-4 bg-[#1a1a2e]">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <a href="/" className="text-gray-400 hover:text-white">← Back</a>
          <h1 className="text-2xl font-bold text-[#ff4757]">Games & Activities</h1>
        </div>

        {/* Game Integration Guide */}
        <div className="bg-[#2f3542] rounded-lg p-4 mb-4">
          <h2 className="font-bold text-[#ff4757] mb-3">🎮 How to Incorporate Games into Your Stream</h2>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <h3 className="font-semibold mb-1">Step 1: Choose a Game</h3>
              <p className="text-gray-400">Browse the games below and click one you like</p>
            </div>
            <div>
              <h3 className="font-semibold mb-1">Step 2: Copy the Tip Menu</h3>
              <p className="text-gray-400">Click "Copy Tips" for Dorothy's UltraApp format</p>
            </div>
            <div>
              <h3 className="font-semibold mb-1">Step 3: Add to Your App</h3>
              <p className="text-gray-400">Paste into Dorothy's UltraApp or your tip menu app</p>
            </div>
            <div>
              <h3 className="font-semibold mb-1">Step 4: Announce in Chat</h3>
              <p className="text-gray-400">Let viewers know what game you're playing!</p>
            </div>
          </div>
          <div className="mt-3 p-2 bg-[#1a1a2e] rounded text-xs">
            <strong>Pro Tip:</strong> Games keep viewers engaged and can increase tips! Rotate through different games each stream.
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Filter Panel */}
          <div className="lg:col-span-1 bg-[#2f3542] rounded-lg p-4">
            <h2 className="text-lg font-semibold mb-4">Filter Games</h2>
            
            <input
              type="text"
              placeholder="Search games..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#1a1a2e] border border-gray-600 rounded px-3 py-2 mb-4"
            />

            <div className="flex flex-wrap gap-2 mb-4">
              <button
                onClick={() => setSelectedCategory('all')}
                className={`px-3 py-1 text-sm rounded ${selectedCategory === 'all' ? 'bg-[#ff4757]' : 'bg-[#1a1a2e] hover:bg-[#3f4552]'}`}
              >
                All
              </button>
              {GAME_CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3 py-1 text-sm rounded ${selectedCategory === cat.id ? 'bg-[#ff4757]' : 'bg-[#1a1a2e] hover:bg-[#3f4552]'}`}
                >
                  {cat.icon} {cat.name}
                </button>
              ))}
            </div>

            <div className="space-y-2 max-h-[500px] overflow-y-auto">
              {filteredGames.map(game => (
                <button
                  key={game.id}
                  onClick={() => setSelectedGame(game)}
                  className={`w-full text-left p-3 rounded border transition-colors ${
                    selectedGame?.id === game.id 
                      ? 'bg-[#ff4757]/20 border-[#ff4757]' 
                      : 'bg-[#1a1a2e]/50 border-gray-700 hover:border-gray-500'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <span className="font-medium">{game.name}</span>
                    <span className={`text-xs px-2 py-0.5 rounded ${
                      game.difficulty === 'easy' ? 'bg-green-600/30 text-green-400' :
                      game.difficulty === 'medium' ? 'bg-yellow-600/30 text-yellow-400' :
                      'bg-red-600/30 text-red-400'
                    }`}>
                      {game.difficulty}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mt-1 line-clamp-2">{game.description}</p>
                  <div className="flex gap-2 mt-2 text-xs text-gray-500">
                    <span>⏱️ {game.duration}</span>
                    <span>📁 {game.category}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Game Details Panel */}
          <div className="lg:col-span-2 bg-[#2f3542] rounded-lg p-4">
            {selectedGame ? (
              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-xl font-bold">{selectedGame.name}</h2>
                    <p className="text-gray-400">{selectedGame.description}</p>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => copyGameSetup(selectedGame)} 
                      className="px-3 py-1 bg-[#ff4757] hover:bg-[#ff4757]/80 text-white rounded text-sm"
                    >
                      Copy All
                    </button>
                    <button 
                      onClick={() => copyTipMenu(selectedGame)} 
                      className="px-3 py-1 bg-[#1a1a2e] hover:bg-[#3f4552] text-white rounded text-sm"
                    >
                      📋 Copy Tips (CB Format)
                    </button>
                  </div>
                </div>

                {/* How to Incorporate Section */}
                <div className="bg-[#ff4757]/10 border border-[#ff4757]/30 rounded-lg p-3 mb-4">
                  <h3 className="font-semibold text-[#ff4757] mb-2">🎮 How to Incorporate This Game</h3>
                  <div className="text-sm text-gray-300 grid md:grid-cols-2 gap-2">
                    <div>1. Click "Copy Tips" above to get the tip menu</div>
                    <div>2. Paste into Dorothy's UltraApp (Goals section)</div>
                    <div>3. Or add to your regular tip menu</div>
                    <div>4. Announce in chat: "{selectedGame.name} time!"</div>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-4">
                  <div className="p-4 bg-[#1a1a2e] rounded">
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <span>📋</span> Setup
                    </h3>
                    <ol className="text-sm space-y-1">
                      {selectedGame.setup.map((step, i) => (
                        <li key={i} className="text-gray-300">{i + 1}. {step}</li>
                      ))}
                    </ol>
                  </div>

                  <div className="p-4 bg-[#1a1a2e] rounded">
                    <h3 className="font-semibold mb-2 flex items-center gap-2">
                      <span>📜</span> Rules
                    </h3>
                    <ol className="text-sm space-y-1">
                      {selectedGame.rules.map((rule, i) => (
                        <li key={i} className="text-gray-300">{i + 1}. {rule}</li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="p-4 bg-[#1a1a2e] rounded mb-4">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <span>💰</span> Tip Suggestions
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-2">
                    {selectedGame.tipSuggestions.map((tip, i) => (
                      <div key={i} className="flex justify-between items-center p-2 bg-[#2f3542] rounded">
                        <span className="text-sm">{tip.action}</span>
                        <span className="text-[#ff4757] font-bold text-sm">{tip.tokens}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 text-sm text-gray-400">
                  <span>⏱️ Duration: {selectedGame.duration}</span>
                  <span>📊 Difficulty: {selectedGame.difficulty}</span>
                  <span>📁 Category: {selectedGame.category}</span>
                </div>
              </div>
            ) : (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">🎮</div>
                <h3 className="text-xl font-semibold mb-2">Select a Game</h3>
                <p className="text-gray-400">Choose a game from the list to see setup instructions</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
