import React from 'react';
import { useDrop } from 'react-dnd';
import { useEditor } from '../store/editorStore';
import NestedBlock from '../components/Canvas/NestedBlock';
import './BlockStyles.css';

export default function TwoColumnBlock({ block }) {
  const { addBlockToParent, selectedBlock } = useEditor();

  const [{ isOver: isOverLeft }, dropLeft] = useDrop({
    accept: 'component',
    drop: (item, monitor) => {
      // Return a value to signal this drop was handled
      addBlockToParent(item.type, block.id, 'left');
      return { handled: true };
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  const [{ isOver: isOverRight }, dropRight] = useDrop({
    accept: 'component',
    drop: (item, monitor) => {
      // Return a value to signal this drop was handled
      addBlockToParent(item.type, block.id, 'right');
      return { handled: true };
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  const containerStyle = {
    padding: `${block.padding.top}px ${block.padding.right}px ${block.padding.bottom}px ${block.padding.left}px`,
  };

  const columnStyle = {
    width: '48%',
    display: 'inline-block',
    verticalAlign: 'top',
    padding: '10px',
    boxSizing: 'border-box',
    minHeight: '100px',
    borderRadius: '6px',
    transition: 'all 0.2s',
  };

  const leftChildren = block.leftChildren || [];
  const rightChildren = block.rightChildren || [];

  return (
    <div className="block-wrapper" style={containerStyle}>
      <div style={{ display: 'flex', gap: '4%' }}>
        <div 
          ref={dropLeft}
          style={{
            ...columnStyle,
            border: isOverLeft ? '2px dashed #667eea' : '1px dashed #e0e0e0',
            backgroundColor: isOverLeft ? '#f8f9ff' : 'transparent',
          }}
        >
          {leftChildren.length > 0 ? (
            leftChildren.map((childBlock) => (
              <NestedBlock
                key={childBlock.id}
                block={childBlock}
                parentId={block.id}
                column="left"
                isSelected={selectedBlock === childBlock.id}
              />
            ))
          ) : (
            <div style={{ 
              padding: '20px',
              textAlign: 'center',
              color: '#999',
              fontSize: '14px'
            }}>
              Drop components here
            </div>
          )}
        </div>
        <div 
          ref={dropRight}
          style={{
            ...columnStyle,
            border: isOverRight ? '2px dashed #667eea' : '1px dashed #e0e0e0',
            backgroundColor: isOverRight ? '#f8f9ff' : 'transparent',
          }}
        >
          {rightChildren.length > 0 ? (
            rightChildren.map((childBlock) => (
              <NestedBlock
                key={childBlock.id}
                block={childBlock}
                parentId={block.id}
                column="right"
                isSelected={selectedBlock === childBlock.id}
              />
            ))
          ) : (
            <div style={{ 
              padding: '20px',
              textAlign: 'center',
              color: '#999',
              fontSize: '14px'
            }}>
              Drop components here
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

