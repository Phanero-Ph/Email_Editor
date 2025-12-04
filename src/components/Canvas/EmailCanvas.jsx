import React from 'react';
import { useDrop } from 'react-dnd';
import { useEditor } from '../../store/editorStore';
import EmailBlock from './EmailBlock';
import './EmailCanvas.css';

export default function EmailCanvas() {
  const { blocks, addBlock, selectedBlock, setSelectedBlock, clearSelection, canvasBackgroundColor } = useEditor();

  const [{ isOver }, drop] = useDrop({
    accept: 'component',
    drop: (item, monitor) => {
      // Only add to canvas if drop wasn't handled by a nested drop zone
      const didDrop = monitor.didDrop();
      if (!didDrop) {
        addBlock(item.type);
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  const handleCanvasClick = (e) => {
    if (e.target === e.currentTarget) {
      clearSelection();
    }
  };

  return (
    <div className="email-canvas-container">
      <div
        ref={drop}
        className={`email-canvas ${isOver ? 'drag-over' : ''}`}
        onClick={handleCanvasClick}
        style={{ 
          backgroundColor: isOver ? '#f8f9ff' : canvasBackgroundColor,
          transition: 'background-color 0.3s ease'
        }}
      >
        <div className="canvas-content">
          {blocks.length === 0 ? (
            <div className="empty-canvas">
              <p>Drag components here to build your email</p>
            </div>
          ) : (
            blocks.map((block, index) => (
              <EmailBlock
                key={block.id}
                block={block}
                index={index}
                isSelected={selectedBlock === block.id}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

