'use client';

import { useState, useCallback } from 'react';
import { GOAL_TEMPLATES, HASHTAG_SETS, ROOM_TOPIC_TEMPLATES } from '@/data/room-topics';

interface Goal {
  id: string;
  name: string;
  target: number;
  current: number;
  reward: string;
}

export default function GoalsPage() {
  const [goals, setGoals] = useState<Goal[]>([
    { id: '1', name: 'Get Naked', target: 500, current: 0, reward: 'Full nudity!' }
  ]);
  const [roomTopic, setRoomTopic] = useState('');
  const [selectedHashtags, setSelectedHashtags] = useState<string[]>([]);

  const addGoal = useCallback(() => {
    const newGoal: Goal = {
      id: Date.now().toString(),
      name: 'New Goal',
      target: 100,
      current: 0,
      reward: 'Reward',
    };
    setGoals(prev => [...prev, newGoal]);
  }, []);

  const updateGoal = useCallback((id: string, field: keyof Goal, value: string | number) => {
    setGoals(prev => prev.map(g => 
      g.id === id ? { ...g, [field]: value } : g
    ));
  }, []);

  const removeGoal = useCallback((id: string) => {
    setGoals(prev => prev.filter(g => g.id !== id));
  }, []);

  const loadGoalTemplate = useCallback((template: typeof GOAL_TEMPLATES[0]) => {
    const newGoal: Goal = {
      id: Date.now().toString(),
      name: template.name,
      target: template.target,
      current: 0,
      reward: template.reward,
    };
    setGoals(prev => [...prev, newGoal]);
  }, []);

  const toggleHashtag = useCallback((tag: string) => {
    setSelectedHashtags(prev => 
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  }, []);

  const generateTopic = useCallback(() => {
    const template = ROOM_TOPIC_TEMPLATES[Math.floor(Math.random() * ROOM_TOPIC_TEMPLATES.length)];
    const primaryGoal = goals[0];
    let topic = template.text
      .replace('[GOAL]', primaryGoal ? `${primaryGoal.target - primaryGoal.current}` : '###')
      .replace('[REWARD]', primaryGoal?.reward || 'surprise');
    setRoomTopic(topic);
  }, [goals]);

  const copyGoalsForCB = useCallback(() => {
    const text = goals.map(g => `${g.target}|${g.name} - ${g.reward}`).join('\n');
    navigator.clipboard.writeText(text);
    alert('Goals copied in CB format!');
  }, [goals]);

  const copyTopic = useCallback(() => {
    const fullTopic = `${roomTopic} ${selectedHashtags.join(' ')}`;
    navigator.clipboard.writeText(fullTopic);
    alert('Room topic copied!');
  }, [roomTopic, selectedHashtags]);

  const exportForOBS = useCallback(() => {
    const goalText = goals.map((g, i) => 
      `Goal ${i + 1}: ${g.name} - ${g.current}/${g.target} (${g.reward})`
    ).join('\n');
    const blob = new Blob([goalText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'goals.txt';
    a.click();
    URL.revokeObjectURL(url);
  }, [goals]);

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <a href="/" className="text-gray-400 hover:text-white">← Back</a>
          <h1 className="text-2xl font-bold">Goal & Topic Builder</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-6">
            <div className="card">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Goals</h2>
                <button onClick={addGoal} className="btn-primary text-sm">+ Add Goal</button>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                <span className="text-sm text-gray-400">Quick Add:</span>
                {GOAL_TEMPLATES.slice(0, 4).map(template => (
                  <button
                    key={template.name}
                    onClick={() => loadGoalTemplate(template)}
                    className="px-2 py-1 text-xs bg-secondary hover:bg-secondary/80 rounded"
                  >
                    {template.name}
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                {goals.map((goal, index) => (
                  <div key={goal.id} className="p-3 bg-secondary/30 rounded border border-gray-700">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-semibold text-gray-400">Goal {index + 1}</span>
                      <button onClick={() => removeGoal(goal.id)} className="text-red-400 text-sm">×</button>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mb-2">
                      <input
                        type="text"
                        value={goal.name}
                        onChange={(e) => updateGoal(goal.id, 'name', e.target.value)}
                        className="input-field text-sm"
                        placeholder="Goal name"
                      />
                      <input
                        type="number"
                        value={goal.target}
                        onChange={(e) => updateGoal(goal.id, 'target', parseInt(e.target.value) || 0)}
                        className="input-field text-sm"
                        placeholder="Target"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="number"
                        value={goal.current}
                        onChange={(e) => updateGoal(goal.id, 'current', parseInt(e.target.value) || 0)}
                        className="input-field text-sm"
                        placeholder="Current"
                      />
                      <input
                        type="text"
                        value={goal.reward}
                        onChange={(e) => updateGoal(goal.id, 'reward', e.target.value)}
                        className="input-field text-sm"
                        placeholder="Reward"
                      />
                    </div>
                    <div className="mt-2 h-2 bg-dark rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary transition-all"
                        style={{ width: `${Math.min(100, (goal.current / goal.target) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-2 mt-4">
                <button onClick={copyGoalsForCB} className="btn-primary text-sm">Copy CB Format</button>
                <button onClick={exportForOBS} className="btn-secondary text-sm">Export for OBS</button>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="card">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Room Topic</h2>
                <button onClick={generateTopic} className="btn-primary text-sm">Generate</button>
              </div>

              <textarea
                value={roomTopic}
                onChange={(e) => setRoomTopic(e.target.value)}
                className="input-field w-full h-24 resize-none mb-4"
                placeholder="Enter or generate a room topic..."
              />

              <div className="mb-4">
                <h3 className="text-sm font-semibold mb-2">Hashtags</h3>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(HASHTAG_SETS).map(([setName, tags]) => (
                    tags.map(tag => (
                      <button
                        key={tag}
                        onClick={() => toggleHashtag(tag)}
                        className={`px-2 py-1 text-xs rounded transition-colors ${
                          selectedHashtags.includes(tag) 
                            ? 'bg-primary text-white' 
                            : 'bg-secondary hover:bg-secondary/80'
                        }`}
                      >
                        {tag}
                      </button>
                    ))
                  ))}
                </div>
              </div>

              <button onClick={copyTopic} className="btn-primary w-full">Copy Topic + Hashtags</button>
            </div>

            <div className="card">
              <h2 className="text-lg font-semibold mb-4">Topic Templates</h2>
              <div className="space-y-2">
                {ROOM_TOPIC_TEMPLATES.map((template, i) => (
                  <div 
                    key={i}
                    onClick={() => setRoomTopic(template.text)}
                    className="p-2 bg-secondary/30 rounded cursor-pointer hover:bg-secondary/50 text-sm"
                  >
                    {template.text}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
