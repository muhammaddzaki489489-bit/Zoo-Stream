# 🚀 Setup & Deployment Guide - OtakuDesu Anime Scraper

Panduan lengkap untuk setup lokal dan deployment ke production.

## 📋 Prerequisites

Pastikan Anda sudah install:
- **Node.js** v18.0 atau lebih baru
- **npm** v9+ atau **yarn** v3+
- **Git** (untuk version control)
- **Code Editor** (VS Code recommended)

### Verifikasi Installation

```bash
node --version    # v18.0.0+
npm --version     # 9.0.0+
git --version     # 2.30.0+
```

## 💻 Local Development Setup

### 1. Clone/Extract Project

```bash
# Jika menggunakan Git
git clone <repository-url>
cd otakudesu-scraper-web

# Atau extract dari ZIP
unzip otakudesu-scraper-web.zip
cd otakudesu-scraper-web
```

### 2. Install Dependencies

```bash
npm install
# atau jika menggunakan yarn
yarn install
# atau pnpm
pnpm install
```

Ini akan menginstall semua dependencies yang tercantum di `package.json`.

### 3. Setup Environment Variables

```bash
# Copy file example
cp .env.example .env.local

# Edit file jika diperlukan (opsional)
nano .env.local
```

### 4. Run Development Server

```bash
npm run dev
# atau
yarn dev
# atau
pnpm dev
```

Server akan berjalan di `http://localhost:3000`

### 5. Buka di Browser

- Homepage: http://localhost:3000
- Ongoing Anime: http://localhost:3000/ongoing
- Complete Anime: http://localhost:3000/complete
- Genres: http://localhost:3000/genres
- Search: http://localhost:3000/search

## 🏗️ Project Structure Explanation

```
otakudesu-scraper-web/
│
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout (shared UI)
│   ├── page.tsx                 # Homepage
│   ├── globals.css              # Global styles
│   │
│   ├── anime/[slug]/            # Anime detail routes
│   │   └── page.tsx
│   │
│   ├── episode/[slug]/          # Episode streaming routes
│   │   └── page.tsx
│   │
│   ├── genres/                  # Genre routes
│   │   └── page.tsx
│   │
│   ├── genre/[slug]/            # Genre detail routes
│   │   └── page.tsx
│   │
│   ├── ongoing/                 # Ongoing anime routes
│   │   └── page.tsx
│   │
│   ├── complete/                # Complete anime routes
│   │   └── page.tsx
│   │
│   └── search/                  # Search routes
│       └── page.tsx
│
├── components/                   # Reusable React components
│   ├── AnimeCard.tsx            # Anime card UI component
│   ├── Navbar.tsx               # Navigation bar
│   ├── Pagination.tsx           # Pagination controls
│   └── HorizontalScroller.tsx   # Horizontal scrollable list
│
├── lib/                          # Core logic
│   ├── scraper.ts               # Web scraper functions
│   └── utils.ts                 # Utility functions
│
├── public/                       # Static files (images, icons)
│
├── package.json                 # Dependencies definition
├── tsconfig.json                # TypeScript configuration
├── next.config.ts               # Next.js configuration
├── tailwind.config.ts           # Tailwind CSS configuration
├── postcss.config.mjs           # PostCSS configuration
├── eslint.config.mjs            # ESLint configuration
│
├── .env.example                 # Example environment variables
├── .gitignore                   # Git ignore rules
│
├── README.md                    # Project readme
└── SETUP_GUIDE.md              # This file
```

## 🔑 Key Files Explanation

### `lib/scraper.ts`
Berisi semua fungsi web scraping untuk mengambil data dari OtakuDesu.blog:
- `getHome()` - Ambil anime terbaru
- `getOngoing()` - Ambil anime ongoing
- `getComplete()` - Ambil anime complete
- `getSearch()` - Cari anime
- `getDetail()` - Detail anime
- `getEpisode()` - Info episode
- dll.

### `app/page.tsx`
Homepage yang menampilkan anime terbaru dengan pagination.

### `components/AnimeCard.tsx`
Component yang menampilkan kartu anime individual dengan poster dan info.

### `components/Navbar.tsx`
Navigation bar dengan menu dan search functionality.

## 🧪 Testing Locally

### Test Homepage
```
http://localhost:3000/
```
Seharusnya menampilkan daftar anime terbaru.

### Test Detail Page
```
http://localhost:3000/anime/[slug]
```
Contoh: `http://localhost:3000/anime/demon-slayer-kimetsu-no-yaiba`

### Test Search
```
http://localhost:3000/search?q=naruto
```

## 📦 Build untuk Production

### 1. Build Project
```bash
npm run build
```

Output akan disimpan di folder `.next/`

### 2. Test Production Build
```bash
npm run start
```

Akan berjalan di `http://localhost:3000` dengan optimizations.

### 3. Verify Build
```bash
npm run lint
```

Cek untuk ESLint errors.

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)
Vercel adalah creator Next.js, optimal untuk Next.js apps.

**Steps:**
1. Push ke GitHub
2. Import project di https://vercel.com
3. Connect GitHub account
4. Deploy automatically

**Benefits:**
- ✅ Free tier generous
- ✅ Automatic updates dari Git
- ✅ Serverless functions
- ✅ Great performance
- ✅ Preview deployments

### Option 2: Netlify
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build
npm run build

# Deploy
netlify deploy --prod
```

### Option 3: Docker + Self-hosted

**Dockerfile:**
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

**Build & Run:**
```bash
docker build -t otakudesu-scraper .
docker run -p 3000:3000 otakudesu-scraper
```

### Option 4: Traditional VPS (Ubuntu/Debian)

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Clone project
git clone <repo> /var/www/otakudesu
cd /var/www/otakudesu

# Install & build
npm install
npm run build

# Install PM2 untuk process management
sudo npm install -g pm2
pm2 start npm --name "otakudesu" -- start

# Setup Nginx reverse proxy
sudo apt install -y nginx
# Configure nginx.conf...

# Enable SSL (Let's Encrypt)
sudo apt install -y certbot python3-certbot-nginx
sudo certbot certonly --nginx -d yourdomain.com
```

## 🔒 Environment Variables

**Development (.env.local):**
```env
NEXT_PUBLIC_OTAKUDESU_URL=https://otakudesu.blog
NEXT_PUBLIC_DEBUG=true
```

**Production (.env.production):**
```env
NEXT_PUBLIC_OTAKUDESU_URL=https://otakudesu.blog
NEXT_PUBLIC_DEBUG=false
```

## 🐛 Debugging

### Enable Debug Mode
Edit `.env.local`:
```env
NEXT_PUBLIC_DEBUG=true
```

### Check Browser Console
Buka DevTools (F12) → Console tab untuk error messages.

### Check Server Logs
```bash
# Development server logs
npm run dev
# Lihat output di terminal

# Production server logs
npm start
# Atau dengan PM2
pm2 logs otakudesu
```

## ⚡ Performance Optimization

### 1. Image Optimization
Next.js `Image` component sudah optimized. Jangan lupa:
- Gunakan `.webp` format jika possible
- Lazy load images
- Set proper `sizes` attribute

### 2. Code Splitting
Next.js automatic code splitting per route.

### 3. Caching
Implementasi di `lib/scraper.ts`:
```typescript
const response = await fetch(url, {
  next: { revalidate: 3600 } // Cache 1 hour
});
```

### 4. Database Caching
Untuk production, gunakan Redis atau cache layer:
```typescript
const cacheKey = `anime:${slug}`;
const cached = await redis.get(cacheKey);
if (cached) return JSON.parse(cached);
```

## 📊 Monitoring & Analytics

### Gunakan
- **Vercel Analytics** (jika di Vercel)
- **Google Analytics**
- **Sentry** untuk error tracking
- **PM2 Plus** untuk server monitoring

## 🆘 Common Issues & Solutions

### Issue: "Cannot find module"
```bash
# Solution
rm -rf node_modules package-lock.json
npm install
```

### Issue: "Port 3000 already in use"
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
npm run dev -- -p 3001
```

### Issue: "Image fails to load"
- Check URL validity
- Check CORS settings
- Update `next.config.ts` remotePatterns

### Issue: "Scraper returns empty data"
- OtakuDesu.blog might be down
- HTML structure might have changed
- Update CSS selectors in `scraper.ts`

## 📝 Maintenance Checklist

- [ ] Update Node.js version
- [ ] Update npm packages: `npm update`
- [ ] Check for vulnerabilities: `npm audit`
- [ ] Test all routes
- [ ] Monitor error logs
- [ ] Update documentation
- [ ] Backup database (if any)

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Cheerio Documentation](https://cheerio.js.org)

## 📞 Getting Help

1. **Check error message carefully**
   - Baca error message dari awal
   - Google the error

2. **Check project issues**
   - Lihat GitHub issues
   - Cek di Stack Overflow

3. **Ask community**
   - GitHub discussions
   - Reddit: r/nextjs, r/typescript
   - Discord servers

---

**Good luck with your anime scraper project! 🎌**
