import React, { useState } from 'react';
import { useEditor } from '../../store/editorStore';
import { generateEmailHTML } from '../../utils/htmlGenerator';
import SendEmailModal from '../Send/SendEmailModal';
import './EmailPreview.css';

export default function EmailPreview() {
  const { blocks, previewMode, setPreviewMode, canvasBackgroundColor } = useEditor();
  const [showCode, setShowCode] = useState(false);
  const [copied, setCopied] = useState(false);
  const [deviceSize, setDeviceSize] = useState('desktop'); // 'mobile', 'tablet', 'desktop'
  const [showSendModal, setShowSendModal] = useState(false);

  const html = generateEmailHTML(blocks, canvasBackgroundColor);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(html);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'email-template.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (!previewMode) return null;

  return (
    <div className="preview-overlay">
      <div className="preview-container">
        <div className="preview-header">
          <h2>Email Preview</h2>
          <div className="preview-actions">
            {!showCode && (
              <div className="device-toggle">
                <button
                  onClick={() => setDeviceSize('mobile')}
                  className={`device-btn ${deviceSize === 'mobile' ? 'active' : ''}`}
                  title="Mobile (375px)"
                >
                  📱 Mobile
                </button>
                <button
                  onClick={() => setDeviceSize('tablet')}
                  className={`device-btn ${deviceSize === 'tablet' ? 'active' : ''}`}
                  title="Tablet (768px)"
                >
                  📱 Tablet
                </button>
                <button
                  onClick={() => setDeviceSize('desktop')}
                  className={`device-btn ${deviceSize === 'desktop' ? 'active' : ''}`}
                  title="Desktop (600px)"
                >
                  💻 Desktop
                </button>
              </div>
            )}
            <button
              onClick={() => setShowCode(!showCode)}
              className="preview-btn"
            >
              {showCode ? 'Show Preview' : 'Show Code'}
            </button>
            <button onClick={handleCopyCode} className="preview-btn">
              {copied ? 'Copied!' : 'Copy HTML'}
            </button>
            <button onClick={handleDownload} className="preview-btn">
              Download
            </button>
            <button
              onClick={() => setShowSendModal(true)}
              className="preview-btn send"
              title="Send Email"
            >
              📧 Send
            </button>
            <button
              onClick={() => setPreviewMode(false)}
              className="preview-btn close"
            >
              Close
            </button>
          </div>
        </div>
        <div className="preview-content">
          {showCode ? (
            <pre className="code-preview">
              <code>{html}</code>
            </pre>
          ) : (
            <div className="email-preview-frame">
              <div 
                className="device-preview-container"
                style={{
                  width: deviceSize === 'mobile' ? '375px' : deviceSize === 'tablet' ? '768px' : '100%',
                  maxWidth: deviceSize === 'desktop' ? '640px' : '100%',
                  margin: '0 auto',
                  height: '100%',
                  minHeight: '600px',
                  backgroundColor: '#f4f4f4',
                  border: deviceSize !== 'desktop' ? '8px solid #333' : 'none',
                  borderRadius: deviceSize !== 'desktop' ? '20px' : '0',
                  boxShadow: deviceSize !== 'desktop' ? '0 4px 20px rgba(0,0,0,0.3)' : 'none',
                  transition: 'all 0.3s ease',
                }}
              >
                <iframe
                  title="Email Preview"
                  srcDoc={html}
                  scrolling="yes"
                  style={{
                    width: '100%',
                    height: '100%',
                    border: 'none',
                    borderRadius: deviceSize !== 'desktop' ? '12px' : '0',
                    display: 'block',
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
      <SendEmailModal isOpen={showSendModal} onClose={() => setShowSendModal(false)} />
    </div>
  );
}

