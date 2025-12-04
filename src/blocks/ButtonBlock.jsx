import React from 'react';
import './BlockStyles.css';

export default function ButtonBlock({ block }) {
  const containerStyle = {
    padding: `${block.padding.top}px ${block.padding.right}px ${block.padding.bottom}px ${block.padding.left}px`,
    textAlign: block.textAlign,
  };

  const buttonStyle = {
    display: 'inline-block',
    backgroundColor: block.backgroundColor,
    color: block.color,
    fontSize: `${block.fontSize}px`,
    padding: `${block.padding.top}px ${block.padding.right}px ${block.padding.bottom}px ${block.padding.left}px`,
    borderRadius: `${block.borderRadius}px`,
    textDecoration: 'none',
    fontWeight: '600',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
  };

  return (
    <div className="block-wrapper" style={containerStyle}>
      <a 
        href={block.link} 
        style={buttonStyle}
        onMouseEnter={(e) => {
          e.target.style.transform = 'translateY(-2px)';
          e.target.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'translateY(0)';
          e.target.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
        }}
      >
        {block.text}
      </a>
    </div>
  );
}

