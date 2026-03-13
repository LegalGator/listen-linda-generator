// Script to update the PDF-ready HTML manual with the full keyword library

const fs = require('fs');
const path = require('path');

// Read the existing manual
const manualPath = path.join(__dirname, 'LISTEN_LINDA_USER_MANUAL.pdf-ready.html');
let htmlContent = fs.readFileSync(manualPath, 'utf8');

// Define the keyword categories
const keywordCategories = [
  {
    name: 'Appearance',
    icon: '💅',
    keywords: ['petite', 'brunette', 'blonde', 'redhead', 'ginger', 'curvy', 'bbw', 'skinny', 'fit', 'muscle', 'natural', 'tattoo', 'hairy', 'shaved', 'piercings']
  },
  {
    name: 'Ethnicity',
    icon: '🌍',
    keywords: ['latina', 'asian', 'ebony', 'latino', 'german', 'mixed', 'ethnic', 'exotic']
  },
  {
    name: 'Actions',
    icon: '🔥',
    keywords: ['squirt', 'anal', 'cumshow', 'blowjob', 'deepthroat', 'tease', 'twerk', 'masturbate', 'orgasm', 'fuckpussy']
  },
  {
    name: 'Fetish',
    icon: '🦴',
    keywords: ['bdsm', 'bondage', 'findom', 'cosplay', 'pantyhose', 'stockings', 'heels', 'ahegao', 'watersports', 'cuckold']
  },
  {
    name: 'Roleplay',
    icon: '🎭',
    keywords: ['maid', 'nurse', 'teacher', 'schoolgirl', 'secretary', 'police', 'doctor', 'daddy', 'mistress', 'sissy']
  },
  {
    name: 'Performance',
    icon: '🎬',
    keywords: ['private', 'pvt', 'c2c', 'joi', 'lovense', 'lush', 'smoking', 'dildo', 'fuckmachine', 'vibrator']
  },
  {
    name: 'Relationship',
    icon: '💕',
    keywords: ['girlfriend', 'gfe', 'couple', 'lesbian', 'daddysgirl', 'submissive', 'dominant']
  },
  {
    name: 'Age',
    icon: '📅',
    keywords: ['teen', 'milf', 'mature', 'young', '18', '19', '20']
  },
  {
    name: 'Aesthetic',
    icon: '✨',
    keywords: ['goth', 'softgirl', 'egirl', 'alt', 'kawaii', 'pastel', 'pink', 'cute']
  },
  {
    name: 'Special',
    icon: '🌟',
    keywords: ['halloween', 'christmas', 'birthday', 'new', 'holiday']
  }
];

// Generate keyword HTML
let keywordHTML = '<h3>Keyword Categories (50+ Keywords)</h3>\n';
keywordCategories.forEach(cat => {
  keywordHTML += `<h4>${cat.icon} ${cat.name}</h4>\n`;
  keywordHTML += '<p class="keywords-list">\n';
  cat.keywords.forEach(kw => {
    keywordHTML += `  <span class="keyword-tag">${kw}</span>\n`;
  });
  keywordHTML += '</p>\n\n';
});

// Find the Keywords section and update it
const keywordsSectionStart = '<div class="section" id="keywords">';
const keywordsSectionEnd = '</div>\n    </div>'; // Before footer

if (htmlContent.includes(keywordsSectionStart)) {
  console.log('Found keywords section, updating...');
  // Update will be manual - add to the existing file
} else {
  console.log('Keywords section not found, will add new section');
}

// Add CSS for keywords
const cssToAdd = `
.keyword-tag {
    display: inline-block;
    background: #ff4757;
    color: white;
    padding: 2px 8px;
    border-radius: 12px;
    font-size: 11px;
    margin: 2px;
}
.keywords-list {
    margin-bottom: 15px;
}
`;

console.log('Manual update script ready. Manual editing required for HTML file.');
