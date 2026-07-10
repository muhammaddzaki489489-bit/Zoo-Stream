# 🎌 ZooStream - Anime Streaming Platform

Platform streaming anime modern dengan fitur lengkap, dibangun dengan Next.js dan React.

## 🌟 Fitur

- **🏠 Homepage** - Daftar anime terbaru
- **📺 Ongoing Anime** - Anime yang sedang tayang
- **✅ Complete Anime** - Anime yang sudah tamat
- **🎭 Genre Filter** - Filter berdasarkan genre
- **🔍 Search** - Pencarian anime berdasarkan judul
- **📖 Detail Page** - Informasi lengkap anime dan episode list
- **📥 Download Links** - Link download dan streaming episode
- **⚡ Responsive Design** - Optimal di mobile, tablet, dan desktop
- **🎨 Modern UI** - Interface yang indah dengan Tailwind CSS

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ dan npm/yarn
- Git

### Installation

1. **Clone atau extract project**
```bash
cd otakudesu-scraper-web
```

2. **Install dependencies**
```bash
npm install
# atau
yarn install
```

3. **Run development server**
```bash
npm run dev
# atau
yarn dev
```

4. **Buka browser**
```
http://localhost:3000
```

### Production Build

```bash
npm run build
npm run start
```

## 📁 Project Structure

```
otakudesu-scraper-web/
├── app/
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Homepage
│   ├── globals.css          # Global styles
│   ├── anime/
│   │   └── [slug]/
│   │       └── page.tsx     # Anime detail page
│   ├── episode/
│   │   └── [slug]/
│   │       └── page.tsx     # Episode page
│   ├── genres/
│   │   └── page.tsx         # Genres list
│   ├── genre/
│   │   └── [slug]/
│   │       └── page.tsx     # Genre detail
│   ├── ongoing/
│   │   └── page.tsx         # Ongoing anime
│   ├── complete/
│   │   └── page.tsx         # Complete anime
│   └── search/
│       └── page.tsx         # Search page
├── components/
│   ├── AnimeCard.tsx        # Anime card component
│   ├── Navbar.tsx           # Navigation bar
│   ├── Pagination.tsx       # Pagination component
│   └── HorizontalScroller.tsx # Horizontal scroll component
├── lib/
│   ├── scraper.ts          # Web scraper logic
│   └── utils.ts            # Utility functions
├── package.json            # Dependencies
├── tsconfig.json           # TypeScript config
├── next.config.ts          # Next.js config
├── tailwind.config.ts      # Tailwind config
└── postcss.config.mjs      # PostCSS config
```

## 🔧 Teknologi yang Digunakan

- **Framework**: Next.js 15
- **UI Library**: React 19
- **Styling**: Tailwind CSS 4
- **Web Scraping**: Cheerio + Axios
- **Icons**: Lucide React
- **Language**: TypeScript

## 📖 API Routes (Scraper)

### Server-side Fetching

Semua data fetching dilakukan server-side menggunakan Next.js server components.

#### `lib/scraper.ts` - Main Scraper

```typescript
// Homepage
getHome(page: number) -> { items, pagination }

// Ongoing anime
getOngoing(page: number) -> { items, pagination }

// Complete anime
getComplete(page: number) -> { items, pagination }

// Search anime
getSearch(query: string) -> { items }

// Genre list
getGenres() -> { genres }

// Anime by genre
getGenreAnime(slug: string, page: number) -> { items, pagination }

// Anime detail
getDetail(slug: string) -> { title, poster, synopsis, info, episodes, recommendations }

// Episode info
getEpisode(slug: string) -> { title, downloads, nav }
```

## 🎨 Customization

### Mengubah Warna Tema

Edit `tailwind.config.ts`:
```typescript
theme: {
  extend: {
    colors: {
      primary: '#f97316', // Orange
      // ...
    }
  }
}
```

### Mengubah Font

Edit `app/globals.css`:
```css
body {
  font-family: 'Segoe UI', 'Roboto', sans-serif;
}
```

## 🐛 Troubleshooting

### Error: "Failed to fetch"
- Periksa koneksi internet
- OtakuDesu.blog mungkin sedang maintenance
- Coba restart dev server

### Image tidak tampil
- Pastikan URL gambar valid
- Check browser console untuk CORS errors
- Update remote patterns di `next.config.ts`

### Slow loading
- Implementasi caching lebih baik
- Gunakan ISR (Incremental Static Regeneration)
- Optimize images dengan Image component

## 📝 Implementasi Scraper

### Menambah Scraper Baru

1. **Buat fungsi di `lib/scraper.ts`**:
```typescript
export async function getNewData(page: number = 1) {
  const url = `${BASE_URL}/path/${page}`;
  const html = await fetchHTML(url);
  const $ = cheerio.load(html);
  
  // Parse data
  const items = [];
  $('.selector').each((i, el) => {
    // Extract data
  });
  
  return { items };
}
```

2. **Buat page di `app/newpage/page.tsx`**:
```typescript
import { getNewData } from '@/lib/scraper';

export default async function Page() {
  const data = await getNewData(1);
  return (
    // Render UI
  );
}
```

## ⚠️ Legal Notice

Project ini hanya untuk tujuan pendidikan. Harap gunakan dengan bertanggung jawab dan patuhi:
- Terms of Service dari OtakuDesu.blog
- Copyright content creator
- Rate limiting untuk scraping

## 🤝 Contributing

Kontribusi sangat diterima! Silakan:
1. Fork repository
2. Buat feature branch
3. Commit changes
4. Push to branch
5. Open Pull Request

## 📄 License

MIT License - Bebas untuk digunakan, dimodifikasi, dan didistribusikan.

## 🎯 Roadmap

- [ ] User authentication & favorites
- [ ] Dark/Light mode toggle
- [ ] Offline support dengan Service Workers
- [ ] Integration dengan streaming providers
- [ ] User reviews & ratings
- [ ] Watch history tracking
- [ ] Notification system
- [ ] Admin panel

## 📞 Support

Jika ada pertanyaan atau masalah:
1. Cek dokumentasi di README ini
2. Lihat issues di GitHub
3. Hubungi maintainer

## 🙏 Credits

- **OtakuDesu.blog** - Anime database
- **Cheerio** - HTML parsing
- **Axios** - HTTP client
- **Next.js** - React framework
- **Tailwind CSS** - CSS framework

---

Made with ❤️ by Anime Lovers
