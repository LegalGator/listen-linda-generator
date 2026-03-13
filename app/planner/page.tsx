'use client';

import { useState, useCallback, useEffect } from 'react';
import { WEEKLY_THEMES, DEFAULT_SCHEDULE, SPECIAL_EVENTS, MILESTONE_TEMPLATES, DaySchedule, TimeSlot } from '@/data/schedule-templates';
import { PLATFORMS } from '@/data/platforms';

interface Milestone {
  type: string;
  current: number;
  target: number;
}

export default function PlannerPage() {
  const [schedule, setSchedule] = useState<DaySchedule[]>(DEFAULT_SCHEDULE);
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [selectedDay, setSelectedDay] = useState<string>('Monday');
  const [showMilestoneModal, setShowMilestoneModal] = useState(false);
  const [newMilestone, setNewMilestone] = useState({ type: 'followers', current: 0, target: 100 });

  useEffect(() => {
    const saved = localStorage.getItem('plannerMilestones');
    if (saved) {
      setMilestones(JSON.parse(saved));
    }
  }, []);

  const saveMilestones = useCallback((newMilestones: Milestone[]) => {
    setMilestones(newMilestones);
    localStorage.setItem('plannerMilestones', JSON.stringify(newMilestones));
  }, []);

  const addMilestone = useCallback(() => {
    const updated = [...milestones, { ...newMilestone }];
    saveMilestones(updated);
    setShowMilestoneModal(false);
    setNewMilestone({ type: 'followers', current: 0, target: 100 });
  }, [milestones, newMilestone, saveMilestones]);

  const updateMilestone = useCallback((index: number, field: 'current' | 'target', value: number) => {
    const updated = milestones.map((m, i) => 
      i === index ? { ...m, [field]: value } : m
    );
    saveMilestones(updated);
  }, [milestones, saveMilestones]);

  const removeMilestone = useCallback((index: number) => {
    const updated = milestones.filter((_, i) => i !== index);
    saveMilestones(updated);
  }, [milestones, saveMilestones]);

  const getThemeForDay = (day: string) => {
    return WEEKLY_THEMES.find(t => t.day === day);
  };

  const currentTheme = getThemeForDay(selectedDay);

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <a href="/" className="text-gray-400 hover:text-white">← Back</a>
          <h1 className="text-2xl font-bold">Schedule & Milestone Planner</h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <div className="card">
              <h2 className="text-lg font-semibold mb-4">Weekly Schedule</h2>
              
              <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                {WEEKLY_THEMES.map(theme => (
                  <button
                    key={theme.day}
                    onClick={() => setSelectedDay(theme.day)}
                    className={`px-4 py-2 rounded whitespace-nowrap ${
                      selectedDay === theme.day ? 'bg-primary text-white' : 'bg-secondary hover:bg-secondary/80'
                    }`}
                  >
                    {theme.day.slice(0, 3)}
                  </button>
                ))}
              </div>

              {currentTheme && (
                <div className="p-4 bg-secondary/30 rounded mb-4">
                  <h3 className="font-semibold text-primary">{currentTheme.theme}</h3>
                  <p className="text-sm text-gray-400 mb-2">{currentTheme.description}</p>
                  <div className="flex flex-wrap gap-1 mb-2">
                    {currentTheme.hashtags.map(tag => (
                      <span key={tag} className="text-xs bg-dark px-2 py-1 rounded">{tag}</span>
                    ))}
                  </div>
                  <div className="grid md:grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-500">Outfits:</span>
                      <span className="ml-2">{currentTheme.outfitIdeas.slice(0, 2).join(', ')}</span>
                    </div>
                    <div>
                      <span className="text-gray-500">Activities:</span>
                      <span className="ml-2">{currentTheme.activityIdeas.slice(0, 2).join(', ')}</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                {schedule.find(s => s.day === selectedDay)?.slots.map((slot, i) => (
                  <div key={i} className="flex items-center gap-4 p-3 bg-dark rounded">
                    <span className="font-mono text-primary w-20">{slot.time}</span>
                    <span className="font-medium">{slot.platform}</span>
                    <span className="text-gray-400 text-sm">{slot.theme}</span>
                    <span className="text-gray-500 text-sm ml-auto">{slot.notes}</span>
                  </div>
                )) || (
                  <p className="text-gray-500 text-center py-4">No streams scheduled for {selectedDay}</p>
                )}
              </div>
            </div>

            <div className="card">
              <h2 className="text-lg font-semibold mb-4">Weekly Themes Overview</h2>
              <div className="grid md:grid-cols-2 gap-3">
                {WEEKLY_THEMES.map(theme => (
                  <div key={theme.day} className="p-3 bg-secondary/30 rounded">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-semibold">{theme.day}</span>
                      <span className="text-primary text-sm">{theme.theme}</span>
                    </div>
                    <p className="text-xs text-gray-400">{theme.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <h2 className="text-lg font-semibold mb-4">Special Events Calendar</h2>
              <div className="grid md:grid-cols-3 gap-2">
                {SPECIAL_EVENTS.map(month => (
                  <div key={month.month} className="p-2 bg-secondary/30 rounded">
                    <div className="font-semibold text-sm">{month.month}</div>
                    <div className="text-xs text-gray-400">{month.events.slice(0, 2).join(', ')}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="card">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold">Milestones</h2>
                <button onClick={() => setShowMilestoneModal(true)} className="btn-primary text-sm">+ Add</button>
              </div>

              {milestones.length === 0 ? (
                <p className="text-gray-500 text-sm">Add milestones to track your progress</p>
              ) : (
                <div className="space-y-3">
                  {milestones.map((milestone, i) => {
                    const template = MILESTONE_TEMPLATES.find(t => t.type === milestone.type);
                    const progress = Math.min(100, (milestone.current / milestone.target) * 100);
                    
                    return (
                      <div key={i} className="p-3 bg-secondary/30 rounded">
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-medium text-sm">{template?.label || milestone.type}</span>
                          <button onClick={() => removeMilestone(i)} className="text-red-400 text-xs">×</button>
                        </div>
                        <div className="flex gap-2 items-center mb-2">
                          <input
                            type="number"
                            value={milestone.current}
                            onChange={(e) => updateMilestone(i, 'current', parseInt(e.target.value) || 0)}
                            className="w-16 bg-dark border border-gray-600 rounded px-2 py-1 text-sm"
                          />
                          <span className="text-gray-400">/</span>
                          <input
                            type="number"
                            value={milestone.target}
                            onChange={(e) => updateMilestone(i, 'target', parseInt(e.target.value) || 0)}
                            className="w-16 bg-dark border border-gray-600 rounded px-2 py-1 text-sm"
                          />
                        </div>
                        <div className="h-2 bg-dark rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-primary transition-all"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                        <div className="text-xs text-gray-500 mt-1">
                          {progress.toFixed(0)}% complete
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="card">
              <h2 className="text-lg font-semibold mb-4">Quick Add Milestone</h2>
              <div className="space-y-2">
                {MILESTONE_TEMPLATES.map(template => (
                  <button
                    key={template.type}
                    onClick={() => {
                      setNewMilestone({ type: template.type, current: 0, target: template.targets[0] });
                      setShowMilestoneModal(true);
                    }}
                    className="w-full text-left p-2 bg-secondary/30 rounded hover:bg-secondary/50 text-sm"
                  >
                    <span className="font-medium">{template.label}</span>
                    <span className="text-gray-400 ml-2">Target: {template.targets[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="card">
              <h2 className="text-lg font-semibold mb-4">Platform Time Slots</h2>
              <p className="text-sm text-gray-400 mb-2">Recommended prime times:</p>
              <ul className="text-sm space-y-1">
                <li><strong>US East:</strong> 7pm - 11pm EST</li>
                <li><strong>US West:</strong> 4pm - 8pm PST</li>
                <li><strong>Europe:</strong> 2pm - 6pm EST</li>
                <li><strong>Late Night:</strong> 11pm - 3am EST</li>
              </ul>
            </div>
          </div>
        </div>

        {showMilestoneModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="card max-w-md w-full mx-4">
              <h3 className="text-lg font-semibold mb-4">Add Milestone</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm mb-1">Type</label>
                  <select
                    value={newMilestone.type}
                    onChange={(e) => setNewMilestone(prev => ({ ...prev, type: e.target.value }))}
                    className="input-field w-full"
                  >
                    {MILESTONE_TEMPLATES.map(t => (
                      <option key={t.type} value={t.type}>{t.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm mb-1">Current</label>
                  <input
                    type="number"
                    value={newMilestone.current}
                    onChange={(e) => setNewMilestone(prev => ({ ...prev, current: parseInt(e.target.value) || 0 }))}
                    className="input-field w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm mb-1">Target</label>
                  <input
                    type="number"
                    value={newMilestone.target}
                    onChange={(e) => setNewMilestone(prev => ({ ...prev, target: parseInt(e.target.value) || 0 }))}
                    className="input-field w-full"
                  />
                </div>
              </div>

              <div className="flex gap-2 mt-6">
                <button onClick={addMilestone} className="btn-primary flex-1">Add Milestone</button>
                <button onClick={() => setShowMilestoneModal(false)} className="btn-secondary flex-1">Cancel</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
