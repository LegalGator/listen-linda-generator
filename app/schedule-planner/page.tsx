'use client';

import { useState } from 'react';
import Link from 'next/link';

// Weekday labels
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 
                'July', 'August', 'September', 'October', 'November', 'December'];

// Stream theme suggestions
const THEMES = [
  { id: 'monday', name: 'Manic Monday', color: '#ff6b6b', description: 'High energy start to week' },
  { id: 'tuesday', name: 'Tit Tuesday', color: '#ff9f43', description: 'Focus on breast content' },
  { id: 'wednesday', name: 'Wicked Wednesday', color: '#feca57', description: 'Fetish/BDSM focus' },
  { id: 'thursday', name: 'Throwback Thursday', color: '#48dbfb', description: 'Retro/vintage theme' },
  { id: 'friday', name: 'Fun Friday', color: '#1dd1a1', description: 'Games and fun' },
  { id: 'saturday', name: 'Spicy Saturday', color: '#ee5a24', description: 'Hot and steamy' },
  { id: 'sunday', name: 'Sweet Sunday', color: '#a55eea', description: 'Relaxed/intimate' },
];

// Content type suggestions
const CONTENT_TYPES = [
  'Gaming Stream',
  'Just Chatting',
  'Fitness/Workout',
  'ASMR/Relaxation',
  'DJ Set/Music',
  'Cooking Stream',
  'Q&A Session',
  'Tip Menu Focus',
  'Private Show Promo',
  'Toy Show',
];

// Time slot suggestions
const TIME_SLOTS = [
  { label: 'Early Bird', time: '2-5 PM EST' },
  { label: 'Afternoon', time: '5-8 PM EST' },
  { label: 'Prime Time', time: '8-11 PM EST' },
  { label: 'Late Night', time: '11 PM-2 AM EST' },
  { label: 'Overnight', time: '2-6 AM EST' },
];

export default function SchedulePlanner() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [schedule, setSchedule] = useState<Record<string, any>>({});
  const [copied, setCopied] = useState(false);

  // Get calendar data
  const getCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const days = [];

    // Previous month days
    for (let i = firstDay - 1; i >= 0; i--) {
      days.push({
        day: daysInPrevMonth - i,
        currentMonth: false,
        date: new Date(year, month - 1, daysInPrevMonth - i),
      });
    }

    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({
        day: i,
        currentMonth: true,
        date: new Date(year, month, i),
      });
    }

    // Next month days to fill grid
    const remaining = 42 - days.length;
    for (let i = 1; i <= remaining; i++) {
      days.push({
        day: i,
        currentMonth: false,
        date: new Date(year, month + 1, i),
      });
    }

    return days;
  };

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
    const dateKey = date.toISOString().split('T')[0];
    if (!schedule[dateKey]) {
      setSchedule({
        ...schedule,
        [dateKey]: {
          theme: THEMES[date.getDay()],
          timeSlot: TIME_SLOTS[2],
          contentType: CONTENT_TYPES[0],
          goals: [],
          notes: '',
        },
      });
    }
  };

  const updateSchedule = (field: string, value: any) => {
    if (!selectedDate) return;
    const dateKey = selectedDate.toISOString().split('T')[0];
    setSchedule({
      ...schedule,
      [dateKey]: {
        ...schedule[dateKey],
        [field]: value,
      },
    });
  };

  const generateWeekPlan = () => {
    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());
    
    let plan = '📅 Weekly Stream Plan\n\n';
    
    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek);
      day.setDate(startOfWeek.getDate() + i);
      const dateKey = day.toISOString().split('T')[0];
      const daySchedule = schedule[dateKey];
      
      if (daySchedule) {
        const dayName = DAYS[day.getDay()];
        const theme = daySchedule.theme?.name || THEMES[day.getDay()].name;
        plan += `${dayName} ${day.getDate()}/${day.getMonth() + 1}:\n`;
        plan += `  Theme: ${theme}\n`;
        plan += `  Time: ${daySchedule.timeSlot?.time || 'TBD'}\n`;
        plan += `  Content: ${daySchedule.contentType}\n\n`;
      }
    }
    
    return plan;
  };

  const copyWeekPlan = () => {
    const plan = generateWeekPlan();
    navigator.clipboard.writeText(plan);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const selectedDateKey = selectedDate?.toISOString().split('T')[0];
  const selectedSchedule = selectedDateKey ? schedule[selectedDateKey] : null;

  return (
    <main className="min-h-screen p-4 bg-[#1a1a2e]">
      <div className="max-w-6xl mx-auto">
        <Link href="/" className="text-gray-400 hover:text-white text-sm mb-4 inline-block">
          ← Back to Home
        </Link>
        
        <h1 className="text-2xl font-bold text-[#ff4757] mb-2">📅 Schedule Planner</h1>
        <p className="text-gray-400 text-sm mb-6">
          Plan your weekly streaming schedule with themes, times, and content types
        </p>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Calendar Section */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-[#2f3542] rounded-lg p-4">
              {/* Month Navigation */}
              <div className="flex justify-between items-center mb-4">
                <button
                  onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() - 1)))}
                  className="px-3 py-1 bg-[#1a1a2e] rounded hover:bg-[#3f4552]"
                >
                  ← Previous
                </button>
                <h2 className="font-bold text-lg">
                  {MONTHS[currentDate.getMonth()]} {currentDate.getFullYear()}
                </h2>
                <button
                  onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() + 1)))}
                  className="px-3 py-1 bg-[#1a1a2e] rounded hover:bg-[#3f4552]"
                >
                  Next →
                </button>
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-1 mb-2">
                {DAYS.map(day => (
                  <div key={day} className="text-center text-xs text-gray-500 py-2">
                    {day}
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">
                {getCalendarDays().map((item, i) => {
                  const dateKey = item.date.toISOString().split('T')[0];
                  const hasSchedule = schedule[dateKey];
                  const isSelected = selectedDate?.toDateString() === item.date.toDateString();
                  const isToday = new Date().toDateString() === item.date.toDateString();
                  
                  return (
                    <div
                      key={i}
                      onClick={() => handleDateClick(item.date)}
                      className={`
                        aspect-square flex flex-col items-center justify-center
                        rounded cursor-pointer transition-all
                        ${item.currentMonth ? 'bg-[#1a1a2e]' : 'bg-[#1a1a2e]/30'}
                        ${isSelected ? 'ring-2 ring-[#ff4757]' : ''}
                        ${isToday ? 'bg-[#ff4757]/20' : ''}
                        ${hasSchedule ? 'border-b-2 border-[#ff4757]' : ''}
                        hover:bg-[#3f4552]
                      `}
                    >
                      <span className={`text-sm ${item.currentMonth ? 'text-white' : 'text-gray-500'}`}>
                        {item.day}
                      </span>
                      {hasSchedule && (
                        <div 
                          className="w-2 h-2 rounded-full mt-1"
                          style={{ background: schedule[dateKey]?.theme?.color }}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Week Plan Summary */}
            <div className="bg-[#2f3542] rounded-lg p-4">
              <div className="flex justify-between items-center mb-3">
                <h2 className="font-bold">Weekly Plan Summary</h2>
                <button
                  onClick={copyWeekPlan}
                  className={`px-3 py-1 rounded text-sm ${
                    copied ? 'bg-green-500' : 'bg-[#1a1a2e] hover:bg-[#3f4552]'
                  }`}
                >
                  {copied ? '✓ Copied!' : '📋 Copy Plan'}
                </button>
              </div>
              <div className="bg-[#1a1a2e] p-3 rounded text-sm whitespace-pre-wrap text-gray-300">
                {generateWeekPlan()}
              </div>
            </div>
          </div>

          {/* Day Details Section */}
          <div className="space-y-4">
            <div className="bg-[#2f3542] rounded-lg p-4">
              <h2 className="font-bold mb-3">
                {selectedDate 
                  ? `${DAYS[selectedDate.getDay()]} ${selectedDate.getDate()}/${selectedDate.getMonth() + 1}`
                  : 'Select a Date'
                }
              </h2>
              
              {selectedSchedule && (
                <>
                  <div className="space-y-4">
                    {/* Theme Selection */}
                    <div>
                      <label className="text-sm text-gray-400 block mb-2">Stream Theme</label>
                      <div className="grid grid-cols-2 gap-2">
                        {THEMES.map((theme) => (
                          <button
                            key={theme.id}
                            onClick={() => updateSchedule('theme', theme)}
                            className={`p-2 rounded text-xs text-left ${
                              selectedSchedule.theme?.id === theme.id
                                ? 'ring-2 ring-white'
                                : 'bg-[#1a1a2e] hover:bg-[#3f4552]'
                            }`}
                            style={{ borderLeft: `4px solid ${theme.color}` }}
                          >
                            <div className="font-medium">{theme.name}</div>
                            <div className="text-gray-400">{theme.description}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Time Slot */}
                    <div>
                      <label className="text-sm text-gray-400 block mb-2">Time Slot</label>
                      <div className="flex flex-wrap gap-2">
                        {TIME_SLOTS.map((slot) => (
                          <button
                            key={slot.label}
                            onClick={() => updateSchedule('timeSlot', slot)}
                            className={`px-3 py-1 rounded text-xs ${
                              selectedSchedule.timeSlot?.label === slot.label
                                ? 'bg-[#ff4757] text-white'
                                : 'bg-[#1a1a2e] hover:bg-[#3f4552]'
                            }`}
                          >
                            {slot.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Content Type */}
                    <div>
                      <label className="text-sm text-gray-400 block mb-2">Content Type</label>
                      <select
                        value={selectedSchedule.contentType}
                        onChange={(e) => updateSchedule('contentType', e.target.value)}
                        className="w-full bg-[#1a1a2e] border border-gray-600 rounded px-3 py-2 text-sm"
                      >
                        {CONTENT_TYPES.map(type => (
                          <option key={type} value={type}>{type}</option>
                        ))}
                      </select>
                    </div>

                    {/* Notes */}
                    <div>
                      <label className="text-sm text-gray-400 block mb-2">Notes</label>
                      <textarea
                        value={selectedSchedule.notes || ''}
                        onChange={(e) => updateSchedule('notes', e.target.value)}
                        placeholder="Special goals, outfit ideas, etc."
                        className="w-full bg-[#1a1a2e] border border-gray-600 rounded px-3 py-2 text-sm h-24"
                      />
                    </div>
                  </div>
                </>
              )}
              
              {!selectedDate && (
                <p className="text-gray-500 text-sm text-center py-8">
                  Click a date on the calendar to schedule your stream
                </p>
              )}
            </div>

            {/* Quick Tips */}
            <div className="bg-[#ff4757]/20 border-2 border-[#ff4757] rounded-lg p-4">
              <h3 className="font-bold text-[#ff4757] mb-2">💡 Scheduling Tips</h3>
              <ul className="text-sm text-gray-300 space-y-1 list-disc list-inside">
                <li>Consistency builds audience</li>
                <li>Prime time: 8-11 PM EST</li>
                <li>Rotate themes to keep it fresh</li>
                <li>Plan content ahead of time</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
