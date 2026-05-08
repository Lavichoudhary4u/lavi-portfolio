# Lavi's Portfolio

A modern, premium dark-themed personal portfolio website built with React.js, Tailwind CSS, and Framer Motion.

## 🚀 Features

- **Modern Dark UI**: Premium glassmorphism design with gradient effects
- **Fully Responsive**: Optimized for all devices and screen sizes
- **Smooth Animations**: Powered by Framer Motion for elegant transitions
- **Interactive Components**: Hover effects, scroll animations, and more
- **Sections Include**:
  - Hero section with animated background
  - About section with feature cards
  - Skills section with circular progress indicators
  - Projects showcase with detailed cards
  - Contact section with social links
  - Responsive navigation bar

## 🛠️ Tech Stack

- **React.js** - Frontend framework
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Beautiful icon library
- **Vite** - Build tool and dev server

## 📦 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit `http://localhost:5173`

## 🏗️ Build for Production

```bash
npm run build
```

The build files will be in the `dist` folder, ready for deployment.

## 🚀 Deployment

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

### Deploy to Netlify

1. Build the project:
```bash
npm run build
```

2. Drag and drop the `dist` folder to [Netlify Drop](https://app.netlify.com/drop)

Or use Netlify CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod
```

## 🎨 Customization

### Update Personal Information

Edit the component files in `src/components/` to update:
- **Hero.jsx** - Name, title, and introduction
- **About.jsx** - About section content
- **Skills.jsx** - Skills and proficiency levels
- **Projects.jsx** - Project details and links
- **Contact.jsx** - Contact information and social links

### Update Colors

Modify `tailwind.config.js` to change the color scheme:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#3b82f6',  // Change primary color
      secondary: '#8b5cf6', // Change secondary color
    },
  },
}
```

### Add Social Links

Update the GitHub and LinkedIn URLs in:
- `src/components/Hero.jsx`
- `src/components/Contact.jsx`

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Lavi**
- Frontend Developer & MCA Student
- Passionate about React, JavaScript, and UI/UX Design

---

Made with ❤️ by Lavi
