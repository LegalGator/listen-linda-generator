'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';

const OVERLAY_THEMES = {
  dark: {
    bg: 'rgba(26, 26, 46, 0.95)',
    text: '#ffffff',
    highlight: '#ff4757',
    border: '#3f4552',
  },
  neon: {
    bg: 'rgba(0, 0, 0, 0.9)',
    text: '#00ff88',
    highlight: '#ff00ff',
    border: '#00ff88',
  },
  minimal: {
    bg: 'rgba(255, 255, 255, 0.95)',
    text: '#333333',
    highlight: '#ff4757',
    border: '#cccccc',
  },
  luxury: {
    bg: 'rgba(30, 20, 10, 0.95)',
    text: '#ffd700',
    highlight: '#ff6b00',
    border: '#ffd700',
  },
};

function OverlayViewContent() {
  const searchParams = useSearchParams();
  const [menuItems, setMenuItems] = useState<{ id: number; name: string; tip: number }[]>([]);
  const [theme, setTheme] = useState('dark');
  const [title, setTitle] = useState('💰 Tip Menu');

  useEffect(() => {
    // Parse URL parameters
    const itemsParam = searchParams.get('items');
    const themeParam = searchParams.get('theme');
    const titleParam = searchParams.get('title');

    if (itemsParam) {
      try {
        const parsedItems = JSON.parse(decodeURIComponent(itemsParam));
        setMenuItems(parsedItems);
      } catch (e) {
        console.error('Failed to parse items:', e);
      }
    }

    if (themeParam) {
      setTheme(themeParam);
    }

    if (titleParam) {
      setTitle(decodeURIComponent(titleParam));
    }
  }, [searchParams]);

  const currentTheme = OVERLAY_THEMES[theme as keyof typeof OVERLAY_THEMES] || OVERLAY_THEMES.dark;

  return (
    <div
      className="min-h-screen p-4"
      style={{
        background: 'transparent',
        fontFamily: "'Segoe UI', Arial, sans-serif",
      }}
    >
      <div
        className="mx-auto"
        style={{
          background: currentTheme.bg,
          padding: '15px',
          borderRadius: '10px',
          border: `2px solid ${currentTheme.border}`,
          maxWidth: '400px',
          minHeight: '200px',
        }}
      >
        <div
          className="text-center font-bold mb-3 uppercase tracking-wider"
          style={{
            color: currentTheme.text,
            fontSize: '18px',
            letterSpacing: '2px',
          }}
        >
          {title}
        </div>
        
        {menuItems.length > 0 ? (
          menuItems.map((item) => (
            <div
              key={item.id}
              className="flex justify-between px-3 py-2 mb-1 rounded"
              style={{
                background: 'rgba(0,0,0,0.3)',
                color: currentTheme.text,
              }}
            >
              <span style={{ fontWeight: 500 }}>{item.name}</span>
              <span
                style={{
                  fontWeight: 'bold',
                  color: currentTheme.highlight,
                }}
              >
                {item.tip}
              </span>
            </div>
          ))
        ) : (
          <div style={{ color: currentTheme.text, textAlign: 'center', padding: '20px' }}>
            No menu items loaded. Go back to the editor to create your menu.
          </div>
        )}
      </div>
      
      {/* Instructions for OBS */}
      <div
        className="mt-4 p-3 text-center"
        style={{
          background: 'rgba(0,0,0,0.5)',
          borderRadius: '5px',
          color: '#ffffff',
          fontSize: '12px',
        }}
      >
        <strong>Copy this URL and paste into OBS Browser Source:</strong>
        <br />
        {typeof window !== 'undefined' && window.location.href}
      </div>
    </div>
  );
}

export default function OverlayView() {
  return (
    <Suspense fallback={<div className="p-4 text-center">Loading...</div>}>
      <OverlayViewContent />
    </Suspense>
  );
}
