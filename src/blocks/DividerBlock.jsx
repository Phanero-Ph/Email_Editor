import React from 'react';
import './BlockStyles.css';

export default function DividerBlock({ block }) {
  const style = {
    padding: `${block.padding.top}px ${block.padding.right}px ${block.padding.bottom}px ${block.padding.left}px`,
  };

  const dividerStyle = {
    borderTop: `${block.height}px solid ${block.color}`,
    width: '100%',
    margin: 0,
  };

  return (
    <div className="block-wrapper" style={style}>
      <hr style={dividerStyle} />
    </div>
  );
}

