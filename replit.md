# JIGYASA - India's Modern Search Engine

## Overview

JIGYASA is a modern, futuristic search engine with a proud Indian identity. It combines cutting-edge technology with subtle cultural elements from India, featuring a full-stack TypeScript application with real-time search capabilities, news feeds, weather information, and trending topics. The application emphasizes a clean, modern UI with glassmorphism effects, neon accents, and a color palette inspired by the Indian tricolor (saffron, white, and green) blended with modern blue tones.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18+ with TypeScript for type-safe component development
- Vite as the build tool and development server for fast hot module replacement
- Wouter for lightweight client-side routing instead of React Router
- Path aliases configured for clean imports (`@/`, `@shared/`, `@assets/`)

**UI Component System**
- shadcn/ui component library with Radix UI primitives for accessible, unstyled components
- TailwindCSS for utility-first styling with custom design tokens
- Custom theming system supporting light/dark modes with CSS variables
- Design system based on "New York" style variant from shadcn/ui

**State Management & Data Fetching**
- TanStack Query (React Query) for server state management, caching, and API calls
- Custom query client with credential-based requests and configurable 401 handling
- Context API for theme management (light/dark mode toggle)
- Local component state for UI interactions (search input, voice recognition, etc.)

**Key Features**
- Voice search using Web Speech API (browser-native)
- Geolocation-based weather widget using browser Geolocation API
- Auto-scrolling news feed with pause-on-hover
- Search suggestions with debounced API calls
- Responsive design for mobile, tablet, and desktop

### Backend Architecture

**Runtime & Framework**
- Node.js (18+) with Express.js for HTTP server
- TypeScript for type safety across the entire backend
- ESM (ES Modules) as the module system

**API Design**
- RESTful API endpoints following `/api/*` convention
- Rate limiting middleware (100 requests per 15 minutes per IP)
- CORS enabled for cross-origin requests
- Input validation using express-validator
- Structured JSON responses with consistent error handling

**Core API Endpoints**
- `GET /api/search?q={query}` - Search results from DuckDuckGo and Wikipedia
- `GET /api/news` - Curated news feed items
- `GET /api/weather?lat={lat}&lon={lon}` - Weather data based on coordinates
- `GET /api/trending` - Trending topics in India
- `GET /api/suggest?q={query}` - Search suggestions/autocomplete

**Development vs Production**
- Development mode: Vite middleware integrated with Express for HMR
- Production mode: Static file serving from pre-built `dist/public` directory
- Separate entry points (`index-dev.ts` vs `index-prod.ts`)

### Data Storage Solutions

**Current Implementation**
- In-memory storage using Map-based data structures (`MemStorage` class)
- Stores search logs (query, result count, timestamp, IP)
- Stores user preferences (theme, language, etc.)
- No persistent database currently implemented

**Database Configuration (Prepared but Unused)**
- Drizzle ORM configured for PostgreSQL integration
- Schema file located at `shared/schema.ts`
- Configuration points to Neon Database (serverless Postgres)
- Migration setup ready but no active database connection in current codebase

**Data Models**
- Zod schemas for runtime validation and TypeScript type inference
- Shared schemas between frontend and backend via `@shared/schema`
- Models include: SearchResult, NewsItem, WeatherData, TrendingTopic, SearchLog, UserPreference

### External Dependencies

**Third-Party APIs**
- **DuckDuckGo Instant Answer API** - Primary search results provider
- **Wikipedia API** - Additional search context and information
- **OpenWeatherMap** (or similar) - Weather data based on coordinates (API integration prepared)
- **Web Speech API** - Browser-native voice recognition (client-side)
- **Geolocation API** - Browser-native location detection (client-side)

**Database & ORM**
- **Neon Database** (@neondatabase/serverless) - Serverless PostgreSQL provider
- **Drizzle ORM** - Type-safe database toolkit for schema and queries
- **connect-pg-simple** - PostgreSQL session store for Express

**UI Libraries**
- **Radix UI** - Comprehensive collection of accessible UI primitives (20+ components)
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library
- **React Icons** - Additional icon sets (social media icons)
- **class-variance-authority** - Type-safe variant styling
- **cmdk** - Command palette component

**Development Tools**
- **Replit-specific plugins** - Cartographer, dev banner, runtime error overlay
- **esbuild** - Fast JavaScript bundler for production builds
- **tsx** - TypeScript execution for development server

**Key Configuration Decisions**
- Environment variables stored in `.env` (DATABASE_URL expected but optional)
- No authentication/authorization currently implemented (JWT infrastructure prepared)
- Session management configured but not actively used
- Rate limiting protects API endpoints from abuse