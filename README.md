# The Pencil Whisperer - Artist Portfolio

A modern, dark-themed portfolio website for Vasundara (The Pencil Whisperer), featuring realistic art and custom illustrations. Built with React, Vite, Tailwind CSS, and Framer Motion.

## 🎨 Features

- **Dark, Premium Gallery Aesthetic**: Elegant dark theme with golden accents
- **Cinematic Section Transitions**: Smooth fade and slide animations between sections
- **Full-Screen Sections**: Home, Gallery, About, and Contact sections
- **Responsive Gallery Grid**: Displays 10 artworks (1 column mobile, 2 tablet, 3 desktop)
- **Interactive Modal**: Click artwork to view in full-screen
- **Fixed Navigation Bug**: Properly navigate between all sections via menu and scroll
- **Instagram Integration**: Direct link to @the_pencil_whisperer_
- **Order Form**: Integrated Google Form for commission requests
- **Mobile-Optimized**: Touch gestures and responsive design

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Google Fonts** - Playfair Display & Crimson Text

## 📦 Installation & Setup

### Prerequisites

- Node.js 16+ and npm installed

### Steps

1. **Extract and navigate to project directory**
   ```bash
   cd the-pencil-whisperer-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Visit `http://localhost:5173`
   - Hot reload enabled - changes appear instantly

## 🏗️ Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` directory.

To preview the production build:

```bash
npm run preview
```

## 🚀 Deploy to Netlify

### Method 1: Netlify CLI (Recommended)

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

### Method 2: Git Integration

1. Push to GitHub
2. Connect repository in Netlify dashboard
3. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`

### Method 3: Drag & Drop

1. Build: `npm run build`
2. Visit [app.netlify.com/drop](https://app.netlify.com/drop)
3. Drag and drop the `dist` folder

## 📝 Customization Guide

### Update Gallery Images

Replace images in `/public/images/`:
- `img1.jpeg` through `img10.jpeg`

Or update the Gallery component (`src/components/Gallery.jsx`):

```javascript
const artworks = [
  { id: 1, image: "/images/your-image.jpg" },
  // Add more artworks...
];
```

### Update About Section

Edit `src/components/About.jsx`:
- Biography text
- Artist photo (`/public/images/Vasu_pic.jpg`)
- Specializations

### Update Links

**Order Form**: Edit in `src/components/Home.jsx` and `src/components/Contact.jsx`

**Instagram**: Edit in `src/components/Contact.jsx`

### Change Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  'accent': '#d4af37',  // Gold - change to your brand color
  'accent-light': '#f4d47c',
}
```

## 🐛 Bug Fixes Implemented

### Navigation Fix
- ✅ Fixed scroll navigation between sections
- ✅ Menu buttons now properly jump to sections
- ✅ Can navigate from any section to any other section
- ✅ Smooth transitions maintained

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📄 Project Structure

```
the-pencil-whisperer-portfolio/
├── public/
│   └── images/          # All artwork and photos
│       ├── img1.jpeg    # Gallery image 1
│       ├── img2.jpg     # Gallery image 2
│       ├── ...          # Gallery images 3-10
│       └── Vasu_pic.jpg # Artist photo
├── src/
│   ├── components/
│   │   ├── About.jsx    # About section
│   │   ├── Contact.jsx  # Contact section
│   │   ├── Gallery.jsx  # Gallery section
│   │   ├── Home.jsx     # Hero section
│   │   └── Navigation.jsx
│   ├── App.jsx          # Main app with section management
│   ├── index.css        # Global styles
│   └── main.jsx         # Entry point
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── netlify.toml
```

## 🎯 Performance Tips

- Images are optimized and lazy-loaded
- Keep gallery images under 500KB each
- Use WebP format when possible
- Recommended image size: 1200x1200px

## 📧 Support

For issues:
- Check browser console for errors
- Verify all images are in `/public/images/`
- Ensure Node.js 16+ is installed
- Delete `node_modules` and run `npm install` again if needed

## 📜 License

Personal and commercial use allowed.

---

**Built for Vasundara - The Pencil Whisperer**
Instagram: [@the_pencil_whisperer_](https://www.instagram.com/the_pencil_whisperer_/)
