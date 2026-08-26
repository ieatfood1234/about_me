# Henry Nguyen - CS Portfolio Website

A modern, responsive single-page web application showcasing my computer science education, technical skills, and projects.

## 🚀 Features

- **Modern Dark Theme**: Contemporary design with vibrant accent colors (cyan, indigo, pink)
- **Responsive Design**: Fully responsive and mobile-friendly layout
- **Smooth Navigation**: Seamless scrolling and navigation between sections
- **Interactive Elements**: Hover effects, animations, and transitions throughout
- **Professional Layout**: Clean, organized presentation of academic and technical background
- **GitHub Integration**: Direct links to repositories and projects

## 📋 Sections

1. **Profile Overview** - Introduction and professional summary
2. **Academic Foundation** - Courses taken at Metropolitan State University (table format)
3. **Technical Arsenal** - Skills organized by category (Languages, Frameworks, Tools, AI)
4. **Featured Projects** - Detailed project cards with descriptions and tech stacks
5. **Contact** - Ways to connect and find more information

## 🛠️ Technology Stack

- **HTML5** - Semantic markup structure
- **CSS3** - Advanced styling with CSS variables, grid, and animations
- **JavaScript** - Vanilla JS for interactivity (no frameworks required)
- **Google Fonts** - Poppins (display) and JetBrains Mono (code blocks)

## 📁 Folder Structure

```
about_me/
│
├── index.html          # Main HTML file (entry point)
├── css/
│   └── styles.css      # All styling and responsive design
├── js/
│   └── script.js       # JavaScript interactivity
└── assets/
    └── images/         # (optional) Image storage for future use
```

## 🚀 Local Setup & Usage

### Option 1: Direct File Opening (Easiest)
1. Download or clone the repository
2. Navigate to the `about_me` folder
3. Double-click `index.html` to open in your default browser
4. The website will load and be fully functional with no server required

### Option 2: Using a Local Server (Optional)
If you prefer to test with a local server:

**Using Python 3:**
```bash
cd about_me
python -m http.server 8000
# Visit http://localhost:8000 in your browser
```

**Using Node.js (http-server):**
```bash
cd about_me
npx http-server
```

**Using PHP:**
```bash
cd about_me
php -S localhost:8000
```

## 🌐 Deployment to Vercel

### Step 1: Prepare GitHub Repository
1. Create a new repository on GitHub: `about_me`
2. Clone the repository locally
3. Copy all files into the cloned directory
4. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Initial portfolio commit"
   git push origin main
   ```

### Step 2: Deploy to Vercel
1. Go to [https://vercel.com](https://vercel.com)
2. Sign up or log in with your GitHub account
3. Click "New Project"
4. Import the `about_me` repository
5. Vercel will auto-detect it as a static site
6. Click "Deploy"
7. Your site will be live at `https://about-me.vercel.app` (or similar)

### Step 3: Custom Domain (Optional)
1. In Vercel project settings, navigate to "Domains"
2. Add a custom domain if you own one
3. Follow Vercel's DNS configuration instructions

## ✨ Key Features Explained

### Responsive Design
- **Desktop**: Full multi-column layouts with side-by-side content
- **Tablet**: Adaptive grid layouts
- **Mobile**: Single column stacking with optimized navigation

### Navigation
- Fixed navbar with smooth scrolling links
- Mobile hamburger menu for small screens
- Active link highlighting as you scroll
- Keyboard navigation support (Tab, Escape)

### Visual Polish
- Gradient text effects on headings
- Smooth hover animations on cards and buttons
- Floating animations on project icons
- Code block with syntax highlighting
- Blur effects and glassmorphism elements

### Accessibility
- Semantic HTML structure
- Proper heading hierarchy
- Color contrast compliance
- Keyboard navigation support
- Focus visible indicators

## 🎨 Customization

### Colors
Edit the CSS variables in `css/styles.css` (top of file):
```css
--accent-primary: #00d4ff;        /* Cyan - main accent */
--accent-secondary: #6366f1;      /* Indigo */
--accent-tertiary: #ec4899;       /* Pink */
--bg-primary: #0a0e27;            /* Dark blue background */
```

### Fonts
Google Fonts are loaded in `index.html`. To change:
1. Visit [Google Fonts](https://fonts.google.com)
2. Select fonts and copy the import link
3. Replace the font link in the `<head>` section

### Content
All content is easily editable in the HTML. Key sections:
- `<h1>`, `<h2>` - Titles
- `<p>` - Text content
- Tables, cards - HTML markup
- Links - Update href attributes

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔍 SEO Optimization

The site includes:
- Semantic HTML5 elements
- Descriptive title and meta tags
- Proper heading hierarchy
- Fast loading (no external dependencies except fonts)

## 📈 Performance

- **Fast Load Time**: Lightweight CSS and vanilla JavaScript
- **No Build Process**: Pure HTML/CSS/JS - no compilation needed
- **Optimized Assets**: Minimal dependencies
- **Smooth Animations**: CSS-based for better performance

## 🐛 Troubleshooting

**Site won't load when double-clicking HTML:**
- Your browser blocked it due to security. Use a local server instead.

**Styling looks wrong:**
- Clear browser cache (Ctrl+F5 or Cmd+Shift+R)
- Check that `css/styles.css` is in the correct folder

**Mobile menu not working:**
- Ensure `js/script.js` is loaded
- Check browser console for JavaScript errors

**Fonts not loading:**
- Check internet connection (Google Fonts needs CDN)
- Verify the font link in the HTML `<head>`

## 📝 License

This portfolio is personal project. Feel free to adapt for your own use.

## 🔗 Links

- **GitHub**: https://github.com/ieatfood1234
- **OSRS GE Tracker**: https://github.com/ieatfood1234/osrs-personal-ge-tracker
- **Metropolitan State University**: https://www.metrostate.edu

---

**Built with HTML5, CSS3, and Vanilla JavaScript** ✨
