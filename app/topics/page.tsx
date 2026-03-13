'use client';

import { useState, useCallback } from 'react';
import { 
  ROOM_TOPIC_TEMPLATES, 
  TOPIC_PARTS, 
  HASHTAG_CATEGORIES, 
  TIME_BASED_TOPICS,
  generateRandomTopic,
  generateRandomHashtags 
} from '@/data/room-topics';

export default function TopicsPage() {
  const [roomTopic, setRoomTopic] = useState('');
  const [roomDescription, setRoomDescription] = useState('');
  const [customHashtags, setCustomHashtags] = useState<string[]>([]);
  const [generatedTopics, setGeneratedTopics] = useState<string[]>([]);
  const [selectedTime, setSelectedTime] = useState<string>('evening');

  const addHashtag = useCallback((tag: string) => {
    if (!customHashtags.includes(tag)) {
      setCustomHashtags(prev => [...prev, tag]);
    }
  }, [customHashtags]);

  const removeHashtag = useCallback((tag: string) => {
    setCustomHashtags(prev => prev.filter(t => t !== tag));
  }, []);

  const addRandomHashtags = useCallback((count: number = 5) => {
    const newTags = generateRandomHashtags(count).filter(t => !customHashtags.includes(t));
    setCustomHashtags(prev => [...prev, ...newTags]);
  }, [customHashtags]);

  const handleGenerateTopic = useCallback(() => {
    setRoomTopic(generateRandomTopic());
  }, []);

  const generateMultipleTopics = useCallback(() => {
    const topics: string[] = [];
    for (let i = 0; i < 5; i++) {
      topics.push(generateRandomTopic());
    }
    setGeneratedTopics(topics);
  }, []);

  const generateDescription = useCallback(() => {
    const desc = `Welcome to my room! 

I'm here to have fun and connect with amazing people.

📌 About Me:
• Learning shibari 
• PS5 gamer 
• Music producer 
• Yoga & fitness 

💎 Tip Menu Active
🎯 Goals in progress
📩 PM for private shows

Follow for updates and exclusive content!

${customHashtags.join(' ')}`;
    setRoomDescription(desc);
  }, [customHashtags]);

  const copyTopic = useCallback((text: string) => {
    const fullText = `${text} ${customHashtags.join(' ')}`;
    navigator.clipboard.writeText(fullText);
    alert('Copied!');
  }, [customHashtags]);

  const copyDescription = useCallback(() => {
    navigator.clipboard.writeText(roomDescription);
    alert('Description copied!');
  }, [roomDescription]);

  const getTimeTopics = useCallback(() => {
    const timeMap: Record<string, string[]> = TIME_BASED_TOPICS;
    return timeMap[selectedTime] || [];
  }, [selectedTime]);

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <a href="/" className="text-gray-400 hover:text-white">← Back</a>
          <h1 className="text-2xl font-bold">Room Topic & Ideas Generator</h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="card">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Room Topic</h2>
                <div className="flex gap-2">
                  <button onClick={handleGenerateTopic} className="btn-primary text-sm">Generate</button>
                  <button onClick={generateMultipleTopics} className="btn-secondary text-sm">+5 Ideas</button>
                </div>
              </div>

              <textarea
                value={roomTopic}
                onChange={(e) => setRoomTopic(e.target.value)}
                className="input-field w-full h-24 resize-none mb-4"
                placeholder="Generate or enter a room topic..."
              />

              <button onClick={() => copyTopic(roomTopic)} className="btn-primary w-full">
                Copy Topic + {customHashtags.length} Hashtags
              </button>
            </div>

            <div className="card">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Room Description</h2>
                <button onClick={generateDescription} className="btn-primary text-sm">Generate</button>
              </div>

              <textarea
                value={roomDescription}
                onChange={(e) => setRoomDescription(e.target.value)}
                className="input-field w-full h-48 resize-none mb-4"
                placeholder="Generate or enter a room description..."
              />

              <button onClick={copyDescription} className="btn-primary w-full">
                Copy Description
              </button>
            </div>

            <div className="card">
              <h2 className="text-lg font-semibold mb-4">Generated Ideas</h2>
              {generatedTopics.length === 0 ? (
                <p className="text-gray-500 text-sm">Click "+5 Ideas" to generate random topics</p>
              ) : (
                <div className="space-y-2">
                  {generatedTopics.map((topic, i) => (
                    <div
                      key={i}
                      onClick={() => copyTopic(topic)}
                      className="p-3 bg-secondary/30 rounded cursor-pointer hover:bg-secondary/50 text-sm"
                    >
                      {topic}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="card">
              <h2 className="text-lg font-semibold mb-4">Time-Based Topics</h2>
              <div className="flex gap-2 mb-4">
                {Object.keys(TIME_BASED_TOPICS).map(time => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`px-3 py-1 text-sm rounded ${selectedTime === time ? 'bg-primary' : 'bg-secondary'}`}
                  >
                    {time.charAt(0).toUpperCase() + time.slice(1)}
                  </button>
                ))}
              </div>
              <div className="space-y-2">
                {getTimeTopics().map((topic, i) => (
                  <div
                    key={i}
                    onClick={() => setRoomTopic(topic)}
                    className="p-2 bg-secondary/30 rounded cursor-pointer hover:bg-secondary/50 text-sm"
                  >
                    {topic}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="card">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Hashtags</h2>
                <div className="flex gap-2">
                  <button onClick={() => addRandomHashtags(5)} className="text-xs text-primary">+5 Random</button>
                  <button onClick={() => setCustomHashtags([])} className="text-xs text-red-400">Clear</button>
                </div>
              </div>
              
              <div className="min-h-[40px] p-2 bg-dark rounded mb-4">
                {customHashtags.length === 0 ? (
                  <span className="text-gray-500 text-sm">Click hashtags to add</span>
                ) : (
                  <div className="flex flex-wrap gap-1">
                    {customHashtags.map(tag => (
                      <span
                        key={tag}
                        onClick={() => removeHashtag(tag)}
                        className="px-2 py-1 bg-primary/30 rounded text-xs cursor-pointer hover:bg-primary/50"
                      >
                        {tag} ×
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {Object.entries(HASHTAG_CATEGORIES).map(([category, tags]) => (
                <div key={category} className="mb-3">
                  <h3 className="text-xs font-semibold text-gray-400 uppercase mb-1">{category}</h3>
                  <div className="flex flex-wrap gap-1">
                    {tags.slice(0, 8).map(tag => (
                      <button
                        key={tag}
                        onClick={() => addHashtag(tag)}
                        disabled={customHashtags.includes(tag)}
                        className={`px-2 py-0.5 text-xs rounded ${
                          customHashtags.includes(tag)
                            ? 'bg-primary/50 text-white/50 cursor-not-allowed'
                            : 'bg-secondary hover:bg-secondary/80'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="card">
              <h2 className="text-lg font-semibold mb-4">50+ Topic Templates</h2>
              <div className="space-y-2 max-h-[400px] overflow-y-auto">
                {ROOM_TOPIC_TEMPLATES.slice(0, 20).map(template => (
                  <div
                    key={template.id}
                    onClick={() => setRoomTopic(template.text)}
                    className="p-2 bg-secondary/30 rounded cursor-pointer hover:bg-secondary/50 text-xs"
                  >
                    {template.text}
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-2">
                {ROOM_TOPIC_TEMPLATES.length} templates available. Click to use.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
