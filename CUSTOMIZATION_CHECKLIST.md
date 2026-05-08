# Customization Checklist

Use this checklist to personalize your portfolio with your own information.

## 🎯 Essential Updates (Must Do)

### Hero Section (`src/components/Hero.jsx`)
- [ ] Line 15: Update name from "Lavi" to your name
- [ ] Line 26: Update role/title
- [ ] Line 33: Update introduction paragraph
- [ ] Line 60: Update GitHub URL
- [ ] Line 68: Update LinkedIn URL

### About Section (`src/components/About.jsx`)
- [ ] Lines 48-62: Update the three paragraphs about yourself
  - Your background and education
  - Your skills and focus areas
  - Your interests and goals

### Skills Section (`src/components/Skills.jsx`)
- [ ] Lines 10-17: Update skills array
  - Add your skills
  - Set proficiency levels (0-100)
  - Adjust colors if desired

Example:
```javascript
{ name: 'Your Skill', level: 85, color: 'from-blue-400 to-blue-600' }
```

### Projects Section (`src/components/Projects.jsx`)
- [ ] Lines 10-32: Update projects array
  - Project 1: Title, description, tech stack
  - Project 2: Title, description, tech stack
  - Project 3: Title, description, tech stack
- [ ] Lines 88-95: Add real project links (replace button placeholders)

Example:
```javascript
<a href="https://your-project-url.com" target="_blank" rel="noopener noreferrer">
```

### Contact Section (`src/components/Contact.jsx`)
- [ ] Line 42: Update email address
- [ ] Line 50: Update GitHub URL and username
- [ ] Line 66: Update LinkedIn URL and username

### Meta Tags (`index.html`)
- [ ] Line 6: Update meta description
- [ ] Line 7: Update keywords
- [ ] Line 9: Update page title

## 🎨 Optional Customizations

### Colors (`tailwind.config.js`)
- [ ] Lines 8-9: Change primary/secondary colors
```javascript
colors: {
  primary: '#your-color',
  secondary: '#your-color',
}
```

### Navbar (`src/components/Navbar.jsx`)
- [ ] Line 30: Update logo/name in navbar

### Footer (`src/components/Footer.jsx`)
- [ ] Line 9: Update footer text if desired

### Favicon
- [ ] Replace `public/favicon.svg` with your own icon

### Add Your Photo (Optional)
1. Add your photo to `src/assets/`
2. Import in Hero.jsx: `import photo from './assets/your-photo.jpg'`
3. Add image element in Hero section

## 🔗 Social Links Summary

Update these URLs throughout the project:

### GitHub
- [ ] `src/components/Hero.jsx` - Line 60
- [ ] `src/components/Contact.jsx` - Line 50

### LinkedIn
- [ ] `src/components/Hero.jsx` - Line 68
- [ ] `src/components/Contact.jsx` - Line 66

### Email
- [ ] `src/components/Contact.jsx` - Line 42

## 📊 Content Guidelines

### About Section
Write 3 paragraphs (3-4 sentences each):
1. **Background**: Education, current status
2. **Skills**: Technical expertise, focus areas
3. **Interests**: What drives you, future goals

### Projects
For each project include:
- **Title**: Clear, concise name
- **Description**: 2-3 sentences explaining the project
- **Tech Stack**: 3-5 main technologies used
- **Links**: Live demo and/or GitHub repository

### Skills
- List 6-10 core skills
- Be honest with proficiency levels
- Include both technical and soft skills

## ✅ Pre-Deployment Checklist

Before deploying, verify:

### Content
- [ ] All personal information updated
- [ ] No placeholder text remaining
- [ ] All links work correctly
- [ ] Email address is correct
- [ ] Social media URLs are correct

### Testing
- [ ] Run `npm run dev` and check all sections
- [ ] Test navigation links
- [ ] Test on mobile view (responsive)
- [ ] Check animations work smoothly
- [ ] Verify all buttons and links

### Build
- [ ] Run `npm run build` successfully
- [ ] Run `npm run preview` to test production build
- [ ] Check browser console for errors

### SEO
- [ ] Meta description is descriptive
- [ ] Page title is appropriate
- [ ] Keywords are relevant

## 🚀 After Customization

1. **Test Locally**
```bash
npm run dev
```
Visit http://localhost:5173 and check everything

2. **Build**
```bash
npm run build
```
Ensure no errors

3. **Preview Production**
```bash
npm run preview
```
Test the production build

4. **Deploy**
Follow instructions in `DEPLOYMENT.md`

## 💡 Pro Tips

### Writing Tips
- **Be Authentic**: Write in your own voice
- **Be Specific**: Use concrete examples
- **Be Concise**: Keep descriptions clear and brief
- **Be Professional**: Proofread for typos

### Design Tips
- **Consistency**: Keep color scheme consistent
- **Contrast**: Ensure text is readable
- **Spacing**: Don't overcrowd sections
- **Images**: Use high-quality, optimized images

### Technical Tips
- **Performance**: Optimize images before adding
- **Accessibility**: Test with keyboard navigation
- **Mobile**: Always test on mobile devices
- **Browsers**: Test on Chrome, Firefox, Safari

## 📝 Quick Find & Replace

Use your code editor's find & replace feature:

1. Find: `lavi@example.com` → Replace: `your-email@example.com`
2. Find: `github.com/lavi` → Replace: `github.com/yourusername`
3. Find: `linkedin.com/in/lavi` → Replace: `linkedin.com/in/yourusername`

## 🎯 Priority Order

If short on time, update in this order:

1. **High Priority** (Must do)
   - Hero section (name, title)
   - Contact info (email, social links)
   - About section (personal info)

2. **Medium Priority** (Should do)
   - Projects (add real projects)
   - Skills (accurate skill levels)
   - Meta tags (SEO)

3. **Low Priority** (Nice to have)
   - Colors (if you want different theme)
   - Additional projects
   - Custom favicon

## ✨ You're Ready!

Once you've completed this checklist, your portfolio will be fully personalized and ready to impress! 🚀

---

**Need Help?**
- Check `README.md` for general info
- See `QUICKSTART.md` for setup
- Read `DEPLOYMENT.md` for deployment
- Review `PROJECT_SUMMARY.md` for overview
