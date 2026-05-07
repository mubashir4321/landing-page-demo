# Premier Estates - Landing Page Documentation

## Overview
A modern, responsive landing page built with Next.js 16, designed for showcasing residential property listings with an aspirational yet trustworthy aesthetic.

---

## Tech Stack

### Core Framework
- **Next.js 16.2.5** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type-safe development

### Styling
- **Tailwind CSS 4** - Utility-first CSS framework
- **Custom CSS** - Animations and specialized effects in `globals.css`

### Libraries & Dependencies
- **Framer Motion** - Smooth animations and transitions
- **Lucide React** - Modern, customizable icon library

---

## Project Structure

```
landing page/
├── app/
│   ├── components/
│   │   ├── Navbar.tsx              # Fixed navigation with mobile menu
│   │   ├── HeroSection.tsx         # Full-width hero with search
│   │   ├── FeaturedListings.tsx    # Property carousel/grid
│   │   ├── PropertyCard.tsx        # Individual property cards
│   │   ├── AboutSection.tsx        # About/features section
│   │   ├── ContactSection.tsx      # Contact form & info
│   │   └── Footer.tsx              # Footer with newsletter
│   ├── globals.css                 # Global styles & animations
│   ├── layout.tsx                  # Root layout with metadata
│   └── page.tsx                    # Main landing page
├── public/                         # Static assets
└── package.json                    # Dependencies
```

---

## Component Documentation

### 1. Navbar Component
**File:** `app/components/Navbar.tsx`

**Features:**
- Fixed position with scroll-aware background transition
- Transparent on hero, white background on scroll
- Responsive mobile menu with smooth animations
- Smooth scroll to sections

**Customization:**
- Logo text: Line 47
- Navigation links: Array on lines 20-25
- Brand colors: Update in `globals.css` CSS variables

---

### 2. HeroSection Component
**File:** `app/components/HeroSection.tsx`

**Features:**
- Full-viewport height with striking background image
- Animated headline and subtitle
- Integrated property search bar with filters
- Statistics showcase
- Scroll indicator animation

**Image Requirements:**
- Hero background: 1920x1080px minimum, optimized JPG/WebP
- Recommended aspect ratio: 16:9
- Current: Uses Unsplash URL (replace with your image)

**Customization:**
- Background image: Line 14
- Statistics data: Lines 89-94
- Search filter options: Lines 58-77

---

### 3. FeaturedListings Component
**File:** `app/components/FeaturedListings.tsx`

**Features:**
- Responsive grid layout (1/2/3 columns)
- Pagination with smooth transitions
- Animated section headers
- "View All" CTA button

**Data Structure:**
```typescript
{
  id: number,
  title: string,
  location: string,
  price: string,
  beds: number,
  baths: number,
  sqft: number,
  image: string,
  tag?: string  // Optional: 'Featured', 'New Listing', 'Premium'
}
```

**Customization:**
- Property data: Lines 8-67 (replace with your listings)
- Items per page: Line 71
- Section title: Line 92

---

### 4. PropertyCard Component
**File:** `app/components/PropertyCard.tsx`

**Features:**
- Elegant hover effects with overlay
- Image zoom on hover
- Key details reveal (beds, baths, sqft)
- Favorite button
- Tag badges for special listings
- Scroll-triggered entrance animations

**Image Requirements:**
- Property images: 800x600px minimum
- Aspect ratio: 4:3 recommended
- Format: WebP or optimized JPG
- Current: Uses Unsplash URLs (replace with your photos)

**Hover Behavior:**
- Card lifts 8px with enhanced shadow
- Image scales to 105%
- Overlay appears with "View Details" button

---

### 5. AboutSection Component
**File:** `app/components/AboutSection.tsx`

**Features:**
- Two-column layout (image + content)
- Floating statistics card
- Feature grid with icons
- Scroll-triggered animations

**Image Requirements:**
- About section image: 800x1200px
- Aspect ratio: 2:3 recommended

**Customization:**
- Features array: Lines 6-27
- Floating stat: Lines 56-60
- Main content: Lines 69-77

---

### 6. ContactSection Component
**File:** `app/components/ContactSection.tsx`

**Features:**
- Contact form with validation-ready fields
- Contact information cards
- Map placeholder
- Responsive two-column layout

**Form Fields:**
- First Name, Last Name
- Email, Phone
- Message (textarea)

**Customization:**
- Contact details: Lines 119-157
- Map image: Line 162
- Form submission: Add your API endpoint

---

### 7. Footer Component
**File:** `app/components/Footer.tsx`

**Features:**
- Four-column responsive layout
- Social media links
- Newsletter subscription form
- Quick links and services
- Copyright with dynamic year

**Customization:**
- Social links: Lines 50-79
- Footer columns: Lines 15-145
- Newsletter form: Add your email service integration

---

## Color Palette

Defined in `app/globals.css`:

```css
--background: #ffffff;        /* White background */
--foreground: #0f172a;        /* Dark slate text */
--primary: #1e3a8a;           /* Deep blue (brand) */
--primary-light: #3b82f6;     /* Bright blue (accents) */
--accent: #f59e0b;            /* Amber (CTAs, highlights) */
--gray-50: #f8fafc;           /* Light backgrounds */
--gray-100: #f1f5f9;
--gray-200: #e2e8f0;
--gray-600: #475569;          /* Secondary text */
--gray-800: #1e293b;          /* Headings */
```

**To Update Brand Colors:**
1. Open `app/globals.css`
2. Modify the CSS variables in `:root`
3. Changes apply globally

---

## Typography

**Font:** Geist Sans (loaded via Next.js font optimization)

**Hierarchy:**
- H1 (Hero): 5xl-7xl (responsive), bold
- H2 (Sections): 4xl-5xl, bold
- H3 (Cards): xl, bold
- Body: base, regular
- Small: sm, regular

---

## Image Optimization Guidelines

### Recommended Sizes

| Use Case | Dimensions | Format | Max Size |
|----------|-----------|--------|----------|
| Hero Background | 1920x1080px | WebP/JPG | < 300KB |
| Property Cards | 800x600px | WebP/JPG | < 150KB |
| About Section | 800x1200px | WebP/JPG | < 200KB |
| Map/Location | 800x400px | WebP/JPG | < 100KB |

### Optimization Tips
1. Use WebP format for better compression
2. Compress images using tools like TinyPNG or ImageOptim
3. Use `loading="lazy"` for below-fold images (already implemented)
4. Use `fetchPriority="high"` for hero image (already implemented)
5. Consider using Next.js `<Image>` component for automatic optimization

### Replacing Placeholder Images
Current images use Unsplash URLs. To use your own:
1. Add images to `public/images/` folder
2. Update `src` properties in components
3. Example: `src="/images/property-1.jpg"`

---

## Performance Optimizations

### Core Web Vitals (Target: All Green)

**LCP (Largest Contentful Paint):**
- Hero image optimized with `fetchPriority="high"`
- Critical CSS inlined
- Font loading optimized

**FID/INP (Interaction to Next Paint):**
- Minimal JavaScript execution
- Efficient event handlers
- Debounced scroll listeners

**CLS (Cumulative Layout Shift):**
- Fixed image dimensions prevent layout shifts
- Font display swap prevents FOIT
- Reserved space for dynamic content

**Additional Optimizations:**
- ✅ Semantic HTML5 markup
- ✅ Lazy loading for below-fold images
- ✅ CSS animations use GPU-accelerated properties
- ✅ Minimal bundle size with tree shaking
- ✅ Responsive images with proper sizing

---

## Animations

### Library: Framer Motion

**Animation Types Used:**
1. **Entrance Animations:** Fade-in-up on scroll
2. **Hover Effects:** Card lifts, image zooms
3. **Smooth Scroll:** Native CSS `scroll-behavior: smooth`
4. **Navbar Transition:** Background change on scroll
5. **Staggered Animations:** Property cards appear sequentially

### Custom CSS Animations
Defined in `globals.css`:
- `fadeInUp` - Section entrance
- `fadeIn` - Simple fade
- Scroll indicator bounce
- Property card hover states

---

## Responsive Breakpoints

Built with mobile-first approach:

```
sm: 640px    - Large phones
md: 768px    - Tablets
lg: 1024px   - Laptops
xl: 1280px   - Desktops
```

**Responsive Features:**
- ✅ Mobile menu with hamburger icon
- ✅ Grid columns: 1 → 2 → 3 based on screen size
- ✅ Typography scales responsively
- ✅ Touch-friendly buttons and interactions
- ✅ Optimized spacing for all devices

---

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile Safari/Chrome (iOS/Android)

---

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

---

## Deployment

### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

### Other Platforms
The project can be deployed to any platform supporting Next.js:
- Netlify
- AWS Amplify
- DigitalOcean App Platform
- Railway

### Static Export (Optional)
If you need static HTML/CSS/JS:
1. Update `next.config.ts`:
```typescript
const nextConfig = {
  output: 'export',
};
```
2. Run `npm run build`
3. Deploy the `out/` folder anywhere

---

## Customization Checklist

### Brand Identity
- [ ] Update logo/brand name in Navbar and Footer
- [ ] Replace color palette in `globals.css`
- [ ] Add your actual property photos
- [ ] Update contact information
- [ ] Replace social media links

### Content
- [ ] Update hero section statistics
- [ ] Add real property listings data
- [ ] Customize about section features
- [ ] Update office location and map
- [ ] Modify search filter options

### Functionality
- [ ] Connect contact form to your email/CRM
- [ ] Add newsletter subscription integration
- [ ] Implement property detail pages
- [ ] Add advanced search functionality
- [ ] Connect to your MLS/property database

---

## Accessibility Features

- ✅ Semantic HTML structure
- ✅ ARIA labels on interactive elements
- ✅ Keyboard navigation support
- ✅ Sufficient color contrast ratios
- ✅ Alt text on all images
- ✅ Focus states on buttons and links
- ✅ Screen reader friendly

---

## SEO Features

- ✅ Meta title and description
- ✅ Open Graph tags
- ✅ Semantic heading hierarchy
- ✅ Clean URL structure
- ✅ Fast page load times
- ✅ Mobile-friendly design
- ✅ Structured data ready (can be added)

---

## Support & Maintenance

### Regular Updates
- Keep dependencies updated: `npm update`
- Monitor Next.js releases for security patches
- Test on new browser versions periodically

### Adding New Properties
1. Open `app/components/FeaturedListings.tsx`
2. Add new property object to the `properties` array
3. Pagination will automatically adjust

### Changing Sections Order
Edit `app/page.tsx` and reorder the component imports/usage.

---

## License

This project is created for your use. Modify and customize as needed.

---

## Next Steps

1. Replace placeholder images with your property photos
2. Update brand colors to match your palette
3. Add your actual property listings
4. Connect forms to your backend/CRM
5. Deploy to your preferred hosting platform
6. Set up analytics (Google Analytics, etc.)
7. Add Google Maps embed for office location
8. Implement property detail pages
9. Add advanced filtering and search
10. Set up automated listing imports

---

**Built with ❤️ using Next.js, Tailwind CSS, and Framer Motion**
