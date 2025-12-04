import React from 'react';
import './BlockStyles.css';

export default function QuoteBlock({ block }) {
  const style = {
    fontSize: `${block.fontSize}px`,
    fontFamily: block.fontFamily,
    color: block.color,
    backgroundColor: block.backgroundColor,
    padding: `${block.padding.top}px ${block.padding.right}px ${block.padding.bottom}px ${block.padding.left}px`,
    borderLeft: `4px solid ${block.borderColor}`,
    fontStyle: 'italic',
    margin: 0,
  };

  return (
    <div className="block-wrapper" style={style}>
      <blockquote style={style}>
        {block.content}
      </blockquote>
    </div>
  );
}

