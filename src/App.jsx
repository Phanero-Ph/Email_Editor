import React, { useEffect, useState } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { EditorProvider, useEditor } from './store/editorStore';
import ComponentLibrary from './components/Sidebar/ComponentLibrary';
import EmailCanvas from './components/Canvas/EmailCanvas';
import PropertiesEditor from './components/PropertiesPanel/PropertiesEditor';
import EmailPreview from './components/Preview/EmailPreview';
import TemplateManager from './components/Templates/TemplateManager';
import KeyboardShortcuts from './components/Help/KeyboardShortcuts';
import SendEmailModal from './components/Send/SendEmailModal';
import './App.css';

function AppContent() {
  const { 
    setPreviewMode, 
    selectedBlock, 
    deleteBlock, 
    undo, 
    redo, 
    canUndo, 
    canRedo,
    copyBlock,
    pasteBlock,
    copiedBlock
  } = useEditor();
  const [showTemplates, setShowTemplates] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [showSendModal, setShowSendModal] = useState(false);

  // Add keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Don't trigger shortcuts when typing in input fields
      if (
        e.target.tagName === 'INPUT' ||
        e.target.tagName === 'TEXTAREA' ||
        e.target.isContentEditable
      ) {
        return;
      }

      // Undo: Ctrl+Z or Cmd+Z
      if ((e.ctrlKey || e.metaKey) && e.key === 'z' && !e.shiftKey) {
        e.preventDefault();
        if (canUndo) undo();
        return;
      }

      // Redo: Ctrl+Shift+Z or Ctrl+Y or Cmd+Shift+Z or Cmd+Y
      if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.key === 'z' && e.shiftKey))) {
        e.preventDefault();
        if (canRedo) redo();
        return;
      }

      // Copy: Ctrl+C or Cmd+C
      if ((e.ctrlKey || e.metaKey) && e.key === 'c' && selectedBlock) {
        e.preventDefault();
        copyBlock(selectedBlock);
        return;
      }

      // Paste: Ctrl+V or Cmd+V
      if ((e.ctrlKey || e.metaKey) && e.key === 'v') {
        e.preventDefault();
        if (copiedBlock) pasteBlock();
        return;
      }

      // Help: ? key
      if (e.key === '?' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        setShowShortcuts(true);
        return;
      }

      // Delete: Delete or Backspace
      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedBlock) {
        e.preventDefault();
        deleteBlock(selectedBlock);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedBlock, deleteBlock, undo, redo, canUndo, canRedo, copyBlock, pasteBlock, copiedBlock, setShowShortcuts]);
  
  return (
    <div className="app" style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      <header className="app-header">
        <h1>Drag & Drop Email Editor</h1>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <button
            onClick={undo}
            disabled={!canUndo}
            className="header-btn"
            title="Undo (Ctrl+Z)"
          >
            ↶ Undo
          </button>
          <button
            onClick={redo}
            disabled={!canRedo}
            className="header-btn"
            title="Redo (Ctrl+Y)"
          >
            ↷ Redo
          </button>
          <button
            onClick={() => selectedBlock && copyBlock(selectedBlock)}
            disabled={!selectedBlock}
            className="header-btn"
            title="Copy (Ctrl+C)"
          >
            📋 Copy
          </button>
          <button
            onClick={() => pasteBlock()}
            disabled={!copiedBlock}
            className="header-btn"
            title="Paste (Ctrl+V)"
          >
            📄 Paste
          </button>
          <button
            onClick={() => setShowTemplates(true)}
            className="header-btn"
            title="Templates"
          >
            📁 Templates
          </button>
          <button
            onClick={() => setShowShortcuts(true)}
            className="header-btn"
            title="Keyboard Shortcuts (?)"
          >
            ⌨️ Shortcuts
          </button>
          <button
            onClick={() => setPreviewMode(true)}
            className="preview-toggle-btn"
          >
            Preview
          </button>
          <button
            onClick={() => setShowSendModal(true)}
            className="header-btn send-header-btn"
            title="Send Email"
          >
            📧 Send Email
          </button>
        </div>
      </header>
      <div className="app-body">
        <ComponentLibrary />
        <EmailCanvas />
        <PropertiesEditor />
      </div>
      <EmailPreview />
      <TemplateManager isOpen={showTemplates} onClose={() => setShowTemplates(false)} />
      <KeyboardShortcuts isOpen={showShortcuts} onClose={() => setShowShortcuts(false)} />
      <SendEmailModal isOpen={showSendModal} onClose={() => setShowSendModal(false)} />
    </div>
  );
}

function App() {
  return (
    <DndProvider backend={HTML5Backend}>
      <EditorProvider>
        <AppContent />
      </EditorProvider>
    </DndProvider>
  );
}

export default App;

