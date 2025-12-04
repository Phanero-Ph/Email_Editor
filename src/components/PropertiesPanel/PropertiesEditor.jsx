import React from 'react';
import { useEditor } from '../../store/editorStore';
import ColorPicker from './ColorPicker';
import './PropertiesEditor.css';

export default function PropertiesEditor() {
  const { selectedBlock, blocks, updateBlock, deleteBlock, findBlock, canvasBackgroundColor, setCanvasBackgroundColor } = useEditor();
  const blockInfo = findBlock ? findBlock(selectedBlock) : null;
  const block = blockInfo ? blockInfo.block : null;
  const isNested = blockInfo && blockInfo.parentId !== null;

  if (!block) {
    return (
      <div className="properties-panel">
        <div className="properties-header">
          <h3>Properties</h3>
        </div>
        <div className="properties-content">
          <div className="property-group">
            <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600', color: '#333' }}>Canvas Settings</h4>
            <ColorPicker
              label="Canvas Background Color"
              value={canvasBackgroundColor}
              onChange={(value) => setCanvasBackgroundColor(value)}
            />
            <div style={{ fontSize: '12px', color: '#999', marginTop: '8px' }}>
              Change the background color of the email canvas area
            </div>
          </div>
          <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: '1px solid #e0e0e0' }}>
            <p style={{ color: '#999', fontSize: '14px' }}>Select a block to edit its properties</p>
          </div>
        </div>
      </div>
    );
  }

  const handleChange = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      updateBlock(
        block.id,
        {
          [parent]: {
            ...block[parent],
            [child]: value,
          },
        },
        blockInfo?.parentId,
        blockInfo?.column
      );
    } else {
      updateBlock(block.id, { [field]: value }, blockInfo?.parentId, blockInfo?.column);
    }
  };

  const renderPropertyFields = () => {
    switch (block.type) {
      case 'text':
        return (
          <>
            <div className="property-group">
              <label>Content</label>
              <textarea
                value={block.content}
                onChange={(e) => handleChange('content', e.target.value)}
                rows={4}
              />
            </div>
            <div className="property-group">
              <label>Font Size</label>
              <input
                type="number"
                value={block.fontSize}
                onChange={(e) => handleChange('fontSize', parseInt(e.target.value) || 16)}
                min="8"
                max="72"
              />
            </div>
            <div className="property-group">
              <label>Font Family</label>
              <select
                value={block.fontFamily}
                onChange={(e) => handleChange('fontFamily', e.target.value)}
              >
                <option value="Arial, sans-serif">Arial</option>
                <option value="Georgia, serif">Georgia</option>
                <option value="'Times New Roman', serif">Times New Roman</option>
                <option value="'Courier New', monospace">Courier New</option>
                <option value="Verdana, sans-serif">Verdana</option>
              </select>
            </div>
            <div className="property-group">
              <label>Text Color</label>
              <ColorPicker
                value={block.color}
                onChange={(value) => handleChange('color', value)}
                label=""
              />
            </div>
            <ColorPicker
              label="Background Color"
              value={block.backgroundColor === 'transparent' ? '#ffffff' : block.backgroundColor}
              onChange={(value) => handleChange('backgroundColor', value)}
            />
            <div className="property-group">
              <label>Text Align</label>
              <select
                value={block.textAlign}
                onChange={(e) => handleChange('textAlign', e.target.value)}
              >
                <option value="left">Left</option>
                <option value="center">Center</option>
                <option value="right">Right</option>
                <option value="justify">Justify</option>
              </select>
            </div>
            <PaddingControls block={block} handleChange={handleChange} />
          </>
        );

      case 'image':
        const handleImageUpload = (e) => {
          const file = e.target.files[0];
          if (file) {
            if (file.size > 5 * 1024 * 1024) {
              alert('Image size should be less than 5MB');
              return;
            }
            const reader = new FileReader();
            reader.onloadend = () => {
              handleChange('src', reader.result);
            };
            reader.readAsDataURL(file);
          }
        };

        const isBase64 = block.src && block.src.startsWith('data:image');

        return (
          <>
            <div className="property-group">
              <label>Upload Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                style={{ marginBottom: '12px' }}
              />
              <div style={{ 
                fontSize: '12px', 
                color: '#666', 
                marginTop: '4px',
                marginBottom: '12px'
              }}>
                Or enter image URL below
              </div>
            </div>
            <div className="property-group">
              <label>Image URL</label>
              <input
                type="url"
                value={isBase64 ? 'Image uploaded' : block.src}
                onChange={(e) => handleChange('src', e.target.value)}
                placeholder="https://example.com/image.jpg"
                disabled={isBase64}
                style={isBase64 ? { 
                  backgroundColor: '#f0f0f0', 
                  cursor: 'not-allowed' 
                } : {}}
              />
              {isBase64 && (
                <button
                  type="button"
                  onClick={() => handleChange('src', 'https://via.placeholder.com/600x300')}
                  style={{
                    marginTop: '8px',
                    padding: '6px 12px',
                    fontSize: '12px',
                    backgroundColor: '#f0f0f0',
                    border: '1px solid #ddd',
                    borderRadius: '4px',
                    cursor: 'pointer'
                  }}
                >
                  Remove Uploaded Image
                </button>
              )}
            </div>
            {isBase64 && (
              <div className="property-group">
                <label>Preview</label>
                <div style={{
                  marginTop: '8px',
                  border: '1px solid #e0e0e0',
                  borderRadius: '4px',
                  padding: '8px',
                  backgroundColor: '#f9f9f9'
                }}>
                  <img 
                    src={block.src} 
                    alt="Preview" 
                    style={{ 
                      maxWidth: '100%', 
                      height: 'auto',
                      borderRadius: '4px'
                    }} 
                  />
                </div>
              </div>
            )}
            <div className="property-group">
              <label>Alt Text</label>
              <input
                type="text"
                value={block.alt}
                onChange={(e) => handleChange('alt', e.target.value)}
              />
            </div>
            <div className="property-group">
              <label>Link URL</label>
              <input
                type="url"
                value={block.link}
                onChange={(e) => handleChange('link', e.target.value)}
                placeholder="https://example.com"
              />
            </div>
            <div className="property-group">
              <label>Width</label>
              <input
                type="text"
                value={block.width}
                onChange={(e) => handleChange('width', e.target.value)}
                placeholder="100% or 600px"
              />
            </div>
            <PaddingControls block={block} handleChange={handleChange} />
          </>
        );

      case 'button':
        return (
          <>
            <div className="property-group">
              <label>Button Text</label>
              <input
                type="text"
                value={block.text}
                onChange={(e) => handleChange('text', e.target.value)}
              />
            </div>
            <div className="property-group">
              <label>Link URL</label>
              <input
                type="url"
                value={block.link}
                onChange={(e) => handleChange('link', e.target.value)}
                placeholder="https://example.com"
              />
            </div>
            <div className="property-group">
              <label>Background Color</label>
              <ColorPicker
                value={block.backgroundColor}
                onChange={(value) => handleChange('backgroundColor', value)}
                label=""
              />
            </div>
            <div className="property-group">
              <label>Text Color</label>
              <ColorPicker
                value={block.color}
                onChange={(value) => handleChange('color', value)}
                label=""
              />
            </div>
            <div className="property-group">
              <label>Font Size</label>
              <input
                type="number"
                value={block.fontSize}
                onChange={(e) => handleChange('fontSize', parseInt(e.target.value) || 16)}
                min="8"
                max="72"
              />
            </div>
            <div className="property-group">
              <label>Border Radius</label>
              <input
                type="number"
                value={block.borderRadius}
                onChange={(e) => handleChange('borderRadius', parseInt(e.target.value) || 0)}
                min="0"
                max="50"
              />
            </div>
            <div className="property-group">
              <label>Text Align</label>
              <select
                value={block.textAlign}
                onChange={(e) => handleChange('textAlign', e.target.value)}
              >
                <option value="left">Left</option>
                <option value="center">Center</option>
                <option value="right">Right</option>
              </select>
            </div>
            <PaddingControls block={block} handleChange={handleChange} />
          </>
        );

      case 'divider':
        return (
          <>
            <div className="property-group">
              <label>Color</label>
              <ColorPicker
                value={block.color}
                onChange={(value) => handleChange('color', value)}
                label=""
              />
            </div>
            <div className="property-group">
              <label>Height</label>
              <input
                type="number"
                value={block.height}
                onChange={(e) => handleChange('height', parseInt(e.target.value) || 1)}
                min="1"
                max="10"
              />
            </div>
            <PaddingControls block={block} handleChange={handleChange} />
          </>
        );

      case 'heading':
        return (
          <>
            <div className="property-group">
              <label>Heading Text</label>
              <input
                type="text"
                value={block.content}
                onChange={(e) => handleChange('content', e.target.value)}
              />
            </div>
            <div className="property-group">
              <label>Tag</label>
              <select
                value={block.tag}
                onChange={(e) => handleChange('tag', e.target.value)}
              >
                <option value="h1">H1</option>
                <option value="h2">H2</option>
                <option value="h3">H3</option>
              </select>
            </div>
            <div className="property-group">
              <label>Font Size</label>
              <input
                type="number"
                value={block.fontSize}
                onChange={(e) => handleChange('fontSize', parseInt(e.target.value) || 32)}
                min="12"
                max="72"
              />
            </div>
            <div className="property-group">
              <label>Font Weight</label>
              <select
                value={block.fontWeight}
                onChange={(e) => handleChange('fontWeight', e.target.value)}
              >
                <option value="normal">Normal</option>
                <option value="bold">Bold</option>
                <option value="600">Semi-Bold</option>
              </select>
            </div>
            <div className="property-group">
              <label>Text Color</label>
              <ColorPicker
                value={block.color}
                onChange={(value) => handleChange('color', value)}
                label=""
              />
            </div>
            <div className="property-group">
              <label>Text Align</label>
              <select
                value={block.textAlign}
                onChange={(e) => handleChange('textAlign', e.target.value)}
              >
                <option value="left">Left</option>
                <option value="center">Center</option>
                <option value="right">Right</option>
              </select>
            </div>
            <PaddingControls block={block} handleChange={handleChange} />
          </>
        );

      case 'list':
        return (
          <>
            <div className="property-group">
              <label>List Type</label>
              <select
                value={block.listType}
                onChange={(e) => handleChange('listType', e.target.value)}
              >
                <option value="unordered">Unordered (Bullets)</option>
                <option value="ordered">Ordered (Numbers)</option>
              </select>
            </div>
            <div className="property-group">
              <label>Items (one per line)</label>
              <textarea
                value={block.items ? block.items.join('\n') : ''}
                onChange={(e) => handleChange('items', e.target.value.split('\n').filter(item => item.trim()))}
                rows={6}
                placeholder="Item 1&#10;Item 2&#10;Item 3"
              />
            </div>
            <div className="property-group">
              <label>Font Size</label>
              <input
                type="number"
                value={block.fontSize}
                onChange={(e) => handleChange('fontSize', parseInt(e.target.value) || 16)}
                min="8"
                max="72"
              />
            </div>
            <div className="property-group">
              <label>Text Color</label>
              <ColorPicker
                value={block.color}
                onChange={(value) => handleChange('color', value)}
                label=""
              />
            </div>
            <PaddingControls block={block} handleChange={handleChange} />
          </>
        );

      case 'quote':
        return (
          <>
            <div className="property-group">
              <label>Quote Text</label>
              <textarea
                value={block.content}
                onChange={(e) => handleChange('content', e.target.value)}
                rows={4}
              />
            </div>
            <div className="property-group">
              <label>Font Size</label>
              <input
                type="number"
                value={block.fontSize}
                onChange={(e) => handleChange('fontSize', parseInt(e.target.value) || 18)}
                min="8"
                max="72"
              />
            </div>
            <div className="property-group">
              <label>Text Color</label>
              <ColorPicker
                value={block.color}
                onChange={(value) => handleChange('color', value)}
                label=""
              />
            </div>
            <div className="property-group">
              <label>Background Color</label>
              <ColorPicker
                value={block.backgroundColor}
                onChange={(value) => handleChange('backgroundColor', value)}
                label=""
              />
            </div>
            <div className="property-group">
              <label>Border Color</label>
              <ColorPicker
                value={block.borderColor}
                onChange={(value) => handleChange('borderColor', value)}
                label=""
              />
            </div>
            <PaddingControls block={block} handleChange={handleChange} />
          </>
        );

      case 'twoColumn':
        const leftChildren = block.leftChildren || [];
        const rightChildren = block.rightChildren || [];
        return (
          <>
            <div className="property-group">
              <label>Left Column</label>
              <div style={{ 
                padding: '12px', 
                backgroundColor: '#f9f9f9', 
                borderRadius: '4px',
                marginBottom: '8px',
                fontSize: '13px',
                color: '#666'
              }}>
                {leftChildren.length} component{leftChildren.length !== 1 ? 's' : ''} in left column
              </div>
              <div style={{ fontSize: '12px', color: '#999', marginTop: '4px' }}>
                Drag components into the left column to add them
              </div>
            </div>
            <div className="property-group">
              <label>Right Column</label>
              <div style={{ 
                padding: '12px', 
                backgroundColor: '#f9f9f9', 
                borderRadius: '4px',
                marginBottom: '8px',
                fontSize: '13px',
                color: '#666'
              }}>
                {rightChildren.length} component{rightChildren.length !== 1 ? 's' : ''} in right column
              </div>
              <div style={{ fontSize: '12px', color: '#999', marginTop: '4px' }}>
                Drag components into the right column to add them
              </div>
            </div>
            <PaddingControls block={block} handleChange={handleChange} />
          </>
        );

      case 'social':
        return (
          <>
            <div className="property-group">
              <label>Alignment</label>
              <select
                value={block.align}
                onChange={(e) => handleChange('align', e.target.value)}
              >
                <option value="left">Left</option>
                <option value="center">Center</option>
                <option value="right">Right</option>
              </select>
            </div>
            <div className="property-group">
              <label>Icon Size</label>
              <input
                type="number"
                value={block.iconSize}
                onChange={(e) => handleChange('iconSize', parseInt(e.target.value) || 24)}
                min="12"
                max="48"
              />
            </div>
            <div className="property-group">
              <label>Icon Color</label>
              <ColorPicker
                value={block.iconColor}
                onChange={(value) => handleChange('iconColor', value)}
                label=""
              />
            </div>
            <div className="property-group">
              <label>Social Links (JSON format)</label>
              <textarea
                value={JSON.stringify(block.links || [], null, 2)}
                onChange={(e) => {
                  try {
                    const links = JSON.parse(e.target.value);
                    handleChange('links', links);
                  } catch (err) {
                    // Invalid JSON, ignore
                  }
                }}
                rows={8}
                placeholder='[{"platform": "Facebook", "url": "https://facebook.com", "icon": "📘"}]'
              />
            </div>
            <PaddingControls block={block} handleChange={handleChange} />
          </>
        );

      case 'header':
        const handleLogoUpload = (e) => {
          const file = e.target.files[0];
          if (file) {
            if (file.size > 5 * 1024 * 1024) {
              alert('Image size should be less than 5MB');
              return;
            }
            const reader = new FileReader();
            reader.onloadend = () => {
              handleChange('logo', reader.result);
            };
            reader.readAsDataURL(file);
          }
        };

        const isLogoBase64 = block.logo && block.logo.startsWith('data:image');

        return (
          <>
            <div className="property-group">
              <label>Header Text</label>
              <input
                type="text"
                value={block.content || ''}
                onChange={(e) => handleChange('content', e.target.value)}
                placeholder="Your Company Name"
              />
            </div>
            <div className="property-group">
              <label>Logo Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                style={{ marginBottom: '8px' }}
              />
              {block.logo && (
                <>
                  <div style={{ marginBottom: '8px' }}>
                    <img 
                      src={block.logo} 
                      alt="Logo preview" 
                      style={{ maxWidth: '100px', maxHeight: '60px', border: '1px solid #e0e0e0', borderRadius: '4px' }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => handleChange('logo', '')}
                    style={{
                      padding: '4px 8px',
                      fontSize: '12px',
                      backgroundColor: '#dc3545',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    Remove Logo
                  </button>
                </>
              )}
            </div>
            {block.logo && (
              <>
                <div className="property-group">
                  <label>Logo Link URL</label>
                  <input
                    type="url"
                    value={block.logoLink || ''}
                    onChange={(e) => handleChange('logoLink', e.target.value)}
                    placeholder="https://example.com"
                  />
                </div>
                <div className="property-group">
                  <label>Logo Width</label>
                  <input
                    type="text"
                    value={block.logoWidth || '150px'}
                    onChange={(e) => handleChange('logoWidth', e.target.value)}
                    placeholder="150px or 100%"
                  />
                </div>
                <div className="property-group">
                  <label>Logo Height</label>
                  <input
                    type="text"
                    value={block.logoHeight || 'auto'}
                    onChange={(e) => handleChange('logoHeight', e.target.value)}
                    placeholder="auto or 50px"
                  />
                </div>
                <div className="property-group">
                  <label>Logo Margin Bottom</label>
                  <input
                    type="number"
                    value={block.logoMarginBottom || 10}
                    onChange={(e) => handleChange('logoMarginBottom', parseInt(e.target.value) || 10)}
                    min="0"
                    max="50"
                  />
                  <div style={{ fontSize: '12px', color: '#999', marginTop: '4px' }}>
                    Used when only logo is present (no text)
                  </div>
                </div>
                {block.content && (
                  <div className="property-group">
                    <label>Logo Margin Right (spacing from text)</label>
                    <input
                      type="number"
                      value={block.logoMarginRight || 15}
                      onChange={(e) => handleChange('logoMarginRight', parseInt(e.target.value) || 15)}
                      min="0"
                      max="50"
                    />
                    <div style={{ fontSize: '12px', color: '#999', marginTop: '4px' }}>
                      Spacing between logo and text when both are present
                    </div>
                  </div>
                )}
              </>
            )}
            <div className="property-group">
              <label>Font Size</label>
              <input
                type="number"
                value={block.fontSize || 16}
                onChange={(e) => handleChange('fontSize', parseInt(e.target.value) || 16)}
                min="8"
                max="72"
              />
            </div>
            <div className="property-group">
              <label>Font Family</label>
              <input
                type="text"
                value={block.fontFamily || 'Arial, sans-serif'}
                onChange={(e) => handleChange('fontFamily', e.target.value)}
              />
            </div>
            <ColorPicker
              label="Text Color"
              value={block.color}
              onChange={(value) => handleChange('color', value)}
            />
            <ColorPicker
              label="Background Color"
              value={block.backgroundColor}
              onChange={(value) => handleChange('backgroundColor', value)}
            />
            <div className="property-group">
              <label>Text Align</label>
              <select
                value={block.textAlign || 'center'}
                onChange={(e) => handleChange('textAlign', e.target.value)}
              >
                <option value="left">Left</option>
                <option value="center">Center</option>
                <option value="right">Right</option>
              </select>
            </div>
            <div className="property-group">
              <label>Font Weight</label>
              <select
                value={block.fontWeight || 'normal'}
                onChange={(e) => handleChange('fontWeight', e.target.value)}
              >
                <option value="normal">Normal</option>
                <option value="bold">Bold</option>
                <option value="600">Semi-Bold</option>
                <option value="300">Light</option>
              </select>
            </div>
            <div className="property-group">
              <label>Navigation Links</label>
              <div style={{ fontSize: '12px', color: '#999', marginBottom: '8px' }}>
                Add navigation links (optional)
              </div>
              {(block.navigation || []).map((item, index) => (
                <div key={index} style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                  <input
                    type="text"
                    placeholder="Link Label"
                    value={item.label || ''}
                    onChange={(e) => {
                      const newNav = [...(block.navigation || [])];
                      newNav[index] = { ...newNav[index], label: e.target.value };
                      handleChange('navigation', newNav);
                    }}
                    style={{ flex: 1 }}
                  />
                  <input
                    type="url"
                    placeholder="URL"
                    value={item.url || ''}
                    onChange={(e) => {
                      const newNav = [...(block.navigation || [])];
                      newNav[index] = { ...newNav[index], url: e.target.value };
                      handleChange('navigation', newNav);
                    }}
                    style={{ flex: 1 }}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      const newNav = (block.navigation || []).filter((_, i) => i !== index);
                      handleChange('navigation', newNav);
                    }}
                    style={{
                      padding: '4px 8px',
                      backgroundColor: '#dc3545',
                      color: 'white',
                      border: 'none',
                      borderRadius: '4px',
                      cursor: 'pointer'
                    }}
                  >
                    ×
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => {
                  handleChange('navigation', [...(block.navigation || []), { label: '', url: '' }]);
                }}
                style={{
                  padding: '6px 12px',
                  backgroundColor: '#007bff',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '12px'
                }}
              >
                + Add Link
              </button>
              {(block.navigation || []).length > 0 && (
                <>
                  <div className="property-group">
                    <label>Navigation Align</label>
                    <select
                      value={block.navAlign || 'center'}
                      onChange={(e) => handleChange('navAlign', e.target.value)}
                    >
                      <option value="left">Left</option>
                      <option value="center">Center</option>
                      <option value="right">Right</option>
                    </select>
                  </div>
                  <ColorPicker
                    label="Navigation Color"
                    value={block.navColor}
                    onChange={(value) => handleChange('navColor', value)}
                  />
                  <div className="property-group">
                    <label>Navigation Font Size</label>
                    <input
                      type="number"
                      value={block.navFontSize || 14}
                      onChange={(e) => handleChange('navFontSize', parseInt(e.target.value) || 14)}
                      min="8"
                      max="24"
                    />
                  </div>
                  <div className="property-group">
                    <label>
                      <input
                        type="checkbox"
                        checked={block.navUnderline || false}
                        onChange={(e) => handleChange('navUnderline', e.target.checked)}
                        style={{ marginRight: '8px' }}
                      />
                      Underline Navigation Links
                    </label>
                  </div>
                </>
              )}
            </div>
            <div className="property-group" style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid #e0e0e0' }}>
              <h4 style={{ marginBottom: '12px', fontSize: '14px', fontWeight: '600', color: '#333' }}>Divider Settings</h4>
              <div className="property-group">
                <label>
                  <input
                    type="checkbox"
                    checked={block.showDivider !== false}
                    onChange={(e) => handleChange('showDivider', e.target.checked)}
                    style={{ marginRight: '8px' }}
                  />
                  Show Divider Below Header
                </label>
              </div>
              {block.showDivider !== false && (
                <>
                  <div className="property-group">
                    <label>Divider Height (px)</label>
                    <input
                      type="number"
                      value={block.dividerHeight || 1}
                      onChange={(e) => handleChange('dividerHeight', parseInt(e.target.value) || 1)}
                      min="1"
                      max="10"
                    />
                  </div>
                  <ColorPicker
                    label="Divider Color"
                    value={block.dividerColor || '#e0e0e0'}
                    onChange={(value) => handleChange('dividerColor', value)}
                  />
                  <div className="property-group">
                    <label>Divider Margin Top (px)</label>
                    <input
                      type="number"
                      value={block.dividerMarginTop || 20}
                      onChange={(e) => handleChange('dividerMarginTop', parseInt(e.target.value) || 20)}
                      min="0"
                      max="50"
                    />
                    <div style={{ fontSize: '12px', color: '#999', marginTop: '4px' }}>
                      Spacing between header content and divider
                    </div>
                  </div>
                </>
              )}
            </div>
            <PaddingControls block={block} handleChange={handleChange} />
          </>
        );

      case 'footer':
        return (
          <>
            <div className="property-group">
              <label>Footer Text</label>
              <textarea
                value={block.content}
                onChange={(e) => handleChange('content', e.target.value)}
                rows={3}
              />
            </div>
            <div className="property-group">
              <label>Unsubscribe Text</label>
              <input
                type="text"
                value={block.unsubscribeText || ''}
                onChange={(e) => handleChange('unsubscribeText', e.target.value)}
                placeholder="Unsubscribe"
              />
            </div>
            <div className="property-group">
              <label>Font Size</label>
              <input
                type="number"
                value={block.fontSize}
                onChange={(e) => handleChange('fontSize', parseInt(e.target.value) || 12)}
                min="8"
                max="24"
              />
            </div>
            <div className="property-group">
              <label>Text Color</label>
              <ColorPicker
                value={block.color}
                onChange={(value) => handleChange('color', value)}
                label=""
              />
            </div>
            <div className="property-group">
              <label>Background Color</label>
              <ColorPicker
                value={block.backgroundColor}
                onChange={(value) => handleChange('backgroundColor', value)}
                label=""
              />
            </div>
            <div className="property-group">
              <label>Text Align</label>
              <select
                value={block.textAlign}
                onChange={(e) => handleChange('textAlign', e.target.value)}
              >
                <option value="left">Left</option>
                <option value="center">Center</option>
                <option value="right">Right</option>
              </select>
            </div>
            <PaddingControls block={block} handleChange={handleChange} />
          </>
        );

      case 'spacer':
        return (
          <div className="property-group">
            <label>Height</label>
            <input
              type="number"
              value={block.height}
              onChange={(e) => handleChange('height', parseInt(e.target.value) || 20)}
              min="0"
              max="200"
            />
          </div>
        );

      case 'html':
        return (
          <>
            <div className="property-group">
              <label>HTML Code</label>
              <textarea
                value={block.html || ''}
                onChange={(e) => handleChange('html', e.target.value)}
                rows={10}
                style={{ fontFamily: 'monospace', fontSize: '12px' }}
                placeholder="<p>Enter your HTML code here</p>"
              />
            </div>
            <div className="property-group">
              <label>Font Size</label>
              <input
                type="number"
                value={block.fontSize || 14}
                onChange={(e) => handleChange('fontSize', parseInt(e.target.value) || 14)}
                min="8"
                max="24"
              />
            </div>
            <div className="property-group">
              <label>Font Family</label>
              <input
                type="text"
                value={block.fontFamily || 'Arial, sans-serif'}
                onChange={(e) => handleChange('fontFamily', e.target.value)}
              />
            </div>
            <PaddingControls block={block} handleChange={handleChange} />
          </>
        );

      case 'video':
        return (
          <>
            <div className="property-group">
              <label>Video URL</label>
              <input
                type="url"
                value={block.url || ''}
                onChange={(e) => handleChange('url', e.target.value)}
                placeholder="https://www.youtube.com/watch?v=VIDEO_ID or https://vimeo.com/VIDEO_ID"
              />
              <div style={{ fontSize: '12px', color: '#999', marginTop: '4px' }}>
                Supports YouTube and Vimeo URLs
              </div>
            </div>
            <div className="property-group">
              <label>Alignment</label>
              <select
                value={block.align || 'center'}
                onChange={(e) => handleChange('align', e.target.value)}
              >
                <option value="left">Left</option>
                <option value="center">Center</option>
                <option value="right">Right</option>
              </select>
            </div>
            <PaddingControls block={block} handleChange={handleChange} />
          </>
        );

      default:
        return null;
    }
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this component?')) {
      deleteBlock(block.id, blockInfo?.parentId, blockInfo?.column);
    }
  };

  return (
    <div className="properties-panel">
      <div className="properties-header">
        <h3>Properties</h3>
        <span className="block-type">{block.type}</span>
      </div>
      <div className="properties-content">
        <div className="property-group" style={{ marginBottom: '20px', paddingBottom: '20px', borderBottom: '1px solid #e0e0e0' }}>
          <button
            onClick={handleDelete}
            className="delete-component-btn"
            title="Delete this component (or press Delete/Backspace)"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" style={{ marginRight: '8px' }}>
              <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5Zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5Zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6Z"/>
              <path d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1ZM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118ZM2.5 3V2h11v1h-11Z"/>
            </svg>
            Delete Component
          </button>
          <div style={{ fontSize: '12px', color: '#666', marginTop: '8px', textAlign: 'center' }}>
            Press <kbd style={{ 
              padding: '2px 6px', 
              backgroundColor: '#f0f0f0', 
              border: '1px solid #ddd', 
              borderRadius: '3px',
              fontSize: '11px'
            }}>Delete</kbd> or <kbd style={{ 
              padding: '2px 6px', 
              backgroundColor: '#f0f0f0', 
              border: '1px solid #ddd', 
              borderRadius: '3px',
              fontSize: '11px'
            }}>Backspace</kbd> to delete
          </div>
        </div>
        {renderPropertyFields()}
      </div>
    </div>
  );
}

function PaddingControls({ block, handleChange }) {
  return (
    <div className="property-group">
      <label>Padding</label>
      <div className="padding-controls">
        <div className="padding-input">
          <label>Top</label>
          <input
            type="number"
            value={block.padding.top}
            onChange={(e) => handleChange('padding.top', parseInt(e.target.value) || 0)}
            min="0"
          />
        </div>
        <div className="padding-input">
          <label>Right</label>
          <input
            type="number"
            value={block.padding.right}
            onChange={(e) => handleChange('padding.right', parseInt(e.target.value) || 0)}
            min="0"
          />
        </div>
        <div className="padding-input">
          <label>Bottom</label>
          <input
            type="number"
            value={block.padding.bottom}
            onChange={(e) => handleChange('padding.bottom', parseInt(e.target.value) || 0)}
            min="0"
          />
        </div>
        <div className="padding-input">
          <label>Left</label>
          <input
            type="number"
            value={block.padding.left}
            onChange={(e) => handleChange('padding.left', parseInt(e.target.value) || 0)}
            min="0"
          />
        </div>
      </div>
    </div>
  );
}

