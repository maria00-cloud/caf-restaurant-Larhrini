# Café Restaurant Larhrini - Bakery Website Specification

## 1. Concept & Vision

A warm, inviting digital presence for Larhrini Bakery that blends traditional Moroccan hospitality with modern sophistication. The website should evoke the sensory experience of walking into a sunlit Marrakech café — warm terracotta tones, intricate zellige patterns, the aroma of fresh bread and traditional tagines. Professional yet approachable, authentic yet refined.

## 2. Design Language

### Aesthetic Direction
Inspired by Moroccan riads and artisan bakeries — warm earth tones, geometric tile patterns, elegant typography with Arabic influences. A balance between heritage craftsmanship and contemporary minimalism.

### Color Palette
- **Primary:** `#C4A77D` (Golden Sand)
- **Secondary:** `#8B4513` (Warm Brown/Terracotta)
- **Accent:** `#D4A574` (Soft Copper)
- **Background:** `#FDF8F3` (Warm Cream)
- **Dark Background:** `#2C1810` (Deep Espresso)
- **Text Primary:** `#3D2914` (Dark Brown)
- **Text Light:** `#F5EDE4` (Cream White)
- **Success/Accent:** `#E8B86D` (Honey Gold)

### Typography
- **Headings:** 'Playfair Display', serif — elegant, classic
- **Body:** 'Inter', sans-serif — clean, readable
- **Accent/Arabic feel:** 'Cormorant Garamond', serif — refined flourishes

### Spatial System
- Base unit: 8px
- Section padding: 80px vertical (desktop), 48px (mobile)
- Content max-width: 1200px
- Card border-radius: 16px
- Generous whitespace to let content breathe

### Motion Philosophy
- Subtle fade-in on scroll (opacity 0→1, 600ms ease-out)
- Hover lifts on cards (translateY -4px, 300ms)
- Smooth parallax on hero (subtle, 0.3 factor)
- Button hover: background color shift with 250ms transition
- Image hover: subtle scale (1.02) with 400ms ease

### Visual Assets
- Decorative Moroccan geometric SVG patterns for section dividers
- High-quality food photography aesthetic (warm, natural lighting)
- Custom SVG icons with consistent 24px size, 2px stroke
- Gradient overlays on images for text readability

## 3. Layout & Structure

### Page Structure
1. **Navigation** — Fixed, transparent on hero, solid on scroll
2. **Hero Section** — Full viewport, background image with overlay, centered headline
3. **About Preview** — Split layout, image + text
4. **Menu Highlights** — 3-column card grid with hover effects
5. **Traditional Craft** — Alternating image/text sections
6. **Testimonials** — Carousel with star ratings
7. **Location & Hours** — Map placeholder, contact info, hours
8. **Footer** — Social links, quick navigation, copyright

### Responsive Strategy
- Desktop: Full layouts, generous spacing
- Tablet (768px): 2-column grids, adjusted spacing
- Mobile (480px): Single column, stacked layouts, hamburger menu

## 4. Features & Interactions

### Core Features
- **Smooth scroll navigation** — Click nav links to smooth scroll to sections
- **Menu category filtering** — Filter menu items by category (Bakery, Tagines, Drinks, Desserts)
- **Testimonial display** — Auto-rotating carousel with manual controls
- **Mobile menu** — Slide-in drawer from right
- **Interactive hover states** — All clickable elements have clear hover feedback

### Reservation System
- **Booking modal** — Opens from nav, hero, menu, contact section, and floating button
- **Form fields:** Name, phone, date (min = today), time slot (07:00–22:00), party size chips (1–10+), optional notes
- **Validation:** Required name, phone (min 8 digits), date — inline error messages
- **Confirmation step:** Summary card of booking details + one-tap send via WhatsApp or direct call
- **Escape key + backdrop click** close the modal; body scroll locked while open

### Contact Channels (single source: `src/contact.ts`)
- **Phone:** 📞 06 96 35 09 41 → `tel:+212696350941`
- **WhatsApp:** `wa.me/212696350941` with prefilled booking message
- **Email:** contact@larhrini.ma → `mailto:`
- **Address:** HX5C+5G2, P2009, Marrakech → Google Maps directions link

### Persistent CTAs
- **Floating call pill** — Bottom-right, always visible, pulsing ring animation, shows phone number
- **Floating "Book a Table"** — Desktop only, sits above the call pill
- Footer has extra bottom padding so floating buttons never overlap content

### Interaction Details
- **Nav links:** Underline grows from center on hover
- **Menu cards:** Lift + shadow increase on hover, image subtle zoom
- **Buttons:** Background darkens 10%, slight scale (1.02)
- **Testimonial dots:** Fill transition on active state
- **Scroll indicator:** Bouncing arrow animation on hero

### Edge Cases
- Menu filter with no results: Show "Coming soon" message
- Testimonial with long text: Truncate with "..." after 200 chars
- Images: Loading placeholder with skeleton animation

## 5. Component Inventory

### Navigation
- States: Transparent (on hero), Solid (scrolled), Mobile (hamburger)
- Logo on left, nav links center/right, CTA button

### Hero Section
- Full viewport background image
- Gradient overlay (bottom to top)
- Centered text: tagline, headline, CTA button
- Scroll indicator at bottom

### Menu Card
- Image top (16:10 ratio)
- Category tag (pill badge)
- Title, description, price
- States: Default, Hover (lifted), Loading (skeleton)

### Testimonial Card
- Quote icon
- Review text
- Author name, rating stars
- Review source/date

### Button
- Primary: Filled background, light text
- Secondary: Bordered, transparent background
- States: Default, Hover, Active, Disabled

### Section Divider
- Moroccan-inspired geometric pattern
- Subtle, decorative

## 6. Technical Approach

- **Framework:** React 18 with TypeScript
- **Styling:** Tailwind CSS with custom color configuration
- **Build:** Vite
- **State:** React useState for menu filtering, mobile menu toggle
- **Scroll:** Intersection Observer for scroll animations
- **No external dependencies** beyond React/Tailwind
- **Single page application** with smooth scroll navigation
