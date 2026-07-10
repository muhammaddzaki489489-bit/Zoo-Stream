import axios from 'axios';
import * as cheerio from 'cheerio';
import https from 'https';

const BASE_URL = 'https://otakudesu.blog';

const USER_AGENTS = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36',
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
];

let uaIndex = 0;

function getRandomUA() {
  const ua = USER_AGENTS[uaIndex % USER_AGENTS.length];
  uaIndex++;
  return ua;
}

function getHeaders(ref = BASE_URL) {
  return {
    'User-Agent': getRandomUA(),
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
    'Accept-Language': 'id-ID,id;q=0.9,en-US;q=0.8,en;q=0.7',
    'Accept-Encoding': 'gzip, deflate, br',
    'Referer': ref,
    'Cache-Control': 'no-cache',
    'DNT': '1',
    'Connection': 'keep-alive'
  };
}

async function fetchHTML(url: string, retries = 3): Promise<string> {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await axios.get(url, {
        headers: getHeaders(url),
        timeout: 30000,
        httpsAgent: new https.Agent({ rejectUnauthorized: false })
      });
      return response.data;
    } catch (error) {
      if (i < retries - 1) {
        await new Promise(r => setTimeout(r, Math.random() * 2000 + 1000));
      } else {
        throw error;
      }
    }
  }
  throw new Error(`Failed to fetch ${url}`);
}

export interface AnimeCard {
  title: string;
  url: string;
  slug: string;
  poster: string | null;
  episode: string | null;
  day: string | null;
  date: string | null;
  type?: string;
}

export interface PaginationInfo {
  current: number;
  next: string | null;
  hasNext: boolean;
  total: number | null;
}

// Parse pagination from cheerio DOM
function parsePagination($: cheerio.CheerioAPI, baseUrl: string): PaginationInfo {
  const result: PaginationInfo = { current: 1, next: null, hasNext: false, total: null };
  const pageLinks: { text: string; href: string }[] = [];

  $('.pagination a, .pagination span, .page-numbers, .pagenavix a, .pagenavix span').each((i, el) => {
    const href = $(el).attr('href');
    const text = $(el).text().trim();
    if (href) pageLinks.push({ text, href });
  });

  const numbers = pageLinks
    .filter(l => /^\d+$/.test(l.text))
    .map(l => parseInt(l.text));

  if (numbers.length) result.total = Math.max(...numbers);

  const current = $('.pagination .page-numbers.current, .pagenavix .page-numbers.current').first();
  if (current.length) {
    const t = current.text().trim();
    if (/^\d+$/.test(t)) result.current = parseInt(t);
  }

  if (result.total && result.current < result.total) {
    result.hasNext = true;
    const nextLink = pageLinks.find(
      l => l.text === 'Next' || l.text === '»' || l.text.toLowerCase().includes('next')
    );
    if (nextLink?.href) {
      result.next = nextLink.href.startsWith('http') ? nextLink.href : BASE_URL + nextLink.href;
    }
  }

  return result;
}

// Parse anime card from detpost structure
function parseCardDetpost($: cheerio.CheerioAPI, element: cheerio.Element, baseUrl: string): AnimeCard | null {
  const $el = $(element);
  const link = $el.find('.thumb a').attr('href');
  const title = $el.find('.jdlflm').text().trim();
  const poster = $el.find('.thumbz img').attr('src') || null;
  const episode = $el.find('.epz').text().trim() || null;
  const day = $el.find('.epztipe').text().trim() || null;
  const date = $el.find('.newnime').text().trim() || null;

  if (!link || !title) return null;

  const slug = link.replace(/^\/anime\/([^/]+)\/?$/, '$1');

  return {
    title,
    url: link.startsWith('http') ? link : BASE_URL + link,
    slug,
    poster: poster ? (poster.startsWith('http') ? poster : 'https:' + poster) : null,
    episode,
    day,
    date
  };
}

// Parse anime card from col-anime structure
function parseCardColAnime($: cheerio.CheerioAPI, element: cheerio.Element): AnimeCard | null {
  const $el = $(element);
  const link = $el.find('.col-anime-title a').attr('href');
  const title = $el.find('.col-anime-title a').text().trim();
  const poster = $el.find('.col-anime-cover img').attr('src') || null;

  if (!link || !title) return null;

  const slug = link.replace(/^\/anime\/([^/]+)\/?$/, '$1');

  return {
    title,
    url: link.startsWith('http') ? link : BASE_URL + link,
    slug,
    poster: poster ? (poster.startsWith('http') ? poster : 'https:' + poster) : null,
    episode: null,
    day: null,
    date: null
  };
}

export async function getHome(page: number = 1) {
  const url = page === 1 ? `${BASE_URL}/` : `${BASE_URL}/page/${page}/`;
  const html = await fetchHTML(url);
  const $ = cheerio.load(html);

  const items: AnimeCard[] = [];
  $('.detpost:has(.epz:contains("Episode"))').each((i, el) => {
    const card = parseCardDetpost($, el, BASE_URL);
    if (card) items.push(card);
  });

  const pagination = parsePagination($, BASE_URL);

  return {
    page: 'home',
    url,
    items,
    pagination
  };
}

export async function getOngoing(page: number = 1) {
  const url = page === 1 ? `${BASE_URL}/ongoing-anime/` : `${BASE_URL}/ongoing-anime/page/${page}/`;
  const html = await fetchHTML(url);
  const $ = cheerio.load(html);

  const items: AnimeCard[] = [];
  $('.detpost').each((i, el) => {
    const card = parseCardDetpost($, el, BASE_URL);
    if (card) items.push(card);
  });

  const pagination = parsePagination($, BASE_URL);

  return {
    page: 'ongoing',
    url,
    items,
    pagination
  };
}

export async function getComplete(page: number = 1) {
  const url = page === 1 ? `${BASE_URL}/complete-anime/` : `${BASE_URL}/complete-anime/page/${page}/`;
  const html = await fetchHTML(url);
  const $ = cheerio.load(html);

  const items: AnimeCard[] = [];
  $('.detpost').each((i, el) => {
    const card = parseCardDetpost($, el, BASE_URL);
    if (card) items.push(card);
  });

  const pagination = parsePagination($, BASE_URL);

  return {
    page: 'complete',
    url,
    items,
    pagination
  };
}

export async function getSearch(query: string) {
  const url = `${BASE_URL}/?s=${encodeURIComponent(query)}&post_type=anime`;
  const html = await fetchHTML(url);
  const $ = cheerio.load(html);

  const items: AnimeCard[] = [];
  $('.chivsrc li').each((i, el) => {
    const $el = $(el);
    const link = $el.find('h2 a').attr('href');
    const title = $el.find('h2 a').text().trim();
    const poster = $el.find('img').attr('src') || null;

    if (link && title) {
      const slug = link.replace(/^\/anime\/([^/]+)\/?$/, '$1');
      items.push({
        title,
        url: link.startsWith('http') ? link : BASE_URL + link,
        slug,
        poster: poster ? (poster.startsWith('http') ? poster : 'https:' + poster) : null,
        episode: null,
        day: null,
        date: null
      });
    }
  });

  return {
    page: 'search',
    url,
    query,
    items
  };
}

export async function getGenres() {
  const url = `${BASE_URL}/genre-list/`;
  const html = await fetchHTML(url);
  const $ = cheerio.load(html);

  const genres: { name: string; slug: string; url: string }[] = [];
  $('.genres li a').each((i, el) => {
    const $el = $(el);
    const name = $el.text().trim();
    const link = $el.attr('href');
    if (name && link) {
      const slug = link.replace(/\/genres\/([^/]+)\/?/, '$1');
      genres.push({
        name,
        slug,
        url: link.startsWith('http') ? link : BASE_URL + link
      });
    }
  });

  return {
    page: 'genres',
    url,
    genres
  };
}

export async function getGenreAnime(slug: string, page: number = 1) {
  const url = page === 1 ? `${BASE_URL}/genres/${slug}/` : `${BASE_URL}/genres/${slug}/page/${page}/`;
  const html = await fetchHTML(url);
  const $ = cheerio.load(html);

  const items: AnimeCard[] = [];
  $('.col-anime-con').each((i, el) => {
    const card = parseCardColAnime($, el);
    if (card) items.push(card);
  });

  const pagination = parsePagination($, BASE_URL);

  return {
    page: 'genre',
    url,
    slug,
    items,
    pagination
  };
}

export async function getDetail(slug: string) {
  const url = `${BASE_URL}/anime/${slug}/`;
  const html = await fetchHTML(url);
  const $ = cheerio.load(html);

  const title = $('.jdlrx h1').text().trim() || $('title').text().trim();
  const poster = $('.fotoanime img').attr('src');
  const synopsis = $('.sinopc p').text().trim() || null;

  const info: Record<string, string> = {};
  $('.infozin .infozingle p').each((i, el) => {
    const $el = $(el);
    const text = $el.text().trim();
    if (text.includes('Genre')) {
      const genreLinks = $el.find('a').map((_, a) => $(a).text()).get();
      info.genres = genreLinks.join(', ');
      return;
    }
    const parts = text.split(':');
    if (parts.length >= 2) {
      const key = parts[0].replace(/\s/g, '_').toLowerCase();
      const value = parts.slice(1).join(':').trim();
      if (key) info[key] = value;
    }
  });

  const episodes: { title: string; url: string; slug: string; releaseDate: string | null }[] = [];
  $('.episodelist ul li').each((i, el) => {
    const $el = $(el);
    const $a = $el.find('a');
    const title = $a.text().trim();
    const href = $a.attr('href');
    const date = $el.find('.zeebr').text().trim() || null;

    if (href && title) {
      const episodeSlug = href.replace(/^\/episode\/([^/]+)\/?$/, '$1');
      episodes.push({
        title,
        url: href.startsWith('http') ? href : BASE_URL + href,
        slug: episodeSlug,
        releaseDate: date
      });
    }
  });

  const recommendations: AnimeCard[] = [];
  $('.isi-recommend-anime-series .isi-konten').each((i, el) => {
    const $el = $(el);
    const link = $el.find('.judul-anime a').attr('href');
    const titleRec = $el.find('.judul-anime a').text().trim();
    const posterRec = $el.find('.gambar-konten img').attr('src');

    if (link && titleRec) {
      const recSlug = link.replace(/^\/anime\/([^/]+)\/?$/, '$1');
      recommendations.push({
        title: titleRec,
        url: link.startsWith('http') ? link : BASE_URL + link,
        slug: recSlug,
        poster: posterRec ? (posterRec.startsWith('http') ? posterRec : 'https:' + posterRec) : null,
        episode: null,
        day: null,
        date: null
      });
    }
  });

  return {
    page: 'detail',
    url,
    slug,
    title,
    poster: poster ? (poster.startsWith('http') ? poster : 'https:' + poster) : null,
    synopsis,
    info,
    episodes,
    recommendations
  };
}

export async function getEpisode(slug: string) {
  const url = `${BASE_URL}/episode/${slug}/`;
  const html = await fetchHTML(url);
  const $ = cheerio.load(html);

  const title = $('h1.posttl').text().trim() || $('title').text().trim();

  const downloads: { group: string; items: { resolution: string | null; size: string | null; links: { host: string; url: string }[] }[] }[] = [];

  $('.download ul').each((i, ul) => {
    const $ul = $(ul);
    const group = $ul.prev('h4').text().trim() || $ul.prev('strong').text().trim() || 'Download';
    const items: { resolution: string | null; size: string | null; links: { host: string; url: string }[] }[] = [];

    $ul.find('li').each((j, li) => {
      const $li = $(li);
      const resolution = $li.find('strong').text().trim() || null;
      const size = $li.find('i').text().trim() || null;
      const links: { host: string; url: string }[] = [];

      $li.find('a').each((k, a) => {
        const $a = $(a);
        const href = $a.attr('href');
        if (href) {
          links.push({
            host: $a.text().trim(),
            url: href
          });
        }
      });

      if (links.length) items.push({ resolution, size, links });
    });

    if (items.length) downloads.push({ group, items });
  });

  const nav = {
    prev: $('.prevnext .flir a:first-child').attr('href') || null,
    all: $('.prevnext .flir a:contains("See All")').attr('href') || null,
    next: $('.prevnext .flir a:last-child').attr('href') || null
  };

  return {
    page: 'episode',
    url,
    slug,
    title,
    downloads,
    nav
  };
}
