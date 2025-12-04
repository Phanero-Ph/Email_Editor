import React from 'react';
import { useDrag, useDrop } from 'react-dnd';
import { useEditor } from '../../store/editorStore';
import TextBlock from '../../blocks/TextBlock';
import ImageBlock from '../../blocks/ImageBlock';
import ButtonBlock from '../../blocks/ButtonBlock';
import DividerBlock from '../../blocks/DividerBlock';
import SpacerBlock from '../../blocks/SpacerBlock';
import HeadingBlock from '../../blocks/HeadingBlock';
import ListBlock from '../../blocks/ListBlock';
import QuoteBlock from '../../blocks/QuoteBlock';
import TwoColumnBlock from '../../blocks/TwoColumnBlock';
import HtmlBlock from '../../blocks/HtmlBlock';
import VideoBlock from '../../blocks/VideoBlock';
import SocialBlock from '../../blocks/SocialBlock';
import HeaderBlock from '../../blocks/HeaderBlock';
import FooterBlock from '../../blocks/FooterBlock';
import './EmailBlock.css';

const BLOCK_COMPONENTS = {
  heading: HeadingBlock,
  text: TextBlock,
  image: ImageBlock,
  button: ButtonBlock,
  list: ListBlock,
  quote: QuoteBlock,
  divider: DividerBlock,
  twoColumn: TwoColumnBlock,
  html: HtmlBlock,
  video: VideoBlock,
  social: SocialBlock,
  header: HeaderBlock,
  footer: FooterBlock,
  spacer: SpacerBlock,
};

export default function EmailBlock({ block, index, isSelected }) {
  const { setSelectedBlock, moveBlock, deleteBlock, duplicateBlock, toggleBlockSelection, selectedBlocks } = useEditor();
  const isMultiSelected = selectedBlocks && selectedBlocks.includes(block.id);
  const BlockComponent = BLOCK_COMPONENTS[block.type];

  const [{ isDragging }, drag] = useDrag({
    type: 'block',
    item: { id: block.id, index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [{ isOver }, drop] = useDrop({
    accept: 'block',
    hover: (draggedItem) => {
      if (draggedItem.index !== index) {
        moveBlock(draggedItem.index, index);
        draggedItem.index = index;
      }
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  const handleClick = (e) => {
    e.stopPropagation();
    toggleBlockSelection(block.id, e.shiftKey);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    deleteBlock(block.id);
  };

  const handleDuplicate = (e) => {
    e.stopPropagation();
    duplicateBlock(block.id);
  };

  if (!BlockComponent) return null;

  return (
    <div
      ref={(node) => drag(drop(node))}
      className={`email-block ${isSelected || isMultiSelected ? 'selected' : ''} ${isDragging ? 'dragging' : ''} ${isOver ? 'drag-over' : ''}`}
      onClick={handleClick}
    >
      {isSelected && (
        <div className="block-toolbar">
          <button onClick={handleDuplicate} className="toolbar-btn" title="Duplicate">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M4 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V2Zm2-1a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1H6ZM2 5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-1h1v1a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1v1H2Z"/>
            </svg>
          </button>
          <button onClick={handleDelete} className="toolbar-btn delete" title="Delete">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5Zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5Zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6Z"/>
              <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1ZM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118ZM2.5 3V2h11v1h-11Z"/>
            </svg>
          </button>
        </div>
      )}
      <div className="block-content">
        <BlockComponent block={block} />
      </div>
    </div>
  );
}

