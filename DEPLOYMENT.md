# Deployment Guide

This guide covers multiple deployment options for your portfolio website.

## 🚀 Vercel (Recommended)

Vercel offers the easiest deployment with automatic HTTPS and global CDN.

### Method 1: GitHub Integration (Easiest)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) and sign in
3. Click "Add New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Vite settings
6. Click "Deploy"

Your site will be live in ~1 minute with automatic deployments on every push!

### Method 2: Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd portfolio
vercel

# For production deployment
vercel --prod
```

## 🌐 Netlify

Netlify is another excellent option with similar features to Vercel.

### Method 1: Drag & Drop

```bash
# Build your project
npm run build

# Go to https://app.netlify.com/drop
# Drag the 'dist' folder to the upload area
```

### Method 2: GitHub Integration

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com) and sign in
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub and select your repository
5. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

### Method 3: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build and deploy
npm run build
netlify deploy --prod
```

## 📄 GitHub Pages

Free hosting directly from your GitHub repository.

### Setup Steps

1. **Enable GitHub Pages**
   - Go to your repository settings
   - Navigate to "Pages" section
   - Source: "GitHub Actions"

2. **Push the workflow file**
   - The `.github/workflows/deploy.yml` file is already included
   - Push your code to the `main` branch
   - GitHub Actions will automatically build and deploy

3. **Access your site**
   - Your site will be available at: `https://yourusername.github.io/repository-name/`

### Update Base Path (if needed)

If deploying to a subdirectory, update `vite.config.js`:

```javascript
export default defineConfig({
  plugins: [react()],
  base: '/repository-name/', // Add this line
})
```

## ☁️ Other Hosting Options

### Cloudflare Pages

1. Go to [pages.cloudflare.com](https://pages.cloudflare.com)
2. Connect your GitHub repository
3. Build settings:
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Deploy

### Render

1. Go to [render.com](https://render.com)
2. Create a new "Static Site"
3. Connect your repository
4. Build command: `npm run build`
5. Publish directory: `dist`
6. Deploy

### Firebase Hosting

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize
firebase init hosting

# Build
npm run build

# Deploy
firebase deploy
```

## 🔧 Pre-Deployment Checklist

Before deploying, make sure to:

- [ ] Update all personal information (name, email, links)
- [ ] Replace placeholder GitHub/LinkedIn URLs with real ones
- [ ] Test the build locally: `npm run build && npm run preview`
- [ ] Check responsive design on different screen sizes
- [ ] Verify all links work correctly
- [ ] Update meta tags in `index.html`
- [ ] Add your own favicon
- [ ] Test on different browsers

## 🌍 Custom Domain

### Vercel
1. Go to your project settings
2. Navigate to "Domains"
3. Add your custom domain
4. Update DNS records as instructed

### Netlify
1. Go to "Domain settings"
2. Click "Add custom domain"
3. Follow DNS configuration instructions

### GitHub Pages
1. Add a `CNAME` file in the `public` folder with your domain
2. Update DNS records:
   - Type: `A`
   - Name: `@`
   - Value: GitHub Pages IPs (check GitHub docs)

## 📊 Performance Tips

1. **Optimize Images**
   - Compress images before adding them
   - Use WebP format when possible
   - Consider lazy loading for images

2. **Enable Compression**
   - Most platforms enable gzip/brotli automatically
   - Vercel and Netlify do this by default

3. **Use CDN**
   - All recommended platforms use global CDNs
   - Your site will be fast worldwide

## 🐛 Troubleshooting

### Build Fails

```bash
# Clear cache and rebuild
rm -rf node_modules package-lock.json dist
npm install
npm run build
```

### 404 on Refresh

Add a redirect rule:

**Vercel** - Already handled automatically

**Netlify** - Create `public/_redirects`:
```
/*    /index.html   200
```

**GitHub Pages** - Create `public/404.html` as a copy of `index.html`

### Environment Variables

If you need environment variables:

**Vercel/Netlify**: Add them in the dashboard under "Environment Variables"

**Local**: Create `.env` file:
```
VITE_API_KEY=your_key_here
```

Access in code:
```javascript
const apiKey = import.meta.env.VITE_API_KEY;
```

## 📱 Testing Deployment

After deployment, test:

1. All navigation links work
2. Smooth scrolling functions properly
3. Animations play correctly
4. Forms submit (if applicable)
5. External links open in new tabs
6. Mobile responsiveness
7. Page load speed (use [PageSpeed Insights](https://pagespeed.web.dev/))

## 🎉 You're Live!

Once deployed, share your portfolio:
- Add the link to your GitHub profile
- Share on LinkedIn
- Include in your resume
- Add to your email signature

---

Need help? Check the documentation for your chosen platform or open an issue on GitHub.
