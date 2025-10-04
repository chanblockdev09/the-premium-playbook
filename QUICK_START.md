# Quick Start Guide - The Premium Playbook

## 🚀 Get Your Website Running in 5 Minutes

### Step 1: Install Dependencies (1 minute)

Open your terminal in the project folder and run:

```bash
npm install
```

This will install all required packages.

### Step 2: Start Development Server (30 seconds)

```bash
npm run dev
```

Your website will be available at: **http://localhost:3000**

### Step 3: View Your Website (10 seconds)

Open your browser and navigate to:
```
http://localhost:3000
```

You should see your premium trading website live!

### Step 4: Make Your First Customization (2 minutes)

**Change the brand name:**

1. Open `src/components/Navbar.tsx`
2. Find line with "The Premium Playbook"
3. Replace with your brand name
4. Save the file
5. The website will automatically reload with your changes!

### Step 5: Test the Contact Form (1 minute)

1. Scroll to the contact section
2. Fill out the form
3. Click "Submit Request"
4. You should receive an email at the address configured in Web3Forms

---

## ✅ What's Included

Your website has these sections ready to go:

1. **Hero** - Eye-catching landing section
2. **Approach** - Your methodology
3. **Services** - 4 premium service cards
4. **Why Choose Us** - Value propositions
5. **Clients** - Testimonials and social proof
6. **Compliance** - Legal disclaimers
7. **Contact** - Working contact form
8. **Footer** - Links and information

---

## 🎨 Quick Customizations

### Change Colors

**File:** `tailwind.config.js`

```javascript
colors: {
  'royal-blue': '#YOUR_COLOR',
  'gold': '#YOUR_ACCENT_COLOR',
}
```

### Update Contact Info

**File:** `src/components/Footer.tsx`

Search for:
- `info@premiumplaybook.com` - Replace with your email
- `+971 50 123 4567` - Replace with your phone
- Address text - Replace with your address

### Modify Services

**File:** `src/components/Services.tsx`

Update the `services` array with your offerings.

### Add Your Logo

1. Add your logo image to `public/images/`
2. Update `src/components/Navbar.tsx` to use your logo

---

## 📝 Important Files to Customize

| File | What to Change |
|------|----------------|
| `src/components/Navbar.tsx` | Brand name, navigation links |
| `src/components/Hero.tsx` | Main headline, value proposition |
| `src/components/Services.tsx` | Your services and features |
| `src/components/Footer.tsx` | Contact info, social links |
| `src/app/layout.tsx` | SEO metadata, page title |
| `src/components/Contact.tsx` | Form fields, Web3Forms key |

---

## 🔧 Common Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Check for errors
npm run lint
```

---

## 🌐 Deploy Your Website

### Easiest Method: Vercel (Free)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Click "Deploy"
6. Done! Your site is live

**Your site will be at:** `https://your-project.vercel.app`

---

## 📧 Configure Contact Form Email

The contact form currently uses Web3Forms access key: `edad320f-23ae-4867-8d36-3dc23de75edb`

**To receive emails at your address:**

1. Go to [web3forms.com](https://web3forms.com)
2. Enter your email address
3. Get your new access key
4. Open `src/components/Contact.tsx`
5. Replace the access key on line ~48
6. Save and test!

---

## 🎯 Next Steps

### Immediate (Do Today)
- [ ] Change brand name
- [ ] Update contact information
- [ ] Configure contact form email
- [ ] Test all sections

### Soon (This Week)
- [ ] Add your logo
- [ ] Replace placeholder images
- [ ] Customize services
- [ ] Add real testimonials
- [ ] Update SEO metadata

### Later (Before Launch)
- [ ] Add client logos
- [ ] Professional photography
- [ ] Legal pages (Privacy, Terms)
- [ ] Set up analytics
- [ ] Performance testing

---

## 🆘 Troubleshooting

### Website won't start?

```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
npm run dev
```

### Changes not showing?

- Hard refresh: `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)
- Clear browser cache
- Restart development server

### Build errors?

```bash
# Check for TypeScript errors
npm run build

# Fix common issues
npm install
```

### Form not working?

- Check Web3Forms access key
- Verify internet connection
- Check browser console for errors

---

## 📚 Documentation

- **Full Features:** See `FEATURES.md`
- **Customization Guide:** See `CUSTOMIZATION.md`
- **Deployment Guide:** See `DEPLOYMENT.md`
- **Main README:** See `README.md`

---

## 💡 Tips

1. **Make small changes** - Test after each change
2. **Use Git** - Commit your changes regularly
3. **Test on mobile** - Open on your phone to check responsiveness
4. **Check all browsers** - Test in Chrome, Firefox, Safari
5. **Optimize images** - Compress before uploading

---

## 🎉 You're Ready!

Your premium trading website is ready to customize and deploy. 

**Need help?** Check the other documentation files or Next.js docs at [nextjs.org/docs](https://nextjs.org/docs)

**Ready to deploy?** See `DEPLOYMENT.md` for step-by-step instructions.

---

**Remember:** This is a professional-grade website. Take your time to customize it properly before launching!
