import React from 'react';
import './BlockStyles.css';

export default function HeaderBlock({ block }) {
  const containerStyle = {
    padding: `${block.padding.top}px ${block.padding.right}px ${block.padding.bottom}px ${block.padding.left}px`,
    backgroundColor: block.backgroundColor || '#f8f9fa',
    textAlign: block.textAlign || 'center',
  };

  const logoStyle = {
    maxWidth: block.logoWidth || '150px',
    height: block.logoHeight || 'auto',
    marginRight: block.logo && block.content ? (block.logoMarginRight || '15px') : '0',
    marginBottom: block.logo && !block.content ? (block.logoMarginBottom || '10px') : '0',
  };

  return (
    <div className="block-wrapper" style={containerStyle}>
      {(block.logo || block.content) && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: block.textAlign === 'left' ? 'flex-start' : block.textAlign === 'right' ? 'flex-end' : 'center',
          flexWrap: 'wrap',
          gap: block.logo && block.content ? (block.logoMarginRight || '15px') : '0',
        }}>
          {block.logo && (
            <div style={{ display: 'flex', alignItems: 'center' }}>
              {block.logoLink ? (
                <a href={block.logoLink} style={{ display: 'inline-block' }}>
                  <img 
                    src={block.logo} 
                    alt={block.logoAlt || 'Logo'} 
                    style={logoStyle}
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                </a>
              ) : (
                <img 
                  src={block.logo} 
                  alt={block.logoAlt || 'Logo'} 
                  style={logoStyle}
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
              )}
            </div>
          )}
          {block.content && (
            <div style={{
              fontSize: `${block.fontSize}px`,
              fontFamily: block.fontFamily || 'Arial, sans-serif',
              color: block.color || '#333333',
              fontWeight: block.fontWeight || 'normal',
              display: 'flex',
              alignItems: 'center',
            }}>
              {block.content}
            </div>
          )}
        </div>
      )}
      {block.navigation && block.navigation.length > 0 && (
        <nav style={{
          marginTop: block.navMarginTop || '15px',
          display: 'flex',
          justifyContent: block.navAlign || 'center',
          flexWrap: 'wrap',
          gap: '10px',
        }}>
          {block.navigation.map((item, index) => (
            <a
              key={index}
              href={item.url || '#'}
              style={{
                color: block.navColor || block.color || '#333333',
                textDecoration: 'none',
                fontSize: `${block.navFontSize || block.fontSize || 14}px`,
                padding: '5px 10px',
                borderBottom: block.navUnderline ? `2px solid ${block.navColor || block.color || '#333333'}` : 'none',
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
      {block.showDivider && (
        <div style={{
          marginTop: block.dividerMarginTop || '20px',
          borderTop: `${block.dividerHeight || 1}px solid ${block.dividerColor || '#e0e0e0'}`,
          width: '100%',
        }} />
      )}
    </div>
  );
}

