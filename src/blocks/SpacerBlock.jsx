import React from 'react';
import './BlockStyles.css';

export default function SpacerBlock({ block }) {
  const style = {
    height: `${block.height}px`,
    width: '100%',
  };

  return <div className="block-wrapper" style={style} />;
}

