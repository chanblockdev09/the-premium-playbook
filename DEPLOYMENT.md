# Deployment Guide - The Premium Playbook

## Pre-Deployment Checklist

### 1. Environment Setup
- [ ] Verify all dependencies are installed: `npm install`
- [ ] Test build locally: `npm run build`
- [ ] Check for TypeScript errors: `npm run build`
- [ ] Test production build: `npm start`

### 2. Content Review
- [ ] Replace placeholder images with actual high-quality images
- [ ] Update contact information in Footer component
- [ ] Add actual client testimonials in Clients component
- [ ] Add client logos (if applicable)
- [ ] Review all copy for accuracy

### 3. SEO & Analytics
- [ ] Verify meta tags in `src/app/layout.tsx`
- [ ] Add Google Analytics (optional)
- [ ] Add Facebook Pixel (optional)
- [ ] Create and submit sitemap.xml
- [ ] Set up Google Search Console

### 4. Performance Optimization
- [ ] Optimize all images (use WebP format)
- [ ] Enable image lazy loading
- [ ] Minimize JavaScript bundles
- [ ] Test Lighthouse scores (aim for 90+)

## Deployment Options

### Option 1: Vercel (Recommended)

**Why Vercel?**
- Built by Next.js creators
- Zero-configuration deployment
- Automatic HTTPS
- Global CDN
- Free tier available

**Steps:**

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repository
   - Click "Deploy"
   - Done! Your site is live

3. **Custom Domain**
   - Go to Project Settings → Domains
   - Add your custom domain
   - Update DNS records as instructed

### Option 2: Netlify

**Steps:**

1. **Build Settings**
   - Build command: `npm run build`
   - Publish directory: `.next`

2. **Deploy**
   ```bash
   npm install -g netlify-cli
   netlify login
   netlify init
   netlify deploy --prod
   ```

3. **Custom Domain**
   - Go to Domain Settings
   - Add custom domain
   - Configure DNS

### Option 3: AWS Amplify

**Steps:**

1. **Install Amplify CLI**
   ```bash
   npm install -g @aws-amplify/cli
   amplify configure
   ```

2. **Initialize Amplify**
   ```bash
   amplify init
   amplify add hosting
   amplify publish
   ```

### Option 4: Digital Ocean App Platform

**Steps:**

1. **Create App**
   - Go to Digital Ocean dashboard
   - Click "Create" → "Apps"
   - Connect GitHub repository

2. **Configure**
   - Build command: `npm run build`
   - Run command: `npm start`
   - HTTP port: 3000

3. **Deploy**
   - Click "Deploy"

## Post-Deployment

### 1. Testing
- [ ] Test all navigation links
- [ ] Submit contact form
- [ ] Test on mobile devices
- [ ] Test on different browsers (Chrome, Firefox, Safari, Edge)
- [ ] Verify all animations work smoothly

### 2. Monitoring
- [ ] Set up uptime monitoring (UptimeRobot, Pingdom)
- [ ] Configure error tracking (Sentry)
- [ ] Monitor form submissions

### 3. SEO
- [ ] Submit to Google Search Console
- [ ] Submit to Bing Webmaster Tools
- [ ] Create and submit sitemap
- [ ] Set up Google My Business (if applicable)

### 4. Security
- [ ] Enable HTTPS (automatic on Vercel/Netlify)
- [ ] Add security headers
- [ ] Configure CORS if needed
- [ ] Regular dependency updates

## Environment Variables

If you need to add environment variables:

1. Create `.env.local` file:
   ```
   NEXT_PUBLIC_SITE_URL=https://yoursite.com
   NEXT_PUBLIC_GA_ID=UA-XXXXXXXXX-X
   ```

2. Add to Vercel:
   - Go to Project Settings → Environment Variables
   - Add each variable

## Custom Domain Setup

### DNS Configuration

**For Vercel:**
```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

**For Netlify:**
```
Type: A
Name: @
Value: 75.2.60.5

Type: CNAME
Name: www
Value: <your-site>.netlify.app
```

## Troubleshooting

### Build Errors
- Clear cache: `rm -rf .next node_modules && npm install`
- Check Node version: `node -v` (should be 18+)
- Review build logs for specific errors

### Performance Issues
- Optimize images (use Next.js Image component)
- Enable caching headers
- Use CDN for static assets
- Minimize JavaScript bundles

### Form Not Working
- Verify Web3Forms access key
- Check network requests in browser DevTools
- Ensure CORS is configured correctly

## Maintenance

### Regular Updates
```bash
# Update dependencies
npm update

# Check for security vulnerabilities
npm audit

# Fix vulnerabilities
npm audit fix
```

### Backup
- Regular GitHub commits
- Database backups (if applicable)
- Configuration backups

## Support

For deployment issues:
- Next.js Docs: https://nextjs.org/docs
- Vercel Support: https://vercel.com/support
- Community: https://github.com/vercel/next.js/discussions

---

**Remember:** Always test in a staging environment before deploying to production!
