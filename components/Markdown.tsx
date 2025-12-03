import React from 'react';

// A lightweight markdown renderer to avoid heavy dependencies in this demo environment
// Supports headers, bold, bullet lists, code blocks, and paragraphs.
export const Markdown = ({ content }: { content: string }) => {
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  let codeBlockOpen = false;
  let codeBuffer: string[] = [];

  lines.forEach((line, index) => {
    // Code Blocks
    if (line.trim().startsWith('```')) {
      if (codeBlockOpen) {
        codeBlockOpen = false;
        elements.push(
          <div key={`code-${index}`} className="bg-slate-900 border border-slate-800 rounded-lg p-4 my-4 font-mono text-sm overflow-x-auto text-emerald-400">
            <pre>{codeBuffer.join('\n')}</pre>
          </div>
        );
        codeBuffer = [];
      } else {
        codeBlockOpen = true;
      }
      return;
    }
    if (codeBlockOpen) {
      codeBuffer.push(line);
      return;
    }

    // Headers
    if (line.startsWith('### ')) {
      elements.push(<h3 key={index} className="text-xl font-semibold text-white mt-6 mb-3">{line.replace('### ', '')}</h3>);
    } else if (line.startsWith('## ')) {
      elements.push(<h2 key={index} className="text-2xl font-bold text-white mt-8 mb-4 border-b border-slate-800 pb-2">{line.replace('## ', '')}</h2>);
    } else if (line.startsWith('# ')) {
      elements.push(<h1 key={index} className="text-3xl font-bold text-white mt-8 mb-6">{line.replace('# ', '')}</h1>);
    }
    // Lists
    else if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
      const text = line.trim().substring(2);
      elements.push(
        <li key={index} className="ml-4 pl-2 border-l-2 border-indigo-500/30 text-slate-300 my-2">
          {formatInline(text)}
        </li>
      );
    }
    // Paragraphs
    else if (line.trim() !== '') {
      elements.push(<p key={index} className="text-slate-300 leading-relaxed mb-4">{formatInline(line)}</p>);
    }
  });

  return <div className="markdown-body">{elements}</div>;
};

// Helper for bold text
const formatInline = (text: string): React.ReactNode => {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="text-white font-semibold">{part.slice(2, -2)}</strong>;
    }
    return part;
  });
};