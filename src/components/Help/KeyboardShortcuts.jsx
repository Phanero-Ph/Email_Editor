import React from 'react';
import './KeyboardShortcuts.css';

const SHORTCUTS = [
  { keys: ['Ctrl', 'Z'], description: 'Undo last action' },
  { keys: ['Ctrl', 'Y'], description: 'Redo last action' },
  { keys: ['Ctrl', 'Shift', 'Z'], description: 'Redo (alternative)' },
  { keys: ['Ctrl', 'C'], description: 'Copy selected block' },
  { keys: ['Ctrl', 'V'], description: 'Paste copied block' },
  { keys: ['Delete'], description: 'Delete selected block' },
  { keys: ['Backspace'], description: 'Delete selected block' },
  { keys: ['Shift', 'Click'], description: 'Multi-select blocks' },
];

export default function KeyboardShortcuts({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="shortcuts-overlay" onClick={onClose}>
      <div className="shortcuts-modal" onClick={(e) => e.stopPropagation()}>
        <div className="shortcuts-header">
          <h2>Keyboard Shortcuts</h2>
          <button onClick={onClose} className="close-btn">×</button>
        </div>
        <div className="shortcuts-content">
          <div className="shortcuts-list">
            {SHORTCUTS.map((shortcut, index) => (
              <div key={index} className="shortcut-item">
                <div className="shortcut-keys">
                  {shortcut.keys.map((key, keyIndex) => (
                    <React.Fragment key={keyIndex}>
                      <kbd>{key}</kbd>
                      {keyIndex < shortcut.keys.length - 1 && <span>+</span>}
                    </React.Fragment>
                  ))}
                </div>
                <div className="shortcut-description">{shortcut.description}</div>
              </div>
            ))}
          </div>
          <div className="shortcuts-footer">
            <p>Tip: Shortcuts work when you're not typing in input fields</p>
          </div>
        </div>
      </div>
    </div>
  );
}

