import React, { useState } from 'react';
import { useEditor } from '../../store/editorStore';
import { generateEmailHTML } from '../../utils/htmlGenerator';
import './SendEmailModal.css';

export default function SendEmailModal({ isOpen, onClose }) {
  const { blocks, canvasBackgroundColor } = useEditor();
  const [to, setTo] = useState('');
  const [subject, setSubject] = useState('');
  const [cc, setCc] = useState('');
  const [bcc, setBcc] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSend = async () => {
    if (!to.trim()) {
      setError('Please enter a recipient email address');
      return;
    }

    if (!subject.trim()) {
      setError('Please enter an email subject');
      return;
    }

    setError('');
    setSending(true);

    try {
      const html = generateEmailHTML(blocks, canvasBackgroundColor);
      
      // Create mailto link as fallback
      const emailBody = encodeURIComponent(html);
      const mailtoLink = `mailto:${to}?subject=${encodeURIComponent(subject)}${cc ? `&cc=${encodeURIComponent(cc)}` : ''}${bcc ? `&bcc=${encodeURIComponent(bcc)}` : ''}&body=${emailBody}`;
      
      // For now, we'll use mailto as a basic solution
      // In production, you'd integrate with an email service API (SendGrid, Mailgun, etc.)
      window.location.href = mailtoLink;
      
      // Alternative: Show instructions for API integration
      setTimeout(() => {
        setSending(false);
        setSuccess(true);
        setTimeout(() => {
          onClose();
          setSuccess(false);
          setTo('');
          setSubject('');
          setCc('');
          setBcc('');
        }, 2000);
      }, 1000);
    } catch (err) {
      setError('Error sending email: ' + err.message);
      setSending(false);
    }
  };

  const handleCopyForAPI = () => {
    const html = generateEmailHTML(blocks, canvasBackgroundColor);
    const emailData = {
      to: to || 'recipient@example.com',
      subject: subject || 'Email from Drag & Drop Editor',
      cc: cc || '',
      bcc: bcc || '',
      html: html,
    };
    
    navigator.clipboard.writeText(JSON.stringify(emailData, null, 2));
    alert('Email data copied to clipboard! You can use this with your email service API.');
  };

  if (!isOpen) return null;

  return (
    <div className="send-email-overlay" onClick={onClose}>
      <div className="send-email-modal" onClick={(e) => e.stopPropagation()}>
        <div className="send-email-header">
          <h2>Send Email</h2>
          <button onClick={onClose} className="close-btn">×</button>
        </div>
        <div className="send-email-content">
          {success ? (
            <div className="send-success">
              <div className="success-icon">✓</div>
              <h3>Email Opened in Your Email Client</h3>
              <p>Your default email client should open with the email ready to send.</p>
              <p className="note">Note: For production use, integrate with an email service API (SendGrid, Mailgun, AWS SES, etc.)</p>
            </div>
          ) : (
            <>
              <div className="form-group">
                <label>To <span className="required">*</span></label>
                <input
                  type="email"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  placeholder="recipient@example.com"
                  required
                  multiple
                />
                <small>Separate multiple emails with commas</small>
              </div>

              <div className="form-group">
                <label>Subject <span className="required">*</span></label>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Email Subject"
                  required
                />
              </div>

              <div className="form-group">
                <label>CC (Optional)</label>
                <input
                  type="email"
                  value={cc}
                  onChange={(e) => setCc(e.target.value)}
                  placeholder="cc@example.com"
                />
                <small>Separate multiple emails with commas</small>
              </div>

              <div className="form-group">
                <label>BCC (Optional)</label>
                <input
                  type="email"
                  value={bcc}
                  onChange={(e) => setBcc(e.target.value)}
                  placeholder="bcc@example.com"
                />
                <small>Separate multiple emails with commas</small>
              </div>

              {error && (
                <div className="error-message">
                  {error}
                </div>
              )}

              <div className="send-actions">
                <button
                  onClick={handleSend}
                  disabled={sending || !to.trim() || !subject.trim()}
                  className="send-btn"
                >
                  {sending ? 'Sending...' : '📧 Open in Email Client'}
                </button>
                <button
                  onClick={handleCopyForAPI}
                  className="copy-api-btn"
                  title="Copy email data for API integration"
                >
                  📋 Copy for API
                </button>
              </div>

              <div className="api-integration-note">
                <h4>💡 API Integration</h4>
                <p>For production use, integrate with email services like:</p>
                <ul>
                  <li>SendGrid</li>
                  <li>Mailgun</li>
                  <li>AWS SES</li>
                  <li>Postmark</li>
                  <li>Nodemailer (Node.js)</li>
                </ul>
                <p>Click "Copy for API" to get the email data in JSON format.</p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

