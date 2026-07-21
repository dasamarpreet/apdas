# Amar Preet Das — Portfolio

A modern, animated single-page portfolio built with **Vite + React**, designed for deployment on GitHub Pages.

## 🚀 Tech Stack

- **Framework**: React 18 + Vite 5
- **Animations**: Framer Motion
- **Type Animation**: react-type-animation
- **Counter**: react-countup
- **Icons**: lucide-react
- **Fonts**: Outfit, Inter, JetBrains Mono (Google Fonts)

## 🛠️ Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 Deploying to GitHub Pages

### Option 1: Using gh-pages (Automated)

1. Install gh-pages (already in devDependencies):
   ```bash
   npm install
   ```

2. Update `package.json` — add your homepage URL:
   ```json
   "homepage": "https://dasamarpreet.github.io/your-repo-name/"
   ```

3. Update `vite.config.js` base to match your repo name:
   ```js
   base: '/your-repo-name/'
   ```

4. Deploy:
   ```bash
   npm run deploy
   ```

### Option 2: GitHub Actions (Recommended)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
      - run: npm install
      - run: npm run build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx       # Fixed navbar with scroll spy
│   ├── Hero.jsx         # Hero with particles + type animation
│   ├── About.jsx        # About + animated stats
│   ├── Skills.jsx       # Tech badge grid
│   ├── Experience.jsx   # Timeline with work history
│   ├── Projects.jsx     # Project cards
│   ├── Certifications.jsx
│   ├── Education.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── index.css            # Global design system
├── App.jsx              # Root component
└── main.jsx             # Entry point
```
