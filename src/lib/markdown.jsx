import React from 'react';

/**
 * Parses basic inline markdown formatting (**bold**, *italic*, [link](url))
 * and converts them into React elements.
 */
export function parseInlineMarkdown(text) {
  if (!text) return '';
  
  // Match bold (** or __), italic (* or _), and markdown links ([text](url))
  const regex = /(\*\*.*?\*\*|__.*?__|[*].*?[*]|_.*?_|\[.*?\]\(.*?\))/g;
  const parts = text.split(regex);
  
  return parts.map((part, index) => {
    // Bold: **text** or __text__
    if ((part.startsWith('**') && part.endsWith('**')) || (part.startsWith('__') && part.endsWith('__'))) {
      const content = part.slice(2, -2);
      return <strong key={index} className="font-semibold" style={{ color: 'inherit', fontWeight: 600 }}>{content}</strong>;
    }
    // Italic: *text* or _text_
    if ((part.startsWith('*') && part.endsWith('*')) || (part.startsWith('_') && part.endsWith('_'))) {
      const content = part.slice(1, -1);
      return <em key={index} className="italic">{content}</em>;
    }
    // Link: [text](url)
    if (part.startsWith('[') && part.includes('](')) {
      const match = part.match(/\[(.*?)\]\((.*?)\)/);
      if (match) {
        const [, linkText, url] = match;
        return (
          <a
            key={index}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-medium hover:opacity-85 transition-opacity cursor-pointer"
            style={{ color: 'inherit', textDecoration: 'underline' }}
          >
            {linkText}
          </a>
        );
      }
    }
    // Default: return raw text segment
    return part;
  });
}
