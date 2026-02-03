
# ELANK STUDIO | Olfactory Engineering Portal

## Overview

ELANK STUDIO is a sophisticated perfume formulation and visualization web application built with React and TypeScript. The portal allows users to explore fragrance ingredients through an interactive D3.js radial chart and create perfume recipes based on seasonal and skin type parameters.

The application serves as a "luxury olfactory engineering portal" with Vietnamese language support, providing tools for calculating ingredient proportions, estimating fragrance performance metrics (longevity and sillage), and visualizing scent compositions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite 6.2 for fast development and production builds
- **Styling**: Tailwind CSS (loaded via CDN) combined with custom CSS variables for theming
- **Visualization**: D3.js v7 for the interactive radial ingredient chart
- **Icons**: Lucide React for UI icons
- **Fonts**: Google Fonts (Inter, Space Grotesk)

### Component Structure
The application follows a modular component architecture:
- `App.tsx` - Main application container with state management and business logic
- `components/AuthOverlay.tsx` - Access code authentication gate
- `components/Sidebar.tsx` - Control panel for seasons, skin types, and recipe management
- `components/D3Chart.tsx` - Interactive radial visualization of fragrance ingredients
- `components/GlobalStyles.tsx` - CSS-in-JS global styles with theming variables
- `types/index.ts` - TypeScript type definitions

### State Management
- Local React state using `useState` and `useEffect` hooks
- State lifted to App.tsx for cross-component coordination
- `localStorage` used for persisting cart and order data.

### Data Model
The core data types include:
- `NodeData`: Fragrance ingredients with properties (id, name, layer, season, longevity, sillage)
- `Recipe`: Combinations of ingredients with seasonal associations
- `Ingredient`: Calculated recipe components with percentages and weights
- `Season`/`SkinType`: Enum-like types for user preferences

### Business Logic
- Perfume concentration calculations based on skin type and ingredient layers
- Performance metrics estimation (longevity and projection distance)
- Ingredient weight distribution using pyramid ratios (Top: 2, Mid: 3, Base: 5)

## External Dependencies

### Third-Party Libraries
- **D3.js**: Data visualization for the radial ingredient chart
- **Lucide React**: Icon components throughout the UI
- **Tailwind CSS**: Utility-first CSS framework (CDN-loaded)

### Development Tools
- **Vite**: Development server on port 5000, configured for hot module replacement
- **TypeScript**: Strict type checking with ES2022 target
- **Path Aliases**: `@/*` maps to project root for clean imports

### Environment Configuration
- Server configured for `0.0.0.0` host binding with `allowedHosts: true` for Replit compatibility
