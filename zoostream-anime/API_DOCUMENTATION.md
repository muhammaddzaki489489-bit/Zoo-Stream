# 📚 API Documentation - OtakuDesu Scraper

Complete documentation untuk semua scraper functions yang tersedia.

## Overview

Scraper ini menggunakan **Cheerio** untuk parsing HTML dan **Axios** untuk HTTP requests. Semua fungsi bersifat **asynchronous** dan di-optimize untuk production.

## Base Configuration

```typescript
const BASE_URL = 'https://otakudesu.blog';
const USER_AGENTS = [...]; // Multiple user agents untuk rotation
const TIMEOUT = 30000; // 30 seconds
const RETRIES = 3; // Retry failed requests
```

## 🎬 Main Functions

### 1. `getHome(page: number = 1)`

Mengambil daftar anime terbaru dari homepage.

**Parameters:**
- `page` (number): Nomor halaman (default: 1)

**Returns:**
```typescript
{
  page: 'home',
  url: string,
  items: AnimeCard[],
  pagination: {
    current: number,
    next: string | null,
    hasNext: boolean,
    total: number | null
  }
}
```

**Example Usage:**
```typescript
const data = await getHome(1);
console.log(data.items.length); // Number of anime
console.log(data.pagination.hasNext); // Has next page?
```

**Response Example:**
```json
{
  "page": "home",
  "items": [
    {
      "title": "Demon Slayer",
      "slug": "demon-slayer-kimetsu-no-yaiba",
      "url": "https://otakudesu.blog/anime/demon-slayer-kimetsu-no-yaiba",
      "poster": "https://...",
      "episode": "Episode 12",
      "date": "2024-01-15",
      "day": "Monday"
    }
  ],
  "pagination": {
    "current": 1,
    "next": "https://otakudesu.blog/page/2",
    "hasNext": true,
    "total": 50
  }
}
```

---

### 2. `getOngoing(page: number = 1)`

Mengambil daftar anime yang sedang tayang (ongoing).

**Parameters:**
- `page` (number): Nomor halaman

**Returns:** Same as `getHome()`

**Example Usage:**
```typescript
const ongoingAnime = await getOngoing(1);
```

---

### 3. `getComplete(page: number = 1)`

Mengambil daftar anime yang sudah tamat (complete).

**Parameters:**
- `page` (number): Nomor halaman

**Returns:** Same as `getHome()`

---

### 4. `getSearch(query: string)`

Mencari anime berdasarkan query string.

**Parameters:**
- `query` (string): Judul anime atau kata kunci

**Returns:**
```typescript
{
  page: 'search',
  url: string,
  query: string,
  items: AnimeCard[]
}
```

**Example Usage:**
```typescript
const results = await getSearch('Naruto');
results.items.forEach(anime => {
  console.log(anime.title);
});
```

**Important Notes:**
- Gunakan exact title atau partial title
- Case-insensitive search
- Harap tunggu scraping selesai

---

### 5. `getGenres()`

Mengambil daftar semua genre yang tersedia.

**Returns:**
```typescript
{
  page: 'genres',
  url: string,
  genres: Array<{
    name: string,
    slug: string,
    url: string
  }>
}
```

**Example Usage:**
```typescript
const genreList = await getGenres();
genreList.genres.forEach(genre => {
  console.log(`${genre.name} -> ${genre.slug}`);
});
```

**Sample Output:**
```
Action -> action
Adventure -> adventure
Comedy -> comedy
Drama -> drama
Fantasy -> fantasy
Horror -> horror
...etc
```

---

### 6. `getGenreAnime(slug: string, page: number = 1)`

Mengambil daftar anime berdasarkan genre.

**Parameters:**
- `slug` (string): Genre slug (e.g., 'action', 'comedy')
- `page` (number): Nomor halaman

**Returns:** Same as `getHome()`

**Example Usage:**
```typescript
const actionAnime = await getGenreAnime('action', 1);
const comedyAnime = await getGenreAnime('comedy', 2);
```

---

### 7. `getDetail(slug: string)`

Mengambil informasi detail lengkap tentang anime.

**Parameters:**
- `slug` (string): Anime slug (e.g., 'demon-slayer-kimetsu-no-yaiba')

**Returns:**
```typescript
{
  page: 'detail',
  url: string,
  slug: string,
  title: string,
  poster: string | null,
  synopsis: string | null,
  info: {
    status?: string,
    type?: string,
    studio?: string,
    rating?: string,
    episode?: string,
    rilis?: string,
    genres?: string,
    // ...other info
  },
  episodes: Array<{
    title: string,
    url: string,
    slug: string,
    releaseDate: string | null
  }>,
  recommendations: AnimeCard[]
}
```

**Example Usage:**
```typescript
const detail = await getDetail('demon-slayer-kimetsu-no-yaiba');
console.log(detail.title); // "Demon Slayer"
console.log(detail.episodes.length); // Total episodes
console.log(detail.recommendations); // Similar anime
```

**Response Example:**
```json
{
  "page": "detail",
  "title": "Demon Slayer: Kimetsu no Yaiba",
  "synopsis": "Tanjiro...",
  "info": {
    "status": "Completed",
    "type": "TV",
    "studio": "ufotable",
    "rating": "8.5/10"
  },
  "episodes": [
    {
      "title": "Episode 1: Cruelty",
      "slug": "demon-slayer-kimetsu-no-yaiba-episode-1",
      "releaseDate": "2019-04-06"
    }
  ],
  "recommendations": [...]
}
```

---

### 8. `getEpisode(slug: string)`

Mengambil informasi episode termasuk link download.

**Parameters:**
- `slug` (string): Episode slug (e.g., 'demon-slayer-kimetsu-no-yaiba-episode-1')

**Returns:**
```typescript
{
  page: 'episode',
  url: string,
  slug: string,
  title: string,
  downloads: Array<{
    group: string,
    items: Array<{
      resolution: string | null,
      size: string | null,
      links: Array<{
        host: string,
        url: string
      }>
    }>
  }>,
  nav: {
    prev: string | null,
    all: string | null,
    next: string | null
  }
}
```

**Example Usage:**
```typescript
const episode = await getEpisode('demon-slayer-episode-1');
episode.downloads.forEach(group => {
  console.log(`Download from ${group.group}:`);
  group.items.forEach(item => {
    console.log(`  ${item.resolution} - ${item.size}`);
    item.links.forEach(link => {
      console.log(`    ${link.host}: ${link.url}`);
    });
  });
});
```

**Response Example:**
```json
{
  "title": "Demon Slayer - Episode 1: Cruelty",
  "downloads": [
    {
      "group": "Subtitle Indonesia",
      "items": [
        {
          "resolution": "1080p",
          "size": "1.2 GB",
          "links": [
            {
              "host": "Zippyshare",
              "url": "https://..."
            },
            {
              "host": "Mega",
              "url": "https://..."
            }
          ]
        }
      ]
    }
  ],
  "nav": {
    "prev": null,
    "next": "https://...",
    "all": "https://..."
  }
}
```

---

## 📦 Data Types

### AnimeCard
```typescript
interface AnimeCard {
  title: string;           // Anime title
  url: string;            // Link to anime
  slug: string;           // URL-friendly identifier
  poster: string | null;  // Poster image URL
  episode: string | null; // Current episode info
  day: string | null;     // Release day
  date: string | null;    // Release date
  type?: string;          // Anime type (TV, Movie, etc)
}
```

### PaginationInfo
```typescript
interface PaginationInfo {
  current: number;       // Current page number
  next: string | null;   // Next page URL
  hasNext: boolean;      // Has next page?
  total: number | null;  // Total pages
}
```

---

## 🔧 Advanced Usage

### Handling Errors

```typescript
try {
  const data = await getDetail('invalid-slug');
} catch (error) {
  if (error instanceof Error) {
    console.error('Scraping failed:', error.message);
  }
}
```

### Combining Multiple Requests

```typescript
// Get ongoing and complete anime
const [ongoing, complete] = await Promise.all([
  getOngoing(1),
  getComplete(1)
]);

console.log(`Ongoing: ${ongoing.items.length}`);
console.log(`Complete: ${complete.items.length}`);
```

### Pagination Loop

```typescript
async function getAllPages(getter, maxPages = 5) {
  const allItems = [];
  let page = 1;
  let hasNext = true;

  while (hasNext && page <= maxPages) {
    const data = await getter(page);
    allItems.push(...data.items);
    hasNext = data.pagination.hasNext;
    page++;
  }

  return allItems;
}

// Usage
const allOngoing = await getAllPages(getOngoing, 3);
```

### Caching Results

```typescript
const cache = new Map();

async function getCachedDetail(slug) {
  if (cache.has(slug)) {
    return cache.get(slug);
  }
  
  const data = await getDetail(slug);
  cache.set(slug, data);
  return data;
}
```

---

## ⚠️ Rate Limiting & Best Practices

### Rate Limiting
- Max 3 requests per second
- Use delays between requests
- Respect server capacity

```typescript
// Built-in delay
async function fetchWithDelay(url, delay = 500) {
  await new Promise(r => setTimeout(r, delay));
  return fetchHTML(url);
}
```

### Best Practices

1. **Cache aggressively**
   ```typescript
   // Use ISR (Incremental Static Regeneration)
   const response = await fetch(url, {
     next: { revalidate: 3600 } // Cache 1 hour
   });
   ```

2. **Handle errors gracefully**
   ```typescript
   const data = await getDetail(slug).catch(err => null);
   if (!data) {
     // Fallback UI
   }
   ```

3. **Use pagination wisely**
   ```typescript
   // Don't fetch all pages at once
   const data = await getOngoing(1); // Only first page
   ```

4. **Rotate user agents**
   - Built-in user agent rotation
   - Helps avoid IP blocking

5. **Add request timeouts**
   - Default: 30 seconds
   - Retry 3 times on failure

---

## 🔄 Updating the Scraper

### HTML Structure Changes

Jika OtakuDesu.blog mengubah HTML structure:

1. **Inspect the page**
   - Open Chrome DevTools (F12)
   - Check new CSS selectors

2. **Update selectors in `scraper.ts`**
   ```typescript
   // Old
   const title = $('.jdlrx h1').text();
   
   // New (if structure changed)
   const title = $('.anime-title').text();
   ```

3. **Test thoroughly**
   ```bash
   npm run dev
   # Test the updated function
   ```

---

## 📊 Performance Metrics

### Average Response Times
- `getHome()`: ~1-2 seconds
- `getOngoing()`: ~1-2 seconds
- `getDetail()`: ~2-3 seconds
- `getEpisode()`: ~2-3 seconds
- `getSearch()`: ~2-4 seconds

### Network Optimization
- Parallel requests: ✅ Supported
- Request caching: ✅ Implemented
- Compression: ✅ gzip/brotli
- Keep-alive: ✅ Enabled

---

## 🚀 Integration Examples

### React Component
```typescript
import { useEffect, useState } from 'react';
import { getDetail } from '@/lib/scraper';

export function AnimeDetail({ slug }) {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    getDetail(slug).then(setData);
  }, [slug]);
  
  if (!data) return <div>Loading...</div>;
  return <div>{data.title}</div>;
}
```

### Next.js Server Component
```typescript
import { getDetail } from '@/lib/scraper';

export default async function DetailPage({ params }) {
  const data = await getDetail(params.slug);
  return <div>{data.title}</div>;
}
```

---

## ❓ FAQ

**Q: Apa bedanya dengan API?**
A: Ini adalah web scraper, bukan API. Data diambil dari HTML parsing.

**Q: Apakah legal untuk scraping?**
A: Gunakan dengan tanggung jawab, patuhi robots.txt dan ToS.

**Q: Berapa cepat response time?**
A: Tergantung kecepatan internet dan server. ~2-4 detik umumnya.

**Q: Bagaimana kalau site down?**
A: Error akan ditemui. Implementasi fallback UI.

**Q: Bisakah saya menggunakan ini di production?**
A: Ya, dengan caching dan rate limiting yang baik.

---

**Last Updated:** 2024
**Version:** 1.0.0
