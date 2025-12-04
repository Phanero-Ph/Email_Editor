# Drag & Drop Email Editor

A powerful drag-and-drop email editor similar to Mailtrap's editor, built with React and react-dnd.

## Features

- 🎨 **Drag & Drop Interface** - Intuitively drag components from the sidebar onto the canvas
- 📝 **Rich Component Library** - Text, Image, Button, Divider, and Spacer blocks
- ⚙️ **Properties Panel** - Edit component properties in real-time
- 👁️ **Live Preview** - Preview your email before exporting
- 📤 **HTML Export** - Export email-compatible HTML with inline CSS
- 📱 **Email-Compatible** - Generates table-based layouts for maximum email client compatibility

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The application will open at `http://localhost:3000`

### Build

```bash
npm run build
```

## Usage

1. **Add Components**: Drag components from the left sidebar onto the canvas
2. **Edit Properties**: Click on a component to select it and edit its properties in the right panel
3. **Reorder Blocks**: Drag blocks within the canvas to reorder them
4. **Preview**: Click the "Preview" button in the header to see your email
5. **Export**: In preview mode, click "Copy HTML" or "Download" to get your email template

## Component Types

- **Text Block**: Add and style text content
- **Image Block**: Insert images with optional links
- **Button Block**: Create call-to-action buttons
- **Divider Block**: Add horizontal dividers
- **Spacer Block**: Add vertical spacing

## Tech Stack

- React 18
- react-dnd (Drag and Drop)
- Vite (Build Tool)
- React Icons

## Project Structure

```
src/
├── components/
│   ├── Sidebar/          # Component library
│   ├── Canvas/           # Email canvas and blocks
│   ├── PropertiesPanel/  # Properties editor
│   └── Preview/          # Preview and export
├── blocks/               # Email block components
├── store/                # State management
├── utils/                # HTML generation utilities
└── App.jsx               # Main application
```

## License

MIT

