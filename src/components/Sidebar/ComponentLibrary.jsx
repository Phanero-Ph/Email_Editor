import React from 'react';
import { useDrag } from 'react-dnd';
import { 
  FiType, 
  FiImage, 
  FiMousePointer, 
  FiMinus, 
  FiSquare,
  FiAlignLeft,
  FiShare2,
  FiColumns,
  FiList,
  FiMessageSquare,
  FiCode,
  FiVideo,
  FiLayers
} from 'react-icons/fi';
import './ComponentLibrary.css';

const COMPONENT_TYPES = [
  { type: 'header', label: 'Header', icon: FiLayers },
  { type: 'heading', label: 'Heading', icon: FiAlignLeft },
  { type: 'text', label: 'Text', icon: FiType },
  { type: 'image', label: 'Image', icon: FiImage },
  { type: 'button', label: 'Button', icon: FiMousePointer },
  { type: 'list', label: 'List', icon: FiList },
  { type: 'quote', label: 'Quote', icon: FiMessageSquare },
  { type: 'divider', label: 'Divider', icon: FiMinus },
  { type: 'twoColumn', label: 'Two Column', icon: FiColumns },
  { type: 'html', label: 'HTML', icon: FiCode },
  { type: 'video', label: 'Video', icon: FiVideo },
  { type: 'social', label: 'Social Links', icon: FiShare2 },
  { type: 'footer', label: 'Footer', icon: FiSquare },
  { type: 'spacer', label: 'Spacer', icon: FiSquare },
];

function DraggableComponent({ type, label, Icon }) {
  const [{ isDragging }, drag] = useDrag({
    type: 'component',
    item: { type },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  return (
    <div
      ref={drag}
      className={`draggable-component ${isDragging ? 'dragging' : ''}`}
    >
      <Icon className="component-icon" />
      <span>{label}</span>
    </div>
  );
}

export default function ComponentLibrary() {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [filteredComponents, setFilteredComponents] = React.useState(COMPONENT_TYPES);

  React.useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredComponents(COMPONENT_TYPES);
    } else {
      const query = searchQuery.toLowerCase();
      setFilteredComponents(
        COMPONENT_TYPES.filter(({ type, label }) =>
          type.toLowerCase().includes(query) || label.toLowerCase().includes(query)
        )
      );
    }
  }, [searchQuery]);

  return (
    <div className="component-library">
      <div className="component-library-header">
        <h3>Components</h3>
      </div>
      <div className="component-search">
        <input
          type="text"
          placeholder="🔍 Search components..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="component-search-input"
        />
      </div>
      <div className="component-list">
        {filteredComponents.length === 0 ? (
          <div className="no-components-found">
            No components found matching "{searchQuery}"
          </div>
        ) : (
          filteredComponents.map(({ type, label, icon: Icon }) => (
            <DraggableComponent
              key={type}
              type={type}
              label={label}
              Icon={Icon}
            />
          ))
        )}
      </div>
    </div>
  );
}

