import React from 'react';
import './BlockStyles.css';

export default function HeadingBlock({ block }) {
  const containerStyle = {
    padding: `${block.padding.top}px ${block.padding.right}px ${block.padding.bottom}px ${block.padding.left}px`,
  };

  const headingStyle = {
    fontSize: `${block.fontSize}px`,
    fontFamily: block.fontFamily,
    color: block.color,
    fontWeight: block.fontWeight,
    backgroundColor: block.backgroundColor !== 'transparent' ? block.backgroundColor : undefined,
    textAlign: block.textAlign,
    margin: 0,
    padding: 0,
  };

  const tag = block.tag || 'h1';

  const renderHeading = () => {
    switch (tag) {
      case 'h1':
        return <h1 style={headingStyle}>{block.content}</h1>;
      case 'h2':
        return <h2 style={headingStyle}>{block.content}</h2>;
      case 'h3':
        return <h3 style={headingStyle}>{block.content}</h3>;
      default:
        return <h1 style={headingStyle}>{block.content}</h1>;
    }
  };

  return (
    <div className="block-wrapper" style={containerStyle}>
      {renderHeading()}
    </div>
  );
}

