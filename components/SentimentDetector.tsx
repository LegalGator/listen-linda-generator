'use client';

import { useState, useEffect } from 'react';

interface SentimentResult {
  score: number; // -1 to 1, where 1 is positive, -1 is negative, 0 is neutral
  label: 'very positive' | 'positive' | 'neutral' | 'negative' | 'very negative' | 'horny';
  confidence: number;
}

// Keyword lists for sentiment analysis
const POSITIVE_KEYWORDS = [
  'love', 'like', 'amazing', 'great', 'wonderful', 'fantastic', 'beautiful', 'perfect',
  'happy', 'joy', 'excited', 'fun', 'enjoy', 'best', 'awesome', 'incredible',
  'sexy', 'hot', 'sensual', 'passionate', 'desire', 'attractive', 'gorgeous',
  'sweet', 'cute', 'adorable', 'charming', 'elegant', 'stunning', 'radiant'
];

const HORNY_KEYWORDS = [
  'horny', 'wet', 'hard', 'cum', 'orgasm', 'orgy', 'fuck', 'sex', 'naked', 'nude',
  'nude', 'dick', 'cock', 'pussy', 'ass', 'tits', 'boobs', 'breasts', 'suck', 'blowjob',
  'handjob', 'fingering', 'toys', 'vibrator', 'dildo', 'anal', 'blow', 'suck',
  'fuck', 'fucked', 'fucking', 'banged', 'screw', 'ride', 'riding', 'grind', 'hump',
  'thrust', 'moan', 'groan', 'pant', 'scream', 'orgasmic', 'climax', 'clit', 'cock',
  'dick', 'balls', 'cumshot', 'facial', 'bj', 'fap', 'masturbate', 'jerking',
  'touching', 'rubbing', 'licking', 'kissing', 'french', 'passionate', 'intimate',
  'lust', 'desire', 'aroused', 'turned on', 'wet', 'dripping', 'moaning', 'gasping'
];

const NEGATIVE_KEYWORDS = [
  'bad', 'terrible', 'awful', 'horrible', 'disgusting', 'ugly', 'boring', 'annoying',
  'hate', 'dislike', 'angry', 'sad', 'upset', 'disappointed', 'frustrated', 'pain',
  'hurt', 'wrong', 'fail', 'broken', 'dirty', 'gross', 'nasty'
];

export function detectSentiment(text: string): SentimentResult {
  const lowerText = text.toLowerCase();
  
  // Count keyword matches
  let positiveCount = 0;
  let hornyCount = 0;
  let negativeCount = 0;
  
  POSITIVE_KEYWORDS.forEach(word => {
    if (lowerText.includes(word)) positiveCount++;
  });
  
  HORNY_KEYWORDS.forEach(word => {
    if (lowerText.includes(word)) hornyCount++;
  });
  
  NEGATIVE_KEYWORDS.forEach(word => {
    if (lowerText.includes(word)) negativeCount++;
  });
  
  // Calculate scores
  const totalKeywords = positiveCount + hornyCount + negativeCount;
  
  if (totalKeywords === 0) {
    return { score: 0, label: 'neutral', confidence: 0.3 };
  }
  
  // Priority: horny > positive > negative
  if (hornyCount > 0) {
    const score = Math.min(1, hornyCount / 5);
    return { 
      score: score, 
      label: 'horny', 
      confidence: Math.min(0.9, 0.5 + hornyCount * 0.1) 
    };
  }
  
  if (positiveCount > negativeCount) {
    const score = (positiveCount - negativeCount) / Math.max(positiveCount, 1);
    return { 
      score: Math.max(0, score), 
      label: score > 0.5 ? 'very positive' : 'positive',
      confidence: Math.min(0.9, 0.5 + positiveCount * 0.1)
    };
  }
  
  if (negativeCount > positiveCount) {
    const score = (negativeCount - positiveCount) / Math.max(negativeCount, 1);
    return { 
      score: Math.min(0, -score), 
      label: score > 0.5 ? 'very negative' : 'negative',
      confidence: Math.min(0.9, 0.5 + negativeCount * 0.1)
    };
  }
  
  return { score: 0, label: 'neutral', confidence: 0.4 };
}

interface SentimentDetectorProps {
  text: string;
  showLabel?: boolean;
}

export default function SentimentDetector({ text, showLabel = true }: SentimentDetectorProps) {
  const [sentiment, setSentiment] = useState<SentimentResult>({ score: 0, label: 'neutral', confidence: 0.3 });
  
  useEffect(() => {
    if (text) {
      const result = detectSentiment(text);
      setSentiment(result);
    } else {
      setSentiment({ score: 0, label: 'neutral', confidence: 0.3 });
    }
  }, [text]);
  
  const getBarColor = () => {
    switch (sentiment.label) {
      case 'very positive':
      case 'positive':
        return 'bg-green-500';
      case 'horny':
        return 'bg-pink-500';
      case 'negative':
      case 'very negative':
        return 'bg-red-500';
      default:
        return 'bg-gray-400';
    }
  };
  
  const getLabelColor = () => {
    switch (sentiment.label) {
      case 'very positive':
      case 'positive':
        return 'text-green-400';
      case 'horny':
        return 'text-pink-400';
      case 'negative':
      case 'very negative':
        return 'text-red-400';
      default:
        return 'text-gray-400';
    }
  };
  
  const getEmoji = () => {
    switch (sentiment.label) {
      case 'very positive':
        return '😍';
      case 'positive':
        return '😊';
      case 'horny':
        return '😈';
      case 'negative':
        return '😟';
      case 'very negative':
        return '😠';
      default:
        return '😐';
    }
  };
  
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="text-gray-500">Sentiment:</span>
      <div className="flex-1 h-2 bg-[#1a1a2e] rounded-full overflow-hidden">
        <div 
          className={`h-full ${getBarColor()} transition-all duration-300`}
          style={{ 
            width: `${Math.abs(sentiment.score) * 100}%`,
            marginLeft: sentiment.score < 0 ? `${50 - Math.abs(sentiment.score) * 50}%` : '50%'
          }}
        />
      </div>
      {showLabel && (
        <span className={`${getLabelColor()} font-medium`}>
          {getEmoji()} {sentiment.label}
        </span>
      )}
    </div>
  );
}
