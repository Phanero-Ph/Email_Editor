import React from 'react';
import './BlockStyles.css';

export default function FooterBlock({ block }) {
  const style = {
    fontSize: `${block.fontSize}px`,
    fontFamily: block.fontFamily,
    color: block.color,
    backgroundColor: block.backgroundColor,
    padding: `${block.padding.top}px ${block.padding.right}px ${block.padding.bottom}px ${block.padding.left}px`,
    textAlign: block.textAlign || 'center',
  };

  return (
    <div className="block-wrapper" style={style}>
      <div style={{ borderTop: '1px solid #e0e0e0', paddingTop: '20px' }}>
        <div style={{ marginBottom: '10px' }}>
          {block.content || '© 2024 Your Company. All rights reserved.'}
        </div>
        {block.unsubscribeText && (
          <div style={{ fontSize: '12px', color: '#999', marginTop: '10px' }}>
            <a href="#" style={{ color: '#999', textDecoration: 'underline' }}>
              {block.unsubscribeText}
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

