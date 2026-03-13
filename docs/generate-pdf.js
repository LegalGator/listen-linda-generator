// Simple script to generate PDF from markdown
const fs = require('fs');
const path = require('path');

// Read the markdown file
const markdownContent = fs.readFileSync(path.join(__dirname, 'USER_MANUAL.md'), 'utf8');

// Convert to basic HTML
function markdownToHtml(md) {
    let html = md;

    // Headers
    html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
    html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
    html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');

    // Bold
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');

    // Code blocks
    html = html.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>');

    // Inline code
    html = html.replace(/`(.*?)`/g, '<code>$1</code>');

    // Links
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

    // Lists
    html = html.replace(/^\* (.*$)/gim, '<li>$1</li>');
    html = html.replace(/^- (.*$)/gim, '<li>$1</li>');
    html = html.replace(/(<li>.*<\/li>)/s, '<ul>$1</ul>');

    // Horizontal rule
    html = html.replace(/^---$/gim, '<hr>');

    // Paragraphs
    html = html.replace(/\n\n/g, '</p><p>');
    html = '<p>' + html + '</p>';

    return html;
}

const htmlContent = `
<!DOCTYPE html>
<html>
<head>
    <title>Listen Linda User Manual</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            max-width: 800px;
            margin: 0 auto;
            padding: 40px;
        }
        h1 {
            color: #ff4757;
            border-bottom: 2px solid #ff4757;
            padding-bottom: 10px;
        }
        h2 {
            color: #333;
            margin-top: 30px;
        }
        h3 {
            color: #555;
        }
        code {
            background: #f4f4f4;
            padding: 2px 6px;
            border-radius: 3px;
            font-family: monospace;
        }
        pre {
            background: #f4f4f4;
            padding: 15px;
            border-radius: 5px;
            overflow-x: auto;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin: 20px 0;
        }
        th, td {
            border: 1px solid #ddd;
            padding: 10px;
            text-align: left;
        }
        th {
            background: #ff4757;
            color: white;
        }
        ul {
            margin-left: 20px;
        }
        li {
            margin: 5px 0;
        }
        .note {
            background: #e8f4f8;
            border-left: 4px solid #ff4757;
            padding: 10px;
            margin: 10px 0;
        }
    </style>
</head>
<body>
${markdownToHtml(markdownContent)}
</body>
</html>
`;

fs.writeFileSync(path.join(__dirname, 'LISTEN_LINDA_USER_MANUAL.html'), htmlContent);
console.log('HTML manual generated at: ' + path.join(__dirname, 'LISTEN_LINDA_USER_MANUAL.html'));

// Also create a simple text version for reference
const textVersion = markdownContent;
fs.writeFileSync(path.join(__dirname, 'LISTEN_LINDA_USER_MANUAL.txt'), textVersion);
console.log('Text manual generated at: ' + path.join(__dirname, 'LISTEN_LINDA_USER_MANUAL.txt'));
