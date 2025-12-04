import React from 'react';
import './BlockStyles.css';

export default function SocialBlock({ block }) {
  const containerStyle = {
    padding: `${block.padding.top}px ${block.padding.right}px ${block.padding.bottom}px ${block.padding.left}px`,
    textAlign: block.align || 'center',
  };

  const linkStyle = {
    display: 'inline-block',
    margin: '0 8px',
    textDecoration: 'none',
    color: block.iconColor || '#333',
    fontSize: `${block.iconSize}px`,
  };

  const socialLinks = block.links || [
    { platform: 'Facebook', url: 'https://facebook.com', icon: '📘' },
    { platform: 'Twitter', url: 'https://twitter.com', icon: '🐦' },
    { platform: 'Instagram', url: 'https://instagram.com', icon: '📷' },
    { platform: 'LinkedIn', url: 'https://linkedin.com', icon: '💼' },
  ];

  return (
    <div className="block-wrapper" style={containerStyle}>
      {socialLinks.map((link, index) => (
        <a
          key={index}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          style={linkStyle}
          title={link.platform}
        >
          {link.icon || link.platform}
        </a>
      ))}
    </div>
  );
}

