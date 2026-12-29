/**
 * ROOTS EAST AFRICA ADVENTURES — AFRICAN SAFARI JOURNAL DATA REGISTRY
 * ============================================================================
 * FUTURE ARTICLE MANAGEMENT GUIDE:
 * To add, edit, or remove articles on blog.html & blog-post.html:
 * 1. Add a new object inside `window.SAFARI_JOURNAL_ARTICLES` below.
 * 2. Keep `category` matching one of the official filter categories:
 *    - "Wildlife & Primates"
 *    - "Destinations"
 *    - "Safari Experiences"
 *    - "Culture & People"
 *    - "Travel Tips"
 *    - "East African Discoveries"
 * 3. Set `featured: true` on ONE article to display it in the Featured Story slot.
 * 4. For standalone SEO-friendly article URLs (recommended when publishing):
 *    - Duplicate `blog-post.html` and save it with an SEO filename
 *      (for example: "gorilla-trekking-bwindi-story.html").
 *    - Write your full article inside `<div class="article-prose">` in that file.
 *    - Update `url: "gorilla-trekking-bwindi-story.html"` on that article below.
 *    By default, placeholder entries open `blog-post.html?story=<slug>` for preview.
 * ============================================================================
 */

window.SAFARI_JOURNAL_CATEGORIES = [
  "All Stories",
  "Wildlife & Primates",
  "Destinations",
  "Safari Experiences",
  "Culture & People",
  "Travel Tips",
  "East African Discoveries"
];

window.SAFARI_JOURNAL_ARTICLES = [
  {
    id: "placeholder-featured-story",
    slug: "featured-story-placeholder",
    featured: true,
    category: "Wildlife & Primates",
    title: "[Featured Story Title Placeholder] Encounters in East Africa's Rainforests",
    excerpt: "Placeholder story summary — replace this text in blog-data.js with a short 1–2 sentence introduction to your featured East African wildlife or safari article.",
    featuredImage: "images/gor.webp",
    featuredSrcset: "images/responsive/gor-480w.webp 480w, images/responsive/gor-960w.webp 960w, images/responsive/gor-1440w.webp 1440w, images/responsive/gor-1920w.webp 1920w",
    featuredAlt: "Mountain gorilla in lush East African rainforest foliage",
    featuredWidth: 7952,
    featuredHeight: 5304,
    date: "2026-12-01",
    dateDisplay: "Publication Date",
    readingTime: "5 min read",
    url: "blog-post.html?story=featured-story-placeholder"
  },
  {
    id: "placeholder-story-01",
    slug: "wildlife-primates-placeholder",
    featured: false,
    category: "Wildlife & Primates",
    title: "[Article Title Placeholder] Chimpanzee Trails & Forest Canopy Notes",
    excerpt: "Placeholder description — summarise your upcoming primate tracking or conservation field story here when preparing your article for publication.",
    featuredImage: "images/gp.webp",
    featuredSrcset: "images/responsive/gp-480w.webp 480w, images/responsive/gp-960w.webp 960w, images/responsive/gp-1440w.webp 1440w, images/responsive/gp-1920w.webp 1920w",
    featuredAlt: "East African primate habitat and misty green mountain slopes",
    featuredWidth: 6000,
    featuredHeight: 4000,
    date: "2026-11-24",
    dateDisplay: "Publication Date",
    readingTime: "4 min read",
    url: "blog-post.html?story=wildlife-primates-placeholder"
  },
  {
    id: "placeholder-story-02",
    slug: "destinations-placeholder",
    featured: false,
    category: "Destinations",
    title: "[Article Title Placeholder] Lakes, Volcanoes & Scenic Ridges of East Africa",
    excerpt: "Placeholder description — highlight the destination geography, national parks, or regional routes featured in this destination guide.",
    featuredImage: "images/lake kivu.webp",
    featuredSrcset: "images/responsive/lake_kivu-480w.webp 480w, images/responsive/lake_kivu-960w.webp 960w, images/lake%20kivu.webp 1257w",
    featuredAlt: "Tranquil East African lakeshore surrounded by rolling green hills",
    featuredWidth: 1257,
    featuredHeight: 768,
    date: "2026-11-18",
    dateDisplay: "Publication Date",
    readingTime: "6 min read",
    url: "blog-post.html?story=destinations-placeholder"
  },
  {
    id: "placeholder-story-03",
    slug: "safari-experiences-placeholder",
    featured: false,
    category: "Safari Experiences",
    title: "[Article Title Placeholder] Dawn Game Drives Across the Open Savannah",
    excerpt: "Placeholder description — describe the safari activity, boat cruise, walking trail, or wilderness moment covered in this story.",
    featuredImage: "images/giraf2.webp",
    featuredSrcset: "images/responsive/giraf2-480w.webp 480w, images/responsive/giraf2-960w.webp 960w, images/responsive/giraf2-1440w.webp 1440w, images/responsive/giraf2-1920w.webp 1920w",
    featuredAlt: "Giraffes roaming across golden savannah plains in East Africa",
    featuredWidth: 5184,
    featuredHeight: 3456,
    date: "2026-11-10",
    dateDisplay: "Publication Date",
    readingTime: "5 min read",
    url: "blog-post.html?story=safari-experiences-placeholder"
  },
  {
    id: "placeholder-story-04",
    slug: "culture-people-placeholder",
    featured: false,
    category: "Culture & People",
    title: "[Article Title Placeholder] Stories of Heritage, Craft & Local Hospitality",
    excerpt: "Placeholder description — introduce local community traditions, artisan encounters, and cultural perspectives shared along the journey.",
    featuredImage: "imagi/bos.webp",
    featuredSrcset: "imagi/responsive/bos-480w.webp 480w, imagi/responsive/bos-960w.webp 960w, imagi/responsive/bos-1440w.webp 1440w, imagi/responsive/bos-1920w.webp 1920w",
    featuredAlt: "Local guide welcoming travelers in traditional East African cultural attire",
    featuredWidth: 3456,
    featuredHeight: 4608,
    date: "2026-11-02",
    dateDisplay: "Publication Date",
    readingTime: "4 min read",
    url: "blog-post.html?story=culture-people-placeholder"
  },
  {
    id: "placeholder-story-05",
    slug: "travel-tips-placeholder",
    featured: false,
    category: "Travel Tips",
    title: "[Article Title Placeholder] Planning & Seasonal Preparation for Travellers",
    excerpt: "Placeholder description — share practical packing advice, permit timing, health notes, and travel logistics for visitors from Europe, the UK, and USA.",
    featuredImage: "images/gorila.webp",
    featuredSrcset: "images/responsive/gorila-480w.webp 480w, images/responsive/gorila-960w.webp 960w, images/responsive/gorila-1440w.webp 1440w, images/responsive/gorila-1920w.webp 1920w",
    featuredAlt: "Gorilla trekking trail through dense East African forest canopy",
    featuredWidth: 5532,
    featuredHeight: 4425,
    date: "2026-10-25",
    dateDisplay: "Publication Date",
    readingTime: "7 min read",
    url: "blog-post.html?story=travel-tips-placeholder"
  },
  {
    id: "placeholder-story-06",
    slug: "east-african-discoveries-placeholder",
    featured: false,
    category: "East African Discoveries",
    title: "[Article Title Placeholder] Hidden Trails & Ancient Rainforests of the Albertine Rift",
    excerpt: "Placeholder description — feature lesser-known landscapes, biodiversity notes, and hidden gems across Uganda and Rwanda.",
    featuredImage: "images/nyungwehero.webp",
    featuredSrcset: "images/responsive/nyungwehero-480w.webp 480w, images/responsive/nyungwehero-960w.webp 960w, images/nyungwehero.webp 1286w",
    featuredAlt: "Canopy walkway suspended high above lush East African mountain forest",
    featuredWidth: 1286,
    featuredHeight: 768,
    date: "2026-10-16",
    dateDisplay: "Publication Date",
    readingTime: "5 min read",
    url: "blog-post.html?story=east-african-discoveries-placeholder"
  },
  {
    id: "placeholder-story-07",
    slug: "destinations-savannah-placeholder",
    featured: false,
    category: "Destinations",
    title: "[Article Title Placeholder] Wetland Channels & Birdlife Beyond the Savannah",
    excerpt: "Placeholder description — spotlight East African wetland reserves, crater lakes, and cross-border wildlife sanctuaries.",
    featuredImage: "images/Akageranp.webp",
    featuredSrcset: "images/responsive/Akageranp-480w.webp 480w, images/responsive/Akageranp-960w.webp 960w, images/Akageranp.webp 1258w",
    featuredAlt: "Scenic savannah hills and lakes of Akagera National Park",
    featuredWidth: 1258,
    featuredHeight: 768,
    date: "2026-10-08",
    dateDisplay: "Publication Date",
    readingTime: "4 min read",
    url: "blog-post.html?story=destinations-savannah-placeholder"
  },
  {
    id: "placeholder-story-08",
    slug: "safari-waterways-placeholder",
    featured: false,
    category: "Safari Experiences",
    title: "[Article Title Placeholder] Afternoon Boat Cruises & Wildlife Along the Shore",
    excerpt: "Placeholder description — highlight river cruises, hippo channels, and sunset photographic excursions for upcoming stories.",
    featuredImage: "images/kob.webp",
    featuredSrcset: "images/responsive/kob-480w.webp 480w, images/responsive/kob-960w.webp 960w, images/responsive/kob-1440w.webp 1440w, images/responsive/kob-1920w.webp 1920w",
    featuredAlt: "Ugandan kob antelope standing alert in golden savannah grass",
    featuredWidth: 6016,
    featuredHeight: 4016,
    date: "2026-09-29",
    dateDisplay: "Publication Date",
    readingTime: "5 min read",
    url: "blog-post.html?story=safari-waterways-placeholder"
  }
];
