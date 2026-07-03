# Rohit Naik — Personal Portfolio

A premium, modern, and responsive personal portfolio website built with HTML, CSS, and JavaScript. Designed for recruiters, ATS compatibility, and professional presentation.

---

## Project Overview

This portfolio showcases **Rohit Naik** — a Computer Science Graduate, Python Developer, Data Analytics Enthusiast, and Aspiring Software Engineer based in Bangalore, India.

The site features a clean glassmorphism design, smooth animations, dark/light mode, and interactive sections optimized for performance and SEO.

---

## Features

- **Hero Section** — Typing animation, animated profile image, social links, CTA buttons
- **About Me** — Bio with animated statistics counters
- **Skills** — Categorized skills with animated progress bars
- **Experience** — Responsive vertical timeline
- **Projects** — Glassmorphism cards with hover effects
- **Education** — Timeline design
- **Certifications** — Credential cards
- **Contact Form** — EmailJS integration (no backend required)
- **Dark / Light Mode** — Persistent theme toggle
- **Sticky Navigation** — Active section highlighting
- **Scroll Progress Bar** — Visual scroll indicator
- **Back To Top Button**
- **Particle.js** — Interactive hero background
- **AOS Animations** — Smooth reveal on scroll
- **Loading Screen** — Page transition effect
- **SEO Optimized** — Meta tags, Open Graph, structured data
- **Fully Responsive** — Mobile, tablet, and desktop
- **Lazy Loading** — Optimized image loading
- **Print Friendly** — ATS-compatible layout

---

## Tech Stack

| Category | Technologies |
|----------|-------------|
| Markup | HTML5 |
| Styling | CSS3, Bootstrap 5 |
| Scripting | Vanilla JavaScript |
| Fonts | Google Fonts (Poppins, Inter) |
| Icons | Bootstrap Icons |
| Animations | AOS (Animate On Scroll) |
| Particles | particles.js |
| Contact | EmailJS |
| Deployment | GitHub Pages, Netlify, Vercel |

---

## Folder Structure

```
portfolio/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   ├── images/
│   │   ├── profile-placeholder.svg
│   │   └── project-crime-hotspot.svg
│   ├── resume/
│   │   └── Rohit_Naik_Resume.pdf
│   └── icons/
│       └── favicon.svg
└── README.md
```

---

## Installation

### Prerequisites

- A modern web browser (Chrome, Firefox, Edge, Safari)
- A local web server (optional but recommended)

### Local Setup

1. **Clone or download** the repository:

```bash
git clone https://github.com/yourusername/portfolio.git
cd portfolio
```

2. **Replace placeholder assets:**
   - Profile photo → `assets/images/profile-placeholder.jpg`
   - Project screenshot → `assets/images/project-crime-hotspot.jpg`
   - Resume PDF → `assets/resume/Rohit_Naik_Resume.pdf`

3. **Configure EmailJS** (for contact form):

   Open `js/script.js` and update the `CONFIG.emailjs` object:

   ```javascript
   emailjs: {
     publicKey: 'YOUR_PUBLIC_KEY',
     serviceId: 'YOUR_SERVICE_ID',
     templateId: 'YOUR_TEMPLATE_ID'
   }
   ```

   Sign up at [EmailJS](https://www.emailjs.com/) to get your credentials.

4. **Run locally:**

   **Option A — VS Code Live Server:**
   - Install the "Live Server" extension
   - Right-click `index.html` → "Open with Live Server"

   **Option B — Python:**

   ```bash
   python -m http.server 8000
   ```

   Then open `http://localhost:8000`

   **Option C — Node.js:**

   ```bash
   npx serve .
   ```

---

## Deployment

### GitHub Pages

1. Push your code to a GitHub repository
2. Go to **Settings → Pages**
3. Under **Source**, select `main` branch and `/ (root)` folder
4. Click **Save**
5. Your site will be live at `https://yourusername.github.io/portfolio/`

> **Note:** Update the canonical URL in `index.html` meta tags to match your deployed URL.

### Netlify

1. Sign up at [Netlify](https://www.netlify.com/)
2. Click **Add new site → Import an existing project**
3. Connect your GitHub repository
4. Build settings:
   - **Build command:** (leave empty)
   - **Publish directory:** `/` (root)
5. Click **Deploy**

Alternatively, drag and drop the project folder onto the Netlify dashboard.

### Vercel

1. Sign up at [Vercel](https://vercel.com/)
2. Click **Add New → Project**
3. Import your GitHub repository
4. Framework preset: **Other**
5. Root directory: `./`
6. Click **Deploy**

Your site will be live with a `.vercel.app` domain. Custom domains can be added in project settings.

---

## Customization

| What to Change | File |
|----------------|------|
| Personal info & content | `index.html` |
| Colors & styling | `css/style.css` (`:root` variables) |
| Animations & EmailJS | `js/script.js` |
| Profile image | `assets/images/` |
| Resume | `assets/resume/` |
| Favicon | `assets/icons/favicon.svg` |

### Color Palette

```css
--primary: #4F46E5;
--secondary: #06B6D4;
--accent: #8B5CF6;
--bg: #FFFFFF;
--dark-bg: #0F172A;
```

---

## License

This project is open source and available for personal and portfolio use.

---

## Author

**Rohit Naik**

- Email: rn8551547@gmail.com
- LinkedIn: [rohit-peere-naik](https://www.linkedin.com/in/rohit-peere-naik-aba23541b/)
- GitHub: [rohit25002058-lang](https://github.com/rohit25002058-lang)
