import React, { useState } from 'react';
import './ColorPicker.css';

const COLOR_PRESETS = [
  // Primary colors
  '#007bff', '#28a745', '#dc3545', '#ffc107', '#17a2b8',
  // Grays
  '#000000', '#333333', '#666666', '#999999', '#cccccc', '#ffffff',
  // Blues
  '#0056b3', '#004085', '#0066cc', '#3399ff', '#66b3ff',
  // Greens
  '#1e7e34', '#155724', '#28a745', '#5cb85c', '#90ee90',
  // Reds
  '#c82333', '#bd2130', '#dc3545', '#e4606d', '#f5c6cb',
  // Oranges/Yellows
  '#e0a800', '#ffc107', '#ffd700', '#ffa500', '#ff8c00',
  // Purples
  '#6f42c1', '#5a32a3', '#7c3aed', '#a78bfa', '#c4b5fd',
  // Pinks
  '#e83e8c', '#d63384', '#f06292', '#f48fb1', '#f8bbd0',
];

export default function ColorPicker({ value, onChange, label }) {
  const [showPresets, setShowPresets] = useState(false);

  return (
    <div className="color-picker-group">
      <label>{label}</label>
      <div className="color-picker-container">
        <div className="color-input-wrapper">
          <input
            type="color"
            value={value || '#000000'}
            onChange={(e) => onChange(e.target.value)}
            className="color-input"
          />
          <input
            type="text"
            value={value || '#000000'}
            onChange={(e) => {
              if (/^#[0-9A-Fa-f]{6}$/.test(e.target.value)) {
                onChange(e.target.value);
              }
            }}
            className="color-hex-input"
            placeholder="#000000"
            maxLength={7}
          />
        </div>
        <button
          type="button"
          onClick={() => setShowPresets(!showPresets)}
          className="presets-toggle-btn"
          title="Show color presets"
        >
          🎨
        </button>
      </div>
      {showPresets && (
        <div className="color-presets">
          {COLOR_PRESETS.map((color) => (
            <button
              key={color}
              type="button"
              className="color-preset"
              style={{ backgroundColor: color }}
              onClick={() => {
                onChange(color);
                setShowPresets(false);
              }}
              title={color}
            />
          ))}
        </div>
      )}
    </div>
  );
}

