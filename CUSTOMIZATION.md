# Customization Guide - The Premium Playbook

## Quick Customization Checklist

### 1. Brand Colors
**File:** `tailwind.config.js` and `src/app/globals.css`

Change the color palette to match your brand:

```javascript
// tailwind.config.js
colors: {
  'royal-blue': '#0A2342',    // Change to your primary color
  'deep-navy': '#0B1B2B',     // Change to your background color
  'charcoal': '#1A1A1A',      // Change to your dark accent
  'gold': '#D4AF37',          // Change to your accent color
  'off-white': '#F5F7FA',     // Change to your text color
}
```

### 2. Typography
**File:** `src/app/layout.tsx`

Change fonts by updating the Google Fonts import:

```typescript
import { YourHeadlineFont, YourBodyFont } from "next/font/google";

const headlineFont = YourHeadlineFont({
  variable: "--font-headline",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const bodyFont = YourBodyFont({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
});
```

### 3. Company Information

#### Brand Name & Tagline
**File:** `src/components/Navbar.tsx` and `src/components/Footer.tsx`

```typescript
// Change "The Premium Playbook" to your brand name
<Link href="#home" className="text-2xl font-playfair font-bold text-gold">
  Your Brand Name
</Link>
```

#### Contact Information
**File:** `src/components/Footer.tsx`

Update email, phone, and address:

```typescript
<a href="mailto:your-email@example.com">
  your-email@example.com
</a>

<a href="tel:+1234567890">
  +1 (234) 567-890
</a>

<span>
  Your Address<br />
  City, Country
</span>
```

### 4. Services

**File:** `src/components/Services.tsx`

Update the services array:

```typescript
const services = [
  {
    title: 'Your Service Name',
    subtitle: 'Service Category',
    points: [
      'Feature 1',
      'Feature 2',
      'Feature 3',
      // Add more features
    ],
    cta: 'Request Private Quote',
    featured: false, // Set to true for highlighted service
  },
  // Add more services
];
```

### 5. Hero Section

**File:** `src/components/Hero.tsx`

Update headline and subheadline:

```typescript
<h1 className="text-4xl md:text-6xl font-bold mb-6">
  <span className="block">Your Main Headline</span>
  <span className="gold-gradient">Your Subheadline</span>
</h1>

<p className="text-xl text-off-white/80 mb-12">
  Your value proposition text
</p>
```

Update bullet points:

```typescript
{[
  'Your benefit 1',
  'Your benefit 2',
  'Your benefit 3',
  'Your benefit 4'
].map((item, index) => (
  // ...
))}
```

### 6. Approach Section

**File:** `src/components/Approach.tsx`

Update the approach pillars:

```typescript
const approachPillars = [
  {
    title: 'Your Pillar 1',
    description: 'Description of your approach',
    icon: (/* SVG icon */),
  },
  // Add more pillars
];
```

### 7. Why Choose Us

**File:** `src/components/WhyChooseUs.tsx`

Update reasons and deliverables:

```typescript
const reasons = [
  {
    title: 'Your Unique Value 1',
    description: 'Explanation of this value',
    icon: (/* SVG icon */),
  },
  // Add more reasons
];

const deliverables = [
  'Deliverable 1',
  'Deliverable 2',
  // Add more
];
```

### 8. Testimonials

**File:** `src/components/Clients.tsx`

Add real client testimonials:

```typescript
const testimonials = [
  {
    id: 1,
    quote: "Your client's testimonial text",
    author: "Client Name",
    title: "Client Title, Company",
  },
  // Add more testimonials
];
```

Update stats:

```typescript
const stats = [
  { value: "100+", label: "Your Metric" },
  { value: "15+", label: "Years Experience" },
  { value: "50+", label: "Happy Clients" },
  { value: "24/7", label: "Support" },
];
```

### 9. Compliance Section

**File:** `src/components/ComplianceSection.tsx`

Update compliance points to match your industry:

```typescript
const compliancePoints = [
  {
    title: 'Your Compliance Point',
    description: 'Explanation',
    icon: (/* SVG icon */),
  },
  // Add more points
];
```

### 10. Contact Form

**File:** `src/components/Contact.tsx`

The form uses Web3Forms. To change the recipient email:

1. Go to [web3forms.com](https://web3forms.com)
2. Create a new access key with your email
3. Replace the access key:

```typescript
body: JSON.stringify({
  access_key: 'your-new-access-key-here',
  // ...
}),
```

Update service options:

```typescript
const services = [
  'Your Service 1',
  'Your Service 2',
  'Your Service 3',
  'Your Service 4'
];
```

### 11. SEO Metadata

**File:** `src/app/layout.tsx`

Update SEO information:

```typescript
export const metadata: Metadata = {
  title: "Your Site Title",
  description: "Your site description for search engines",
  keywords: ["keyword1", "keyword2", "keyword3"],
  // ...
};
```

### 12. Social Media Links

**File:** `src/components/Footer.tsx`

Update social media URLs:

```typescript
<a href="https://linkedin.com/company/yourcompany">
  {/* LinkedIn icon */}
</a>
<a href="https://twitter.com/yourhandle">
  {/* Twitter icon */}
</a>
<a href="https://youtube.com/@yourchannel">
  {/* YouTube icon */}
</a>
```

### 13. Navigation Menu

**File:** `src/components/Navbar.tsx`

Add or remove menu items:

```typescript
const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'Services', href: '#services' },
  { name: 'About', href: '#about' },
  // Add or modify items
];
```

### 14. Images

**Directory:** `public/images/`

Replace placeholder images:

1. Add your images to `public/images/`
2. Update image references in components:

```typescript
// Example in Hero.tsx
style={{
  backgroundImage: 'url("/images/your-hero-image.jpg")',
}}
```

### 15. Animations

**Files:** All component files using Framer Motion

Adjust animation timing:

```typescript
transition={{
  duration: 0.6,  // Change duration
  delay: 0.1,     // Change delay
  ease: [0.6, -0.05, 0.01, 0.99], // Change easing
}}
```

Disable animations:

```typescript
// Remove or comment out motion components
<div> {/* instead of <motion.div> */}
  Content
</div>
```

## Advanced Customization

### Adding New Sections

1. Create new component in `src/components/`
2. Import in `src/app/page.tsx`
3. Add to the page layout

Example:

```typescript
// src/components/NewSection.tsx
'use client';

export default function NewSection() {
  return (
    <section id="new-section" className="py-20 bg-deep-navy">
      <div className="container mx-auto px-4">
        {/* Your content */}
      </div>
    </section>
  );
}

// src/app/page.tsx
const NewSection = dynamic(() => import('@/components/NewSection'), { ssr: false });

// Add to page
<main>
  {/* ... other sections ... */}
  <NewSection />
</main>
```

### Changing Layout

**File:** `src/app/page.tsx`

Reorder sections by changing their order in the JSX.

### Adding Blog/Resources

Create new pages:

```bash
src/app/blog/page.tsx
src/app/resources/page.tsx
```

### Multi-language Support

Install next-intl:

```bash
npm install next-intl
```

Follow the [next-intl documentation](https://next-intl-docs.vercel.app/) for setup.

## Testing Changes

After making changes:

1. **Development:** `npm run dev`
2. **Build:** `npm run build`
3. **Preview:** `npm start`

## Need Help?

- Next.js Documentation: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com/docs
- Framer Motion: https://www.framer.com/motion/

---

**Tip:** Make small changes and test frequently to avoid breaking the site!
