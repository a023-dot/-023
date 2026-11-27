import React from 'react';
import katex from 'katex';

interface MathFormulaProps {
  math: string;
  display?: boolean;
  className?: string;
}

export const MathFormula: React.FC<MathFormulaProps> = ({
  math,
  display = false,
  className = '',
}) => {
  const html = React.useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: display,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return math;
    }
  }, [math, display]);

  if (display) {
    return (
      <div
        className={`katex-display my-3 overflow-x-auto py-1 ${className}`}
        dangerouslySetInnerHTML={{__html: html}}
      />
    );
  }

  return (
    <span
      className={`inline-block align-middle ${className}`}
      dangerouslySetInnerHTML={{__html: html}}
    />
  );
};

interface RichMathTextProps {
  text: string;
  className?: string;
}

/**
 * Renders Korean prose mixed with inline `$ ... $` and block `$$ ... $$` LaTeX segments.
 */
export const RichMathText: React.FC<RichMathTextProps> = ({text, className = ''}) => {
  const segments = React.useMemo(() => {
    const parts: Array<{type: 'text' | 'inline' | 'block'; content: string}> = [];
    const regex = /(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push({type: 'text', content: text.slice(lastIndex, match.index)});
      }
      const raw = match[0];
      if (raw.startsWith('$$') && raw.endsWith('$$')) {
        parts.push({type: 'block', content: raw.slice(2, -2).trim()});
      } else {
        parts.push({type: 'inline', content: raw.slice(1, -1).trim()});
      }
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      parts.push({type: 'text', content: text.slice(lastIndex)});
    }
    return parts;
  }, [text]);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.type === 'block') {
          return <MathFormula key={idx} math={seg.content} display />;
        }
        if (seg.type === 'inline') {
          return <MathFormula key={idx} math={seg.content} />;
        }
        return <React.Fragment key={idx}>{seg.content}</React.Fragment>;
      })}
    </span>
  );
};
