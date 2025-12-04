import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

const EditorContext = createContext();

export const useEditor = () => {
  const context = useContext(EditorContext);
  if (!context) {
    throw new Error('useEditor must be used within EditorProvider');
  }
  return context;
};

export const EditorProvider = ({ children }) => {
  // Load saved state from localStorage on mount
  const loadSavedState = () => {
    try {
      const saved = localStorage.getItem('emailEditorState');
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          blocks: parsed.blocks || [],
          history: parsed.history || [[]],
          historyIndex: parsed.historyIndex || 0,
          canvasBackgroundColor: parsed.canvasBackgroundColor || '#ffffff',
        };
      }
    } catch (error) {
      console.error('Error loading saved state:', error);
    }
    return {
      blocks: [],
      history: [[]],
      historyIndex: 0,
      canvasBackgroundColor: '#ffffff',
    };
  };

  const savedState = loadSavedState();
  const [blocks, setBlocks] = useState(savedState.blocks);
  const [selectedBlock, setSelectedBlock] = useState(null);
  const [selectedBlocks, setSelectedBlocks] = useState([]); // Multi-select
  const [previewMode, setPreviewMode] = useState(false);
  const [canvasBackgroundColor, setCanvasBackgroundColor] = useState(
    savedState.canvasBackgroundColor || '#ffffff'
  );
  
  // Undo/Redo state
  const [history, setHistory] = useState(savedState.history);
  const [historyIndex, setHistoryIndex] = useState(savedState.historyIndex);
  const [copiedBlock, setCopiedBlock] = useState(null);

  // Helper function to find a block (including nested ones) - defined early for use in copyBlock
  const findBlock = useCallback((blockId) => {
    for (const block of blocks) {
      if (block.id === blockId) {
        return { block, parentId: null, column: null };
      }
      // Check left children
      if (block.leftChildren) {
        const found = block.leftChildren.find(child => child.id === blockId);
        if (found) {
          return { block: found, parentId: block.id, column: 'left' };
        }
      }
      // Check right children
      if (block.rightChildren) {
        const found = block.rightChildren.find(child => child.id === blockId);
        if (found) {
          return { block: found, parentId: block.id, column: 'right' };
        }
      }
    }
    return null;
  }, [blocks]);

  // Helper to save state to history
  const saveToHistory = useCallback((newBlocks) => {
    setHistory(prev => {
      const newHistory = prev.slice(0, historyIndex + 1);
      newHistory.push(JSON.parse(JSON.stringify(newBlocks)));
      return newHistory.slice(-50); // Keep last 50 states
    });
    setHistoryIndex(prev => Math.min(prev + 1, 49));
  }, [historyIndex]);

  // Undo function
  const undo = useCallback(() => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setBlocks(JSON.parse(JSON.stringify(history[newIndex])));
    }
  }, [history, historyIndex]);

  // Redo function
  const redo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setBlocks(JSON.parse(JSON.stringify(history[newIndex])));
    }
  }, [history, historyIndex]);

  // Copy block function
  const copyBlock = useCallback((blockId) => {
    const blockInfo = findBlock(blockId);
    if (blockInfo && blockInfo.block) {
      setCopiedBlock(JSON.parse(JSON.stringify(blockInfo.block)));
    }
  }, [findBlock]);

  // Paste block function
  const pasteBlock = useCallback((position = null) => {
    if (!copiedBlock) return;
    const newBlock = { ...copiedBlock, id: generateId() };
    if (position !== null) {
      setBlocks(prev => {
        const newBlocks = [...prev];
        newBlocks.splice(position, 0, newBlock);
        saveToHistory(newBlocks);
        return newBlocks;
      });
    } else {
      setBlocks(prev => {
        const newBlocks = [...prev, newBlock];
        saveToHistory(newBlocks);
        return newBlocks;
      });
    }
    setSelectedBlock(newBlock.id);
  }, [copiedBlock, saveToHistory]);

  // Auto-save to localStorage whenever blocks or canvas settings change
  useEffect(() => {
    try {
      const stateToSave = {
        blocks: blocks,
        history: history,
        historyIndex: historyIndex,
        canvasBackgroundColor: canvasBackgroundColor,
        savedAt: new Date().toISOString(),
      };
      localStorage.setItem('emailEditorState', JSON.stringify(stateToSave));
    } catch (error) {
      console.error('Error saving state:', error);
    }
  }, [blocks, history, historyIndex, canvasBackgroundColor]);

  const addBlock = useCallback((blockType, position = null) => {
    const newBlock = createBlock(blockType);
    if (position !== null) {
      setBlocks(prev => {
        const newBlocks = [...prev];
        newBlocks.splice(position, 0, newBlock);
        saveToHistory(newBlocks);
        return newBlocks;
      });
    } else {
      setBlocks(prev => {
        const newBlocks = [...prev, newBlock];
        saveToHistory(newBlocks);
        return newBlocks;
      });
    }
    setSelectedBlock(newBlock.id);
  }, [saveToHistory]);

  const updateBlock = useCallback((blockId, updates, parentId = null, column = null) => {
    if (parentId && column) {
      // Update nested block
      setBlocks(prev => {
        const newBlocks = prev.map(block => {
          if (block.id === parentId) {
            const childrenKey = column === 'left' ? 'leftChildren' : 'rightChildren';
            return {
              ...block,
              [childrenKey]: (block[childrenKey] || []).map(child =>
                child.id === blockId ? { ...child, ...updates } : child
              ),
            };
          }
          return block;
        });
        saveToHistory(newBlocks);
        return newBlocks;
      });
    } else {
      // Update top-level block
      setBlocks(prev => {
        const newBlocks = prev.map(block =>
          block.id === blockId ? { ...block, ...updates } : block
        );
        saveToHistory(newBlocks);
        return newBlocks;
      });
    }
  }, [saveToHistory]);

  const deleteBlock = useCallback((blockId, parentId = null, column = null) => {
    if (parentId && column) {
      // Delete from nested location
      setBlocks(prev => {
        const newBlocks = prev.map(block => {
          if (block.id === parentId) {
            const childrenKey = column === 'left' ? 'leftChildren' : 'rightChildren';
            return {
              ...block,
              [childrenKey]: (block[childrenKey] || []).filter(child => child.id !== blockId),
            };
          }
          return block;
        });
        saveToHistory(newBlocks);
        return newBlocks;
      });
    } else {
      // Delete from top level
      setBlocks(prev => {
        const newBlocks = prev.filter(block => block.id !== blockId);
        saveToHistory(newBlocks);
        return newBlocks;
      });
    }
    if (selectedBlock === blockId) {
      setSelectedBlock(null);
    }
  }, [selectedBlock, saveToHistory]);

  const moveBlock = useCallback((dragIndex, hoverIndex) => {
    setBlocks(prev => {
      const newBlocks = [...prev];
      const [removed] = newBlocks.splice(dragIndex, 1);
      newBlocks.splice(hoverIndex, 0, removed);
      saveToHistory(newBlocks);
      return newBlocks;
    });
  }, [saveToHistory]);

  const duplicateBlock = useCallback((blockId) => {
    setBlocks(prev => {
      const index = prev.findIndex(b => b.id === blockId);
      if (index === -1) return prev;
      const block = prev[index];
      const newBlock = { ...createBlock(block.type), ...block, id: generateId() };
      const newBlocks = [...prev];
      newBlocks.splice(index + 1, 0, newBlock);
      saveToHistory(newBlocks);
      return newBlocks;
    });
  }, [saveToHistory]);

  const addBlockToParent = useCallback((blockType, parentId, column = 'left') => {
    const newBlock = createBlock(blockType);
    setBlocks(prev => {
      const newBlocks = prev.map(block => {
        if (block.id === parentId) {
          const childrenKey = column === 'left' ? 'leftChildren' : 'rightChildren';
          return {
            ...block,
            [childrenKey]: [...(block[childrenKey] || []), newBlock],
          };
        }
        return block;
      });
      saveToHistory(newBlocks);
      return newBlocks;
    });
    setSelectedBlock(newBlock.id);
  }, [saveToHistory]);

  // Save template to localStorage
  const saveTemplate = useCallback((templateName) => {
    try {
      const templates = JSON.parse(localStorage.getItem('emailTemplates') || '[]');
      const newTemplate = {
        id: generateId(),
        name: templateName,
        blocks: JSON.parse(JSON.stringify(blocks)),
        createdAt: new Date().toISOString(),
      };
      templates.push(newTemplate);
      localStorage.setItem('emailTemplates', JSON.stringify(templates));
      return newTemplate;
    } catch (error) {
      console.error('Error saving template:', error);
      return null;
    }
  }, [blocks]);

  // Load template from localStorage
  const loadTemplate = useCallback((templateId) => {
    try {
      const templates = JSON.parse(localStorage.getItem('emailTemplates') || '[]');
      const template = templates.find(t => t.id === templateId);
      if (template) {
        setBlocks(JSON.parse(JSON.stringify(template.blocks)));
        setHistory([JSON.parse(JSON.stringify(template.blocks))]);
        setHistoryIndex(0);
        setSelectedBlock(null);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error loading template:', error);
      return false;
    }
  }, []);

  // Get all saved templates
  const getTemplates = useCallback(() => {
    try {
      return JSON.parse(localStorage.getItem('emailTemplates') || '[]');
    } catch (error) {
      console.error('Error getting templates:', error);
      return [];
    }
  }, []);

  // Delete template
  const deleteTemplate = useCallback((templateId) => {
    try {
      const templates = JSON.parse(localStorage.getItem('emailTemplates') || '[]');
      const filtered = templates.filter(t => t.id !== templateId);
      localStorage.setItem('emailTemplates', JSON.stringify(filtered));
      return true;
    } catch (error) {
      console.error('Error deleting template:', error);
      return false;
    }
  }, []);

  // Clear all blocks
  const clearCanvas = useCallback(() => {
    setBlocks([]);
    setHistory([[]]);
    setHistoryIndex(0);
    setSelectedBlock(null);
    // Clear saved state
    try {
      localStorage.removeItem('emailEditorState');
    } catch (error) {
      console.error('Error clearing saved state:', error);
    }
  }, []);

  // Multi-select functions
  const toggleBlockSelection = useCallback((blockId, isShiftKey = false) => {
    if (isShiftKey) {
      setSelectedBlocks(prev => {
        if (prev.includes(blockId)) {
          return prev.filter(id => id !== blockId);
        } else {
          return [...prev, blockId];
        }
      });
      setSelectedBlock(blockId);
    } else {
      setSelectedBlocks([blockId]);
      setSelectedBlock(blockId);
    }
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedBlocks([]);
    setSelectedBlock(null);
  }, []);

  const deleteSelectedBlocks = useCallback(() => {
    if (selectedBlocks.length > 0) {
      setBlocks(prev => {
        const newBlocks = prev.filter(block => !selectedBlocks.includes(block.id));
        saveToHistory(newBlocks);
        return newBlocks;
      });
      clearSelection();
    } else if (selectedBlock) {
      deleteBlock(selectedBlock);
    }
  }, [selectedBlocks, selectedBlock, deleteBlock, clearSelection, saveToHistory]);

  const duplicateSelectedBlocks = useCallback(() => {
    if (selectedBlocks.length > 0) {
      setBlocks(prev => {
        const newBlocks = [...prev];
        selectedBlocks.forEach(blockId => {
          const index = newBlocks.findIndex(b => b.id === blockId);
          if (index !== -1) {
            const block = newBlocks[index];
            const newBlock = { ...createBlock(block.type), ...block, id: generateId() };
            newBlocks.splice(index + 1, 0, newBlock);
          }
        });
        saveToHistory(newBlocks);
        return newBlocks;
      });
    } else if (selectedBlock) {
      duplicateBlock(selectedBlock);
    }
  }, [selectedBlocks, selectedBlock, duplicateBlock, saveToHistory]);

  const value = {
    blocks,
    selectedBlock,
    selectedBlocks,
    previewMode,
    setSelectedBlock,
    setPreviewMode,
    addBlock,
    updateBlock,
    deleteBlock,
    moveBlock,
    duplicateBlock,
    addBlockToParent,
    findBlock,
    undo,
    redo,
    canUndo: historyIndex > 0,
    canRedo: historyIndex < history.length - 1,
    copyBlock,
    pasteBlock,
    copiedBlock: copiedBlock !== null,
    saveTemplate,
    loadTemplate,
    getTemplates,
    deleteTemplate,
    clearCanvas,
    toggleBlockSelection,
    clearSelection,
    deleteSelectedBlocks,
    duplicateSelectedBlocks,
    canvasBackgroundColor,
    setCanvasBackgroundColor,
  };

  return <EditorContext.Provider value={value}>{children}</EditorContext.Provider>;
};

function createBlock(type) {
  const baseBlock = {
    id: generateId(),
    type,
  };

  switch (type) {
    case 'heading':
      return {
        ...baseBlock,
        content: 'Heading Text',
        tag: 'h1',
        fontSize: 32,
        fontFamily: 'Arial, sans-serif',
        color: '#000000',
        backgroundColor: 'transparent',
        fontWeight: 'bold',
        padding: { top: 20, right: 20, bottom: 10, left: 20 },
        textAlign: 'left',
      };
    case 'text':
      return {
        ...baseBlock,
        content: 'Click to edit text',
        fontSize: 16,
        fontFamily: 'Arial, sans-serif',
        color: '#000000',
        backgroundColor: 'transparent',
        padding: { top: 10, right: 20, bottom: 10, left: 20 },
        textAlign: 'left',
      };
    case 'image':
      return {
        ...baseBlock,
        src: 'https://via.placeholder.com/600x300',
        alt: 'Image',
        width: '100%',
        height: 'auto',
        link: '',
        padding: { top: 10, right: 20, bottom: 10, left: 20 },
      };
    case 'button':
      return {
        ...baseBlock,
        text: 'Click Here',
        link: '#',
        backgroundColor: '#007bff',
        color: '#ffffff',
        fontSize: 16,
        padding: { top: 12, right: 24, bottom: 12, left: 24 },
        borderRadius: 4,
        textAlign: 'center',
      };
    case 'list':
      return {
        ...baseBlock,
        listType: 'unordered',
        items: ['Item 1', 'Item 2', 'Item 3'],
        fontSize: 16,
        fontFamily: 'Arial, sans-serif',
        color: '#000000',
        padding: { top: 10, right: 20, bottom: 10, left: 20 },
      };
    case 'quote':
      return {
        ...baseBlock,
        content: 'This is a quote',
        fontSize: 18,
        fontFamily: 'Arial, sans-serif',
        color: '#333333',
        backgroundColor: '#f5f5f5',
        borderColor: '#007bff',
        padding: { top: 20, right: 20, bottom: 20, left: 20 },
      };
    case 'divider':
      return {
        ...baseBlock,
        color: '#e0e0e0',
        height: 1,
        padding: { top: 20, right: 20, bottom: 20, left: 20 },
      };
    case 'twoColumn':
      return {
        ...baseBlock,
        leftContent: 'Left Column Content',
        rightContent: 'Right Column Content',
        leftChildren: [],
        rightChildren: [],
        padding: { top: 20, right: 20, bottom: 20, left: 20 },
      };
    case 'social':
      return {
        ...baseBlock,
        links: [
          { platform: 'Facebook', url: 'https://facebook.com', icon: '📘' },
          { platform: 'Twitter', url: 'https://twitter.com', icon: '🐦' },
          { platform: 'Instagram', url: 'https://instagram.com', icon: '📷' },
          { platform: 'LinkedIn', url: 'https://linkedin.com', icon: '💼' },
        ],
        align: 'center',
        iconSize: 24,
        iconColor: '#333333',
        padding: { top: 20, right: 20, bottom: 20, left: 20 },
      };
    case 'header':
      return {
        ...baseBlock,
        content: 'Your Company Name',
        logo: '',
        logoAlt: 'Logo',
        logoWidth: '150px',
        logoHeight: 'auto',
        logoLink: '',
        logoMarginBottom: '10px',
        logoMarginRight: 15,
        fontSize: 16,
        fontFamily: 'Arial, sans-serif',
        color: '#333333',
        backgroundColor: '#f8f9fa',
        textAlign: 'center',
        fontWeight: 'normal',
        navigation: [],
        navAlign: 'center',
        navColor: '#333333',
        navFontSize: 14,
        navMarginTop: '15px',
        navUnderline: false,
        showDivider: true,
        dividerHeight: 1,
        dividerColor: '#e0e0e0',
        dividerMarginTop: 20,
        padding: { top: 20, right: 20, bottom: 20, left: 20 },
      };
    case 'footer':
      return {
        ...baseBlock,
        content: '© 2024 Your Company. All rights reserved.',
        fontSize: 12,
        fontFamily: 'Arial, sans-serif',
        color: '#666666',
        backgroundColor: '#f8f9fa',
        textAlign: 'center',
        unsubscribeText: 'Unsubscribe',
        padding: { top: 20, right: 20, bottom: 20, left: 20 },
      };
    case 'spacer':
      return {
        ...baseBlock,
        height: 20,
      };
    case 'html':
      return {
        ...baseBlock,
        html: '<p>Add your HTML code here</p>',
        fontSize: 14,
        fontFamily: 'Arial, sans-serif',
        padding: { top: 10, right: 20, bottom: 10, left: 20 },
      };
    case 'video':
      return {
        ...baseBlock,
        url: '',
        align: 'center',
        padding: { top: 20, right: 20, bottom: 20, left: 20 },
      };
    default:
      return baseBlock;
  }
}

function generateId() {
  return `block-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

