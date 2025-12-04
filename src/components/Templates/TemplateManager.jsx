import React, { useState, useEffect } from 'react';
import { useEditor } from '../../store/editorStore';
import './TemplateManager.css';

export default function TemplateManager({ isOpen, onClose }) {
  const { saveTemplate, loadTemplate, getTemplates, deleteTemplate, clearCanvas } = useEditor();
  const [templates, setTemplates] = useState([]);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [templateName, setTemplateName] = useState('');

  useEffect(() => {
    if (isOpen) {
      setTemplates(getTemplates());
    }
  }, [isOpen, getTemplates]);

  const handleSave = () => {
    if (templateName.trim()) {
      const saved = saveTemplate(templateName.trim());
      if (saved) {
        setTemplates(getTemplates());
        setTemplateName('');
        setShowSaveDialog(false);
        alert('Template saved successfully!');
      } else {
        alert('Error saving template');
      }
    }
  };

  const handleLoad = (templateId) => {
    if (window.confirm('Loading this template will replace your current design. Continue?')) {
      const loaded = loadTemplate(templateId);
      if (loaded) {
        onClose();
        alert('Template loaded successfully!');
      } else {
        alert('Error loading template');
      }
    }
  };

  const handleDelete = (templateId, templateName) => {
    if (window.confirm(`Are you sure you want to delete "${templateName}"?`)) {
      const deleted = deleteTemplate(templateId);
      if (deleted) {
        setTemplates(getTemplates());
        alert('Template deleted successfully!');
      } else {
        alert('Error deleting template');
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="template-overlay" onClick={onClose}>
      <div className="template-modal" onClick={(e) => e.stopPropagation()}>
        <div className="template-header">
          <h2>Templates</h2>
          <button onClick={onClose} className="close-btn">×</button>
        </div>
        <div className="template-content">
          <div className="template-actions">
            <button
              onClick={() => setShowSaveDialog(true)}
              className="save-template-btn"
            >
              💾 Save Current Design
            </button>
            <button
              onClick={() => {
                if (window.confirm('Clear all blocks from canvas?')) {
                  clearCanvas();
                  onClose();
                }
              }}
              className="clear-btn"
            >
              🗑️ Clear Canvas
            </button>
          </div>

          {showSaveDialog && (
            <div className="save-dialog">
              <h3>Save Template</h3>
              <input
                type="text"
                placeholder="Enter template name"
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') handleSave();
                  if (e.key === 'Escape') setShowSaveDialog(false);
                }}
                autoFocus
              />
              <div className="save-dialog-actions">
                <button onClick={handleSave} className="confirm-btn">Save</button>
                <button onClick={() => setShowSaveDialog(false)} className="cancel-btn">Cancel</button>
              </div>
            </div>
          )}

          <div className="templates-list">
            <h3>Saved Templates ({templates.length})</h3>
            {templates.length === 0 ? (
              <p className="no-templates">No saved templates yet. Save your first template to get started!</p>
            ) : (
              <div className="templates-grid">
                {templates.map((template) => (
                  <div key={template.id} className="template-card">
                    <div className="template-info">
                      <h4>{template.name}</h4>
                      <p className="template-date">
                        {new Date(template.createdAt).toLocaleDateString()}
                      </p>
                      <p className="template-blocks">
                        {template.blocks.length} block{template.blocks.length !== 1 ? 's' : ''}
                      </p>
                    </div>
                    <div className="template-actions-card">
                      <button
                        onClick={() => handleLoad(template.id)}
                        className="load-btn"
                      >
                        Load
                      </button>
                      <button
                        onClick={() => handleDelete(template.id, template.name)}
                        className="delete-btn"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

