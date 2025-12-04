import React from 'react';
import './BlockStyles.css';

export default function HtmlBlock({ block }) {
  const containerStyle = {
    padding: `${block.padding.top}px ${block.padding.right}px ${block.padding.bottom}px ${block.padding.left}px`,
  };

  return (
    <div className="block-wrapper" style={containerStyle}>
      <div 
        dangerouslySetInnerHTML={{ __html: block.html || '<p>Add your HTML code here</p>' }}
        style={{
          fontSize: `${block.fontSize || 14}px`,
          fontFamily: block.fontFamily || 'Arial, sans-serif',
        }}
      />
    </div>
  );
}

