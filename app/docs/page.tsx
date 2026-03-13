'use client';

import Link from 'next/link';
import { KEYWORD_LIBRARY } from '@/data/keyword-library';

export default function DocsPage() {
  return (
    <main className="min-h-screen p-4 bg-[#1a1a2e]">
      <div className="max-w-4xl mx-auto">
        <Link href="/" className="text-gray-400 hover:text-white text-sm mb-4 inline-block">
          ← Back to Home
        </Link>
        
        <h1 className="text-2xl font-bold text-[#ff4757] mb-2">📚 Documentation</h1>
        <p className="text-gray-400 text-sm mb-6">
          User manuals, quick reference guides, and app instructions
        </p>

        <div className="space-y-4">
          {/* Quick Reference Card */}
          <div className="bg-[#2f3542] rounded-lg p-4">
            <h2 className="font-bold text-lg mb-3">📋 Quick Reference Card</h2>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div>
                <h3 className="font-semibold text-[#ff4757] mb-2">Copy Formats</h3>
                <ul className="space-y-1 text-gray-300">
                  <li><code className="bg-[#1a1a2e] px-2 py-1 rounded">Dorothy's: tokens|action</code></li>
                  <li><code className="bg-[#1a1a2e] px-2 py-1 rounded">CrazyGoal: target|reward</code></li>
                  <li>Ticket: Set price in app settings</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-[#ff4757] mb-2">Core Keywords (10)</h3>
                <div className="flex flex-wrap gap-1">
                  <span className="px-2 py-1 bg-[#ff4757]/20 text-[#ff4757] rounded text-xs">bbc</span>
                  <span className="px-2 py-1 bg-[#ff4757]/20 text-[#ff4757] rounded text-xs">shibari</span>
                  <span className="px-2 py-1 bg-[#ff4757]/20 text-[#ff4757] rounded text-xs">gaming</span>
                  <span className="px-2 py-1 bg-[#ff4757]/20 text-[#ff4757] rounded text-xs">fitness</span>
                  <span className="px-2 py-1 bg-[#ff4757]/20 text-[#ff4757] rounded text-xs">feet</span>
                  <span className="px-2 py-1 bg-[#ff4757]/20 text-[#ff4757] rounded text-xs">anal</span>
                  <span className="px-2 py-1 bg-[#ff4757]/20 text-[#ff4757] rounded text-xs">toys</span>
                  <span className="px-2 py-1 bg-[#ff4757]/20 text-[#ff4757] rounded text-xs">strip</span>
                  <span className="px-2 py-1 bg-[#ff4757]/20 text-[#ff4757] rounded text-xs">lovense</span>
                  <span className="px-2 py-1 bg-[#ff4757]/20 text-[#ff4757] rounded text-xs">squirt</span>
                </div>
              </div>
            </div>
          </div>

          {/* Full Keyword Library */}
          <div className="bg-[#2f3542] rounded-lg p-4">
            <h2 className="font-bold text-lg mb-3">🔑 Keyword Library (50+ Keywords)</h2>
            <div className="space-y-3">
              {KEYWORD_LIBRARY.map((category) => (
                <div key={category.id} className="bg-[#1a1a2e] rounded p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-sm">
                      <span className="mr-2">{category.icon}</span>
                      {category.name}
                    </span>
                    <span className="text-xs text-gray-500">
                      {category.keywords.length} keywords
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mb-2">{category.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {category.keywords.map((keyword) => (
                      <span
                        key={keyword}
                        className="px-2 py-0.5 bg-[#2f3542] hover:bg-[#ff4757]/20 text-gray-300 hover:text-[#ff4757] rounded text-xs cursor-pointer transition-colors"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* PDF Manual */}
          <div className="bg-[#2f3542] rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-bold text-lg">📄 User Manual (PDF-Ready)</h2>
              <a 
                href="/docs/LISTEN_LINDA_USER_MANUAL.pdf-ready.html" 
                className="px-3 py-1 bg-[#ff4757] hover:bg-[#ff4757]/80 text-white rounded text-sm"
                target="_blank"
              >
                Open Manual
              </a>
            </div>
            <p className="text-sm text-gray-400 mb-3">
              Complete guide with all features, instructions, and troubleshooting. Print to PDF using your browser.
            </p>
            <div className="text-xs text-gray-500">
              <strong>How to print to PDF:</strong> Open the manual → Press Ctrl+P (or Cmd+P) → Select "Save as PDF"
            </div>
          </div>

          {/* Quick Tips */}
          <div className="bg-[#2f3542] rounded-lg p-4">
            <h2 className="font-bold text-lg mb-3">💡 Quick Tips</h2>
            <div className="grid md:grid-cols-2 gap-4 text-sm">
              <div className="bg-[#1a1a2e] p-3 rounded">
                <strong>Menu Optimization</strong>
                <ul className="text-gray-400 mt-1 list-disc list-inside">
                  <li>Start with 10-15 items</li>
                  <li>Use tiered pricing (20-500+)</li>
                  <li>Include essential items</li>
                </ul>
              </div>
              <div className="bg-[#1a1a2e] p-3 rounded">
                <strong>Stream Timing</strong>
                <ul className="text-gray-400 mt-1 list-disc list-inside">
                  <li>Peak: 8 PM - 2 AM EST</li>
                  <li>Late night: 10 PM - 3 AM</li>
                  <li>Weekends: Higher traffic</li>
                </ul>
              </div>
            </div>
          </div>

          {/* App Instructions */}
          <div className="bg-[#2f3542] rounded-lg p-4">
            <h2 className="font-bold text-lg mb-3">📱 App Setup Instructions</h2>
            <div className="space-y-2">
              <Link href="/reference" className="flex items-center justify-between p-3 bg-[#1a1a2e] rounded hover:bg-[#3f4552]">
                <span>📄 Top 15 Apps Guide</span>
                <span className="text-gray-400">→</span>
              </Link>
              <Link href="/ai-sidekick" className="flex items-center justify-between p-3 bg-[#1a1a2e] rounded hover:bg-[#3f4552]">
                <span>🤖 AI Sidekick Setup</span>
                <span className="text-gray-400">→</span>
              </Link>
              <Link href="/overlay" className="flex items-center justify-between p-3 bg-[#1a1a2e] rounded hover:bg-[#3f4552]">
                <span>🖥️ OBS Overlay Setup</span>
                <span className="text-gray-400">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
