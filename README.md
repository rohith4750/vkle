# React TypeScript App with Ant Design

A modern React application built with TypeScript and Ant Design components, featuring a responsive layout with sidebar navigation.

## Features

- ⚛️ React 18 with TypeScript
- 🎨 Ant Design UI components
- 📱 Responsive design
- 🗂️ Modular component structure
- 🎯 Collapsible sidebar navigation
- 📊 Dashboard with statistics and tables
- 🎨 Modern UI with clean styling

## Project Structure

```
src/
├── components/
│   ├── Header/
│   │   └── Header.tsx          # Top navigation header
│   ├── Sidebar/
│   │   └── Sidebar.tsx         # Side navigation menu
│   └── ContentArea/
│       └── ContentArea.tsx     # Main content area with dashboard
├── App.tsx                     # Main app component
├── App.css                     # App-specific styles
├── index.tsx                   # App entry point
└── index.css                   # Global styles
```

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (one-way operation)

## Components Overview

### Header Component
- Toggle button for sidebar collapse/expand
- User avatar with dropdown menu
- Clean, modern design

### Sidebar Component
- Collapsible navigation menu
- Multiple menu items with icons
- Dark theme styling

### Content Area Component
- Dashboard with statistics cards
- Progress indicators
- Data tables
- Activity feed

## Customization

The app uses Ant Design's theming system. You can customize colors, fonts, and other design tokens by modifying the `ConfigProvider` in `src/index.tsx`.

## Technologies Used

- React 18
- TypeScript
- Ant Design 5.x
- React Scripts
- CSS3

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
