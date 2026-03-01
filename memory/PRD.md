# Aurelius Prime Construction - PRD

## Original Problem Statement
Build a modern, premium company profile website for a construction contractor company with:
- Premium corporate aesthetic (Navy Blue + Muted Gold)
- Light/Dark mode with localStorage persistence
- Sections: Hero, About, Services, Featured Projects, Why Choose Us, Testimonials, Contact, Footer
- Contact form with email sending capability
- Mobile-first responsive design
- WCAG AA accessibility compliance

## User Personas
1. **Enterprise Decision Makers** - CEOs, CFOs, Procurement Directors seeking large-scale construction partners
2. **Government Officials** - Public works project managers evaluating contractor capabilities
3. **Corporate Facility Managers** - Managing commercial property development/renovation

## Core Requirements (Static)
- Professional corporate website reflecting trust and scale
- Navy blue (#021024) primary + Muted gold (#C5A059) accent colors
- Functional theme toggle (light/dark) with persistence
- Contact form with validation and submission
- Premium stock imagery (construction/architecture)
- Responsive design (mobile-first)

## What's Been Implemented (March 1, 2026)

### Frontend Components
- ✅ ThemeProvider with localStorage persistence
- ✅ Glassmorphism Navbar with smooth scroll navigation
- ✅ Hero Section with dramatic typography and CTAs
- ✅ About Section with split layout and overlapping stats card
- ✅ Services Section (4 cards with icons and hover effects)
- ✅ Featured Projects (Bento grid with modal details)
- ✅ Why Choose Us (6 advantage cards)
- ✅ Testimonials Carousel (Shadcn Carousel)
- ✅ Contact Section (form + map + contact info)
- ✅ Professional Footer

### Backend
- ✅ FastAPI server with /api prefix
- ✅ Contact form endpoint (/api/contact) - **MOCKED** (stores in MongoDB, no actual email)
- ✅ MongoDB integration for storing submissions
- ✅ Input validation with Pydantic

### Design System
- ✅ Chivo (headings) + Manrope (body) typography
- ✅ Custom Tailwind config with navy/gold colors
- ✅ CSS animations (fade-in, scale)
- ✅ Dark mode support throughout

## Prioritized Backlog

### P0 (Critical) - DONE
- ✅ Core website structure
- ✅ All sections implemented
- ✅ Theme toggle with persistence
- ✅ Contact form functionality

### P1 (High Priority)
- [ ] SendGrid integration for actual email sending
- [ ] Add more project details/case studies page
- [ ] SEO meta tags optimization
- [ ] Performance optimization (lazy loading images)

### P2 (Medium Priority)
- [ ] Blog/News section
- [ ] Career opportunities page
- [ ] Client portal/login
- [ ] Multi-language support (ID/EN)

### P3 (Nice to Have)
- [ ] 3D project visualizations
- [ ] Video testimonials
- [ ] Live chat integration
- [ ] Project timeline/progress tracker

## Next Tasks
1. Add SendGrid API key to enable real email sending
2. Implement analytics tracking (GA4)
3. Add more detailed project case studies
4. Performance audit and optimization

## Technical Stack
- **Frontend**: React 19 + Tailwind CSS + Shadcn UI
- **Backend**: FastAPI + MongoDB
- **Fonts**: Google Fonts (Chivo, Manrope)
- **Icons**: Lucide React
- **Toast**: Sonner
- **Carousel**: Embla Carousel (via Shadcn)

## Configuration
All company info centralized in `/app/frontend/src/config/siteConfig.js` for easy updates.
