import React from 'react';
import './BlockStyles.css';

export default function TextBlock({ block }) {
  const style = {
    fontSize: `${block.fontSize}px`,
    fontFamily: block.fontFamily,
    color: block.color,
    backgroundColor: block.backgroundColor !== 'transparent' ? block.backgroundColor : undefined,
    padding: `${block.padding.top}px ${block.padding.right}px ${block.padding.bottom}px ${block.padding.left}px`,
    textAlign: block.textAlign,
    lineHeight: '1.6',
    letterSpacing: '-0.01em',
  };

  return (
    <div className="block-wrapper" style={style}>
      <div
        dangerouslySetInnerHTML={{ __html: block.content.replace(/\n/g, '<br />') }}
      />
    </div>
  );
}

