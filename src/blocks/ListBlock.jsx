import React from 'react';
import './BlockStyles.css';

export default function ListBlock({ block }) {
  const style = {
    fontSize: `${block.fontSize}px`,
    fontFamily: block.fontFamily,
    color: block.color,
    padding: `${block.padding.top}px ${block.padding.right}px ${block.padding.bottom}px ${block.padding.left}px`,
  };

  const listItems = block.items || ['Item 1', 'Item 2', 'Item 3'];
  const ListTag = block.listType === 'ordered' ? 'ol' : 'ul';

  return (
    <div className="block-wrapper" style={style}>
      <ListTag style={{ margin: 0, paddingLeft: '20px' }}>
        {listItems.map((item, index) => (
          <li key={index} style={{ marginBottom: '8px' }}>
            {item}
          </li>
        ))}
      </ListTag>
    </div>
  );
}

