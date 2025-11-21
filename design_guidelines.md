# JIGYASA Search Engine Design Guidelines

## Design Philosophy
Modern, futuristic search engine with proud Indian identity. Blend cutting-edge tech aesthetics with subtle cultural elements from India.

## Visual Style
- **Modern Minimal UI** with futuristic neon accents
- **Color Palette**: Blue + Saffron subtle blend with neon accents, tricolor elements
- **Effects**: Glassmorphism, blur effects, subtle glow
- **Shapes**: Rounded cards, smooth transitions
- **Cultural Touch**: Indian motifs, tricolor underlines, India-inspired typography

## Layout Architecture

### 1. Hero/Central Search Section
- **Large centered search bar** as primary focal point
- Logo "JIGYASA" above search with India-inspired typography treatment
- Search bar features:
  - Voice search button (mic icon) on right
  - Image search icon
  - Animated search button
  - Dropdown suggestions below
- Generous spacing around search area (hero-like prominence)

### 2. Top Navigation Bar
- **Left**: Logo/branding
- **Center/Right**: Home | News | Weather | About links
- **Far Right**: Dark mode toggle with smooth animation
- Sticky/fixed positioning
- Glassmorphism background treatment

### 3. Weather Widget
- **Position**: Top right corner (or appropriate prominent position)
- **Style**: Small glassmorphic card
- **Content**: Temperature, city name, weather icon
- Auto-detects location via Geolocation API
- Subtle animations on data update

### 4. News Feed Section
- **Layout**: Horizontally scrolling cards (Microsoft Edge/Flipboard style)
- **Card Structure**:
  - Featured image at top
  - Bold headline
  - Short description text
  - Category badge (optional)
- **Interaction**: Auto-scroll with pause on hover
- **Spacing**: Comfortable gaps between cards
- Card design: Rounded corners, subtle shadows, glassmorphism

### 5. Footer
- **Centerpiece**: "Made in India 🇮🇳" with tricolor underline effect
- Copyright information
- Social media icons
- Clean, organized layout

## Typography
- **Logo**: India-inspired display font (bold, tech-forward)
- **Headings**: Modern sans-serif, clean and readable
- **Body**: Sans-serif optimized for screen reading
- Clear hierarchy between search, headings, and body text

## Component Specifications

### Search Bar
- Large, prominent size (similar to Google)
- Rounded corners (full pill shape or slightly rounded)
- Subtle shadow or glow effect
- Smooth focus state with animation
- Icon placement: mic (right), image search (right), search button (right)

### Cards (News)
- Aspect ratio: 16:9 or 4:3 for images
- Rounded corners (12-16px)
- Hover state: Slight elevation increase, glow enhancement
- Image fills top portion, text content in bottom section
- Glassmorphism background for text area

### Buttons
- Rounded style consistent with overall design
- Primary: Saffron or blue accent
- Secondary: Outlined or ghost style
- Hover: Glow effect, slight scale

## Interactions & Animations
- **Search Bar**: Smooth focus expansion, suggestion dropdown slide-in
- **Dark Mode Toggle**: Smooth theme transition (avoid jarring flashes)
- **News Cards**: Auto-scroll with easing, pause on hover
- **Voice Search**: Pulse animation during listening
- **Weather**: Subtle fade-in on data load
- Keep animations smooth but minimal (200-300ms transitions)

## Responsive Behavior

### Desktop (>1024px)
- Search bar: 600-700px width, centered
- News: Horizontal scroll, 3-4 visible cards
- Weather: Top right positioned card
- Full navigation visible

### Tablet (768-1024px)
- Search bar: 80% width
- News: 2-3 visible cards
- Weather: Smaller, repositioned if needed
- Navigation: Potentially collapsed hamburger

### Mobile (<768px)
- Search bar: 90% width, centered
- Logo and search stack vertically
- News: Vertical scrolling or single card swipe
- Weather: Smaller card, repositioned below search
- Navigation: Hamburger menu
- Icons may stack or reduce in size

## Indian Cultural Elements
- **Tricolor Accent**: Saffron, white, green in footer or subtle dividers
- **Motifs**: Subtle geometric patterns inspired by Indian textiles (background patterns, very subtle)
- **Typography**: Font choice that feels Indian but modern (consider fonts with slight curves or warmth)
- **Icons**: Where appropriate, use icons with slight Indian flair
- **Color Temperature**: Warm palette (saffron, warm blues) vs cold corporate blues

## Images
- **Hero Section**: No large background hero image - keep focus on search functionality (Google-like approach)
- **News Cards**: Each card requires a featured image (placeholder or API-sourced)
- **Weather Widget**: Weather condition icon (sunny, cloudy, rainy, etc.)
- **Logo Area**: JIGYASA logo/wordmark

## Dark Mode
- Smooth transition between themes
- Dark mode: Deep navy or charcoal backgrounds, neon accents more pronounced
- Light mode: Clean white/very light gray, softer accents
- Persist user preference in localStorage
- Toggle should be visually prominent and satisfying to interact with