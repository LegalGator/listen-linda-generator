'use client';

import { APP_FORMATS } from '@/data/app-formats';

export default function ReferencePage() {
  return (
    <main className="min-h-screen p-4 bg-[#1a1a2e]">
      <div className="max-w-4xl mx-auto">
        <a href="/" className="text-gray-400 hover:text-white text-sm">← Back</a>
        <h1 className="text-2xl font-bold text-[#ff4757] mt-2 mb-4">Cheat Sheet & Apps Guide</h1>

        {/* DOROTHY'S ULTRAAPP - MAIN */}
        <div className="bg-[#ff4757]/20 border-2 border-[#ff4757] rounded-lg p-4 mb-4">
          <h2 className="text-xl font-bold text-[#ff4757] mb-3">Dorothy's UltraApp - Complete Guide</h2>
          
          <div className="space-y-3">
            <div>
              <h3 className="font-semibold text-white mb-2">What it does:</h3>
              <ul className="text-sm text-gray-300 list-disc list-inside">
                <li>Tip Menu - Shows your menu in chat panel</li>
                <li>Goals - Progress bar for token goals</li>
                <li>Ticket Show - Paid access to hidden shows</li>
                <li>Lovense - Connect interactive toys</li>
                <li>Notices - Auto messages in chat</li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-2">How to add your menu:</h3>
              <ol className="text-sm space-y-1 text-gray-300">
                <li className="flex gap-2"><span className="text-[#ff4757]">1.</span> Click Apps & Bots tab at top of your room</li>
                <li className="flex gap-2"><span className="text-[#ff4757]">2.</span> Search "Dorothy's UltraApp" and click it</li>
                <li className="flex gap-2"><span className="text-[#ff4757]">3.</span> Click the gear icon (Settings)</li>
                <li className="flex gap-2"><span className="text-[#ff4757]">4.</span> Scroll to TIP MENU section</li>
                <li className="flex gap-2"><span className="text-[#ff4757]">5.</span> Click in the text box</li>
                <li className="flex gap-2"><span className="text-[#ff4757]">6.</span> Press <strong>Ctrl+V</strong> (Windows) or <strong>Cmd+V</strong> (Mac)</li>
                <li className="flex gap-2"><span className="text-[#ff4757]">7.</span> Click SAVE at the bottom</li>
              </ol>
            </div>

            <div className="bg-[#1a1a2e] rounded p-3">
              <h3 className="font-semibold text-sm mb-1">Menu format:</h3>
              <code className="text-[#ff4757] text-sm">tokens|action</code>
              <pre className="text-xs mt-2 text-gray-400">50|Flash Tits
100|Spank Ass
150|Use Toy
200|Get Naked</pre>
            </div>

            <div className="bg-[#1a1a2e] rounded p-3">
              <h3 className="font-semibold text-sm mb-1">Goals format:</h3>
              <code className="text-[#ff4757] text-sm">tokens|reward</code>
              <pre className="text-xs mt-2 text-gray-400">500|Get Naked
1000|Oil Show
2000|Cum Show</pre>
            </div>
          </div>
        </div>

        {/* TOP 15 APPS */}
        <div className="bg-[#2f3542] rounded-lg p-4 mb-4">
          <h2 className="text-lg font-bold mb-3">Top 15 Apps - Quick Reference</h2>
          <p className="text-xs text-gray-400 mb-4">Based on usage data. Click Apps & Bots in your room to add these.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {APP_FORMATS.slice(0, 15).map((app) => (
              <div key={app.id} className="bg-[#1a1a2e] rounded p-3 border-l-4 border-[#ff4757]">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-semibold text-sm">{app.name}</h3>
                  <span className="text-xs text-gray-500">{app.users} users</span>
                </div>
                <p className="text-xs text-gray-400 mb-2">{app.description}</p>
                {app.menuFormat !== "N/A" && app.menuFormat !== "N/A - uses ticket price" && (
                  <div className="bg-[#2f3542] rounded p-2 mb-2">
                    <span className="text-xs text-gray-500">Format: </span>
                    <code className="text-[#ff4757] text-xs">{app.menuFormat}</code>
                  </div>
                )}
                {app.example.length > 0 && (
                  <div className="text-xs text-gray-400">
                    <span className="text-gray-500">Example: </span>
                    {app.example[0]}
                  </div>
                )}
                <div className="mt-2 flex flex-wrap gap-1">
                  {app.features.slice(0, 3).map((feature, i) => (
                    <span key={i} className="text-xs bg-[#2f3542] px-2 py-0.5 rounded text-gray-400">
                      {feature}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* OTHER APPS */}
        <div className="bg-[#2f3542] rounded-lg p-4 mb-4">
          <h2 className="text-lg font-bold mb-3">Other Popular Apps</h2>
          
          <div className="space-y-3">
            <div className="bg-[#1a1a2e] rounded p-3">
              <h3 className="font-semibold">CrazyGoal</h3>
              <p className="text-xs text-gray-400 mb-2">Simple goal tracking with progress bar</p>
              <ol className="text-xs text-gray-300 list-decimal list-inside">
                <li>Apps & Bots → CrazyGoal → Settings</li>
                <li>Set goal amount and description</li>
                <li>Save (goals only, no menu)</li>
              </ol>
            </div>

            <div className="bg-[#1a1a2e] rounded p-3">
              <h3 className="font-semibold">Tip Menu App</h3>
              <p className="text-xs text-gray-400 mb-2">Simple tip menu display</p>
              <ol className="text-xs text-gray-300 list-decimal list-inside">
                <li>Apps & Bots → Tip Menu → Settings</li>
                <li>Paste menu items (same format as Dorothy's)</li>
                <li>Save</li>
              </ol>
            </div>

            <div className="bg-[#1a1a2e] rounded p-3">
              <h3 className="font-semibold">All in One App</h3>
              <p className="text-xs text-gray-400 mb-2">Similar to Dorothy's, good alternative</p>
              <ol className="text-xs text-gray-300 list-decimal list-inside">
                <li>Apps & Bots → All in One → Settings</li>
                <li>TIP MENU section → paste</li>
                <li>Save</li>
              </ol>
            </div>

            <div className="bg-[#1a1a2e] rounded p-3">
              <h3 className="font-semibold">Ticket Show</h3>
              <p className="text-xs text-gray-400 mb-2">For paid hidden shows</p>
              <ol className="text-xs text-gray-300 list-decimal list-inside">
                <li>Apps & Bots → Ticket Show → Settings</li>
                <li>Set ticket price (tokens)</li>
                <li>Set show description</li>
                <li>Save</li>
              </ol>
            </div>
          </div>
        </div>

        {/* PRICING REFERENCE */}
        <div className="bg-[#2f3542] rounded-lg p-4 mb-4">
          <h2 className="text-lg font-bold mb-3">Quick Pricing Guide</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
            <div className="bg-[#1a1a2e] p-2 rounded">
              <span className="text-[#ff4757]">20-30</span> <span className="text-xs text-gray-400">PM/Thank</span>
            </div>
            <div className="bg-[#1a1a2e] p-2 rounded">
              <span className="text-[#ff4757]">30-50</span> <span className="text-xs text-gray-400">Flash</span>
            </div>
            <div className="bg-[#1a1a2e] p-2 rounded">
              <span className="text-[#ff4757]">50-100</span> <span className="text-xs text-gray-400">Body part</span>
            </div>
            <div className="bg-[#1a1a2e] p-2 rounded">
              <span className="text-[#ff4757]">100-200</span> <span className="text-xs text-gray-400">Toy play</span>
            </div>
            <div className="bg-[#1a1a2e] p-2 rounded">
              <span className="text-[#ff4757]">150-250</span> <span className="text-xs text-gray-400">Anal</span>
            </div>
            <div className="bg-[#1a1a2e] p-2 rounded">
              <span className="text-[#ff4757]">200-500</span> <span className="text-xs text-gray-400">Naked</span>
            </div>
            <div className="bg-[#1a1a2e] p-2 rounded">
              <span className="text-[#ff4757]">300-600</span> <span className="text-xs text-gray-400">Private</span>
            </div>
            <div className="bg-[#1a1a2e] p-2 rounded">
              <span className="text-[#ff4757]">500-1000</span> <span className="text-xs text-gray-400">Cum show</span>
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-2">1 token ≈ $0.05 USD (you get ~$0.04 after 20% cut)</p>
        </div>

        {/* KEYBOARD SHORTCUTS */}
        <div className="bg-[#2f3542] rounded-lg p-4">
          <h2 className="text-lg font-bold mb-2">Keyboard Shortcuts</h2>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="flex justify-between bg-[#1a1a2e] p-2 rounded">
              <span>Copy</span>
              <span className="font-mono text-[#ff4757]">Ctrl+C / ⌘C</span>
            </div>
            <div className="flex justify-between bg-[#1a1a2e] p-2 rounded">
              <span>Paste</span>
              <span className="font-mono text-[#ff4757]">Ctrl+V / ⌘V</span>
            </div>
            <div className="flex justify-between bg-[#1a1a2e] p-2 rounded">
              <span>Select All</span>
              <span className="font-mono text-[#ff4757]">Ctrl+A / ⌘A</span>
            </div>
            <div className="flex justify-between bg-[#1a1a2e] p-2 rounded">
              <span>Undo</span>
              <span className="font-mono text-[#ff4757]">Ctrl+Z / ⌘Z</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
