# 🚀 Quick Start Guide

Get your portfolio up and running in minutes!

## ⚡ Fast Setup (3 Steps)

### 1️⃣ Install Dependencies
```bash
cd portfolio
npm install
```

### 2️⃣ Start Development Server
```bash
npm run dev
```

Your portfolio will open at **http://localhost:5173** 🎉

### 3️⃣ Customize Your Content
See `CUSTOMIZATION_CHECKLIST.md` for a complete guide.

## 📋 Essential Customizations

### Quick Updates (5 minutes)

1. **Your Name** - `src/components/Hero.jsx` line 15
2. **Your Role** - `src/components/Hero.jsx` line 26
3. **Your Email** - `src/components/Contact.jsx` line 42
4. **GitHub URL** - Search and replace `github.com/lavi` with your username
5. **LinkedIn URL** - Search and replace `linkedin.com/in/lavi` with your username

### Find & Replace (Use your editor)
- `lavi@example.com` → `your-email@example.com`
- `github.com/lavi` → `github.com/yourusername`
- `linkedin.com/in/lavi` → `linkedin.com/in/yourusername`

## 🎨 What You Get

### Sections
✅ **Hero** - Eye-catching introduction with animated background  
✅ **About** - Your story and what drives you  
✅ **Skills** - Visual skill indicators with percentages  
✅ **Projects** - Showcase your best work  
✅ **Contact** - Easy ways to reach you  
✅ **Footer** - Professional closing  

### Features
✅ Fully responsive (mobile, tablet, desktop)  
✅ Dark theme with glassmorphism effects  
✅ Smooth animations with Framer Motion  
✅ Modern gradient effects  
✅ Optimized performance  
✅ SEO-friendly  

## 🛠️ Available Commands

```bash
# Development
npm run dev          # Start dev server (http://localhost:5173)
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Check code quality

# Deployment
vercel              # Deploy to Vercel (install: npm i -g vercel)
netlify deploy      # Deploy to Netlify (install: npm i -g netlify-cli)
```

## 📱 Test on Mobile

1. Start dev server: `npm run dev`
2. Find your local IP:
   - Windows: `ipconfig` (look for IPv4)
   - Mac/Linux: `ifconfig` (look for inet)
3. On your phone, visit: `http://YOUR_IP:5173`

## 🚀 Deploy in 2 Minutes

### Option 1: Vercel (Recommended)
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Click "Deploy" ✨

### Option 2: Netlify
1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site"
4. Select your repository
5. Click "Deploy" ✨

### Option 3: GitHub Pages (Free)
1. Enable Pages in your repo settings
2. Select "GitHub Actions" as source
3. Push your code
4. Auto-deploys! ✨

See `DEPLOYMENT.md` for detailed instructions.

## 📂 Project Structure

```
portfolio/
├── src/
│   ├── components/      # All React components
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Skills.jsx
│   │   ├── Projects.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx         # Main app component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── public/             # Static assets
├── index.html          # HTML template
└── package.json        # Dependencies
```

## 🎯 Customization Priority

### Must Do (5-10 minutes)
- [ ] Update name and title
- [ ] Update email and social links
- [ ] Update about section

### Should Do (20-30 minutes)
- [ ] Add your real projects
- [ ] Update skills and levels
- [ ] Customize colors (optional)

### Nice to Have (30+ minutes)
- [ ] Add your photo
- [ ] Add more projects
- [ ] Customize animations
- [ ] Add blog section

## 🎨 Change Colors

Edit `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#3b82f6',    // Change to your color
      secondary: '#8b5cf6',  // Change to your color
    },
  },
}
```

Popular color schemes:
- **Blue/Purple** (current): `#3b82f6` / `#8b5cf6`
- **Green/Teal**: `#10b981` / `#14b8a6`
- **Orange/Red**: `#f97316` / `#ef4444`
- **Pink/Purple**: `#ec4899` / `#a855f7`

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5173 | xargs kill
```

### Build Errors
```bash
# Clear everything and reinstall
rm -rf node_modules package-lock.json dist
npm install
npm run build
```

### Styling Not Working
```bash
# Rebuild Tailwind
npm run build
```

### Module Not Found
```bash
# Reinstall dependencies
npm install
```

## 💡 Pro Tips

1. **Use Git**: Commit changes frequently
   ```bash
   git add .
   git commit -m "Update personal information"
   ```

2. **Test Before Deploy**: Always run `npm run build` before deploying

3. **Mobile First**: Test on mobile devices early

4. **Performance**: Optimize images before adding them
   - Use WebP format
   - Compress images
   - Max width: 1920px

5. **SEO**: Update meta tags in `index.html`

## 📚 Documentation

- **README.md** - Project overview
- **CUSTOMIZATION_CHECKLIST.md** - Step-by-step customization
- **DEPLOYMENT.md** - Detailed deployment guide
- **PROJECT_SUMMARY.md** - Complete project details

## 🆘 Need Help?

### Common Questions

**Q: How do I add more projects?**  
A: Edit `src/components/Projects.jsx` and add to the `projects` array.

**Q: How do I change the color scheme?**  
A: Edit `tailwind.config.js` and update the `colors` section.

**Q: How do I add my photo?**  
A: Add image to `src/assets/`, import in Hero.jsx, and add `<img>` element.

**Q: Can I add more sections?**  
A: Yes! Create a new component in `src/components/` and import in `App.jsx`.

**Q: How do I update the favicon?**  
A: Replace `public/favicon.svg` with your own icon.

### Resources
- [React Docs](https://react.dev/)
- [Tailwind CSS Docs](https://tailwindcss.com/)
- [Framer Motion Docs](https://www.framer.com/motion/)

## ✅ Pre-Launch Checklist

Before deploying:
- [ ] All personal info updated
- [ ] No placeholder text
- [ ] All links work
- [ ] Tested on mobile
- [ ] Tested in different browsers
- [ ] No console errors
- [ ] Build succeeds (`npm run build`)

## 🎉 You're Ready!

Your portfolio is ready to impress! 

1. Customize your content
2. Test locally
3. Deploy to the web
4. Share with the world!

---

**Questions?** Check the other documentation files or create an issue on GitHub.

**Ready to deploy?** See `DEPLOYMENT.md` for step-by-step instructions.

**Need customization help?** See `CUSTOMIZATION_CHECKLIST.md` for detailed guidance.
