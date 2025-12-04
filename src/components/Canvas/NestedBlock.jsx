import React from 'react';
import { useDrag } from 'react-dnd';
import { useEditor } from '../../store/editorStore';
import TextBlock from '../../blocks/TextBlock';
import ImageBlock from '../../blocks/ImageBlock';
import ButtonBlock from '../../blocks/ButtonBlock';
import DividerBlock from '../../blocks/DividerBlock';
import SpacerBlock from '../../blocks/SpacerBlock';
import HeadingBlock from '../../blocks/HeadingBlock';
import ListBlock from '../../blocks/ListBlock';
import QuoteBlock from '../../blocks/QuoteBlock';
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
  html: HtmlBlock,
  video: VideoBlock,
  social: SocialBlock,
  header: HeaderBlock,
  footer: FooterBlock,
  spacer: SpacerBlock,
};

export default function NestedBlock({ block, parentId, column, isSelected }) {
  const { setSelectedBlock, deleteBlock } = useEditor();
  const BlockComponent = BLOCK_COMPONENTS[block.type];

  const [{ isDragging }, drag] = useDrag({
    type: 'nested-block',
    item: { id: block.id, parentId, column },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const handleClick = (e) => {
    e.stopPropagation();
    setSelectedBlock(block.id);
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    deleteBlock(block.id, parentId, column);
  };

  if (!BlockComponent) return null;

  return (
    <div
      ref={drag}
      className={`email-block nested-block ${isSelected ? 'selected' : ''} ${isDragging ? 'dragging' : ''}`}
      onClick={handleClick}
      style={{ marginBottom: '8px' }}
    >
      {isSelected && (
        <div className="block-toolbar">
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

