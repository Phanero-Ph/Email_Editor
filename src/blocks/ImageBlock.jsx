import React from 'react';
import './BlockStyles.css';

export default function ImageBlock({ block }) {
  const style = {
    padding: `${block.padding.top}px ${block.padding.right}px ${block.padding.bottom}px ${block.padding.left}px`,
  };

  const imageStyle = {
    width: block.width,
    height: block.height,
    display: 'block',
    maxWidth: '100%',
  };

  const image = (
    <img
      src={block.src}
      alt={block.alt}
      style={imageStyle}
      onError={(e) => {
        e.target.src = 'https://via.placeholder.com/600x300?text=Image+Not+Found';
      }}
    />
  );

  return (
    <div className="block-wrapper" style={style}>
      {block.link ? (
        <a href={block.link} target="_blank" rel="noopener noreferrer">
          {image}
        </a>
      ) : (
        image
      )}
    </div>
  );
}

