import React from 'react';
import './BlockStyles.css';

export default function VideoBlock({ block }) {
  const containerStyle = {
    padding: `${block.padding.top}px ${block.padding.right}px ${block.padding.bottom}px ${block.padding.left}px`,
    textAlign: block.align || 'center',
  };

  const getVideoEmbedUrl = () => {
    if (!block.url) return null;
    
    // YouTube
    if (block.url.includes('youtube.com') || block.url.includes('youtu.be')) {
      let videoId = '';
      if (block.url.includes('youtu.be/')) {
        videoId = block.url.split('youtu.be/')[1].split('?')[0];
      } else if (block.url.includes('youtube.com/watch?v=')) {
        videoId = block.url.split('watch?v=')[1].split('&')[0];
      } else if (block.url.includes('youtube.com/embed/')) {
        videoId = block.url.split('embed/')[1].split('?')[0];
      }
      return `https://www.youtube.com/embed/${videoId}`;
    }
    
    // Vimeo
    if (block.url.includes('vimeo.com')) {
      const videoId = block.url.split('vimeo.com/')[1].split('?')[0];
      return `https://player.vimeo.com/video/${videoId}`;
    }
    
    return null;
  };

  const embedUrl = getVideoEmbedUrl();

  return (
    <div className="block-wrapper" style={containerStyle}>
      {embedUrl ? (
        <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden', maxWidth: '100%' }}>
          <iframe
            src={embedUrl}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              border: 'none',
            }}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title="Video"
          />
        </div>
      ) : (
        <div style={{
          padding: '40px',
          backgroundColor: '#f5f5f5',
          border: '2px dashed #ccc',
          borderRadius: '8px',
          textAlign: 'center',
          color: '#666',
        }}>
          <p>Enter a YouTube or Vimeo URL</p>
          <p style={{ fontSize: '12px', marginTop: '8px' }}>Example: https://www.youtube.com/watch?v=VIDEO_ID</p>
        </div>
      )}
    </div>
  );
}

