'use client';

import { useState } from 'react';
import Link from 'next/link';

const POPULAR_NICHES = [
  { id: 'gaming', name: 'Gaming', icon: '🎮', topics: ['Minecraft', 'Fortnite', 'Valorant', 'GTA RP', 'Just Chatting'] },
  { id: 'irl', name: 'IRL/Vlog', icon: '🚶', topics: ['Travel', 'Food', 'Fashion', 'Day in the Life', 'Challenges'] },
  { id: 'fitness', name: 'Fitness', icon: '💪', topics: ['Workout', 'Yoga', 'Dance', 'Health Tips', 'Transformation'] },
  { id: 'beauty', name: 'Beauty/ASMR', icon: '💅', topics: ['Makeup Tutorials', 'Skincare', 'Relaxation', 'Unboxing'] },
  { id: 'adult', name: 'Adult Entertainment', icon: '💋', topics: ['Camming Tips', 'Modeling', 'OnlyFans Promotion', 'Content Creation'] },
  { id: 'music', name: 'Music', icon: '🎵', topics: ['DJ Sets', 'Singing', 'Production', 'Live Performance'] },
];

const TRENDING_TOPICS = [
  { topic: 'Late Night Vibes', searchVolume: 12000, competition: 'Medium', trend: '+15%', category: 'Adult' },
  { topic: 'Gaming with Viewers', searchVolume: 8500, competition: 'High', trend: '+22%', category: 'Gaming' },
  { topic: 'ASMR Relaxation', searchVolume: 15000, competition: 'Medium', trend: '+8%', category: 'Beauty' },
  { topic: 'Fitness Challenges', searchVolume: 6200, competition: 'Low', trend: '+35%', category: 'Fitness' },
  { topic: 'Cooking Stream', searchVolume: 4800, competition: 'Low', trend: '+28%', category: 'IRL' },
  { topic: 'Music Requests', searchVolume: 9200, competition: 'Medium', trend: '+12%', category: 'Music' },
];

const COMPETITOR_DATA = [
  { name: 'StreamStar_Alex', niche: 'Gaming/IRL', avgViewers: 250, contentStyle: 'High Energy', bestTime: '8-11 PM EST', followers: '45K' },
  { name: 'MidnightQueen', niche: 'Adult/ASMR', avgViewers: 180, contentStyle: 'Relaxed', bestTime: '10 PM-2 AM EST', followers: '32K' },
  { name: 'FitQueen', niche: 'Fitness', avgViewers: 120, contentStyle: 'Educational', bestTime: '6-9 PM EST', followers: '28K' },
  { name: 'DJ_Vibes', niche: 'Music', avgViewers: 300, contentStyle: 'Party', bestTime: '11 PM-3 AM EST', followers: '55K' },
];

export default function TrendsPage() {
  const [selectedNiche, setSelectedNiche] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTopics = TRENDING_TOPICS.filter(topic =>
    topic.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
    topic.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const copyTrendAlert = () => {
    const text = `🔥 Trending Topics:\n${TRENDING_TOPICS.map(t => `• ${t.topic} (${t.trend})`).join('\n')}`;
    navigator.clipboard.writeText(text);
    alert('Trending topics copied!');
  };

  const copyCompetitorInsights = () => {
    const text = `📊 Competitor Insights:\n${COMPETITOR_DATA.map(c => `• ${c.name}: ${c.niche} | Best: ${c.bestTime}`).join('\n')}`;
    navigator.clipboard.writeText(text);
    alert('Competitor insights copied!');
  };

  return (
    <main className="min-h-screen p-4 bg-[#1a1a2e]">
      <div className="max-w-5xl mx-auto">
        <Link href="/" className="text-gray-400 hover:text-white text-sm mb-4 inline-block">
          ← Back to Home
        </Link>
        
        <h1 className="text-2xl font-bold text-[#ff4757] mb-2">📈 Trend & Competitor Monitoring</h1>
        <p className="text-gray-400 text-sm mb-6">
          Track popular topics in your niche and analyze competitors to find content opportunities
        </p>

        {/* Niche Selection */}
        <div className="bg-[#2f3542] rounded-lg p-4 mb-6">
          <h2 className="font-bold mb-3">Select Your Niche</h2>
          <div className="flex flex-wrap gap-2">
            {POPULAR_NICHES.map((niche) => (
              <button
                key={niche.id}
                onClick={() => setSelectedNiche(selectedNiche === niche.id ? null : niche.id)}
                className={`px-4 py-2 rounded-full text-sm ${
                  selectedNiche === niche.id
                    ? 'bg-[#ff4757] text-white'
                    : 'bg-[#1a1a2e] hover:bg-[#3f4552] text-gray-300'
                }`}
              >
                {niche.icon} {niche.name}
              </button>
            ))}
          </div>
          
          {selectedNiche && (
            <div className="mt-4 p-3 bg-[#1a1a2e] rounded text-sm">
              <strong>Popular {POPULAR_NICHES.find(n => n.id === selectedNiche)?.name} Topics:</strong>
              <div className="flex flex-wrap gap-1 mt-2">
                {POPULAR_NICHES.find(n => n.id === selectedNiche)?.topics.map((topic) => (
                  <span key={topic} className="px-2 py-1 bg-[#2f3542] rounded text-xs">{topic}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Trending Topics */}
          <div className="space-y-4">
            <div className="bg-[#2f3542] rounded-lg p-4">
              <div className="flex justify-between items-center mb-3">
                <h2 className="font-bold">🔥 Trending Topics</h2>
                <button
                  onClick={copyTrendAlert}
                  className="text-xs px-2 py-1 bg-[#1a1a2e] rounded hover:bg-[#3f4552]"
                >
                  Copy List
                </button>
              </div>

              <div className="mb-3">
                <input
                  type="text"
                  placeholder="Search trends..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-[#1a1a2e] border border-gray-600 rounded px-3 py-2 text-sm"
                />
              </div>

              <div className="space-y-2 max-h-80 overflow-y-auto">
                {filteredTopics.map((topic, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center p-2 bg-[#1a1a2e] rounded hover:bg-[#3f4552] cursor-pointer"
                  >
                    <div>
                      <div className="font-medium">{topic.topic}</div>
                      <div className="text-xs text-gray-400">{topic.category}</div>
                    </div>
                    <div className="text-right">
                      <div className={`text-sm ${
                        topic.trend.startsWith('+') ? 'text-green-400' : 'text-red-400'
                      }`}>
                        {topic.trend}
                      </div>
                      <div className="text-xs text-gray-500">{topic.competition}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Competitor Analysis */}
          <div className="space-y-4">
            <div className="bg-[#2f3542] rounded-lg p-4">
              <div className="flex justify-between items-center mb-3">
                <h2 className="font-bold">📊 Competitor Analysis</h2>
                <button
                  onClick={copyCompetitorInsights}
                  className="text-xs px-2 py-1 bg-[#1a1a2e] rounded hover:bg-[#3f4552]"
                >
                  Copy Insights
                </button>
              </div>

              <div className="space-y-2 max-h-80 overflow-y-auto">
                {COMPETITOR_DATA.map((comp, i) => (
                  <div key={i} className="p-3 bg-[#1a1a2e] rounded hover:bg-[#3f4552] cursor-pointer">
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-medium">{comp.name}</span>
                      <span className="text-xs bg-[#ff4757]/20 text-[#ff4757] px-2 py-0.5 rounded">
                        {comp.followers}
                      </span>
                    </div>
                    <div className="text-xs text-gray-400 grid grid-cols-2 gap-1">
                      <span>📁 {comp.niche}</span>
                      <span>👥 {comp.avgViewers} avg</span>
                      <span>⏰ {comp.bestTime}</span>
                      <span>🎬 {comp.contentStyle}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Content Opportunity Generator */}
        <div className="mt-6 bg-[#2f3542] rounded-lg p-4">
          <h2 className="font-bold mb-3">🎯 Content Opportunity Generator</h2>
          <p className="text-sm text-gray-400 mb-4">
            Based on trending topics and competitor gaps, here are content ideas:
          </p>

          <div className="grid md:grid-cols-3 gap-3">
            <div className="bg-[#1a1a2e] p-3 rounded">
              <div className="text-xs text-[#ff4757] mb-1">HIGH OPPORTUNITY</div>
              <div className="font-medium">"Late Night Gaming & Chill"</div>
              <div className="text-xs text-gray-400 mt-1">Competitors not doing this time slot</div>
            </div>
            <div className="bg-[#1a1a2e] p-3 rounded">
              <div className="text-xs text-[#ff4757] mb-1">TRENDING UP</div>
              <div className="font-medium">"Fitness + ASMR Hybrid"</div>
              <div className="text-xs text-gray-400 mt-1">Growing audience crossover</div>
            </div>
            <div className="bg-[#1a1a2e] p-3 rounded">
              <div className="text-xs text-[#ff4757] mb-1">LOW COMPETITION</div>
              <div className="font-medium">"Music Request Show"</div>
              <div className="text-xs text-gray-400 mt-1">Few streamers doing live DJ</div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
