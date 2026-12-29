/**
 * ROOTS EAST AFRICA ADVENTURES — AFRICAN SAFARI JOURNAL DATA REGISTRY
 * ============================================================================
 * FUTURE ARTICLE MANAGEMENT GUIDE:
 * To add, edit, or remove articles on blog.html & blog-post.html:
 * 1. Add or edit an entry inside `window.SAFARI_JOURNAL_ARTICLES` below.
 * 2. Assign `country` as either "Uganda" or "Rwanda".
 * 3. Keep `category` concise (e.g., "Wildlife & Primates", "Destinations",
 *    "Safari Experiences", "Culture & People", "Travel Tips").
 * 4. Set `featured: true` on ONE article to highlight it in the Featured Story slot.
 * 5. Keep descriptions concise (one short sentence works best).
 * 6. For standalone SEO-friendly URLs when publishing:
 *    - Duplicate `blog-post.html` with an SEO filename.
 *    - Add your full written article inside `<div class="article-prose">`.
 *    - Point `url` below to that file.
 * ============================================================================
 */

window.SAFARI_JOURNAL_COUNTRIES = [
  "All Countries",
  "Uganda",
  "Rwanda"
];

window.SAFARI_JOURNAL_ARTICLES = [
  {
    id: "placeholder-featured-story",
    slug: "featured-story-placeholder",
    featured: true,
    country: "Uganda",
    category: "Wildlife & Primates",
    title: "Into East Africa's Mountain Rainforests",
    excerpt: "Sample featured story introduction exploring Uganda and Rwanda's mist-covered gorilla habitats.",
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
    country: "Uganda",
    category: "Wildlife & Primates",
    title: "Chimpanzee Trails & Forest Canopy Notes",
    excerpt: "A brief placeholder summary for your upcoming primate tracking feature.",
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
    country: "Rwanda",
    category: "Destinations",
    title: "Lakes & Rolling Hills of East Africa",
    excerpt: "A short placeholder overview for a regional lakes and highland destination guide.",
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
    country: "Uganda",
    category: "Safari Experiences",
    title: "Dawn Game Drives Across the Savannah",
    excerpt: "A short placeholder summary introducing classic East African wildlife drives.",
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
    country: "Uganda",
    category: "Culture & People",
    title: "Heritage, Craft & Local Hospitality",
    excerpt: "A brief placeholder note highlighting community traditions and cultural encounters.",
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
    country: "Uganda",
    category: "Travel Tips",
    title: "Seasonal Packing & Trail Preparation",
    excerpt: "A short placeholder overview for practical safari planning and packing tips.",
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
    country: "Rwanda",
    category: "East African Discoveries",
    title: "Canopy Trails of the Albertine Rift",
    excerpt: "A concise placeholder teaser for hidden rainforests and mountain landscapes.",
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
    country: "Rwanda",
    category: "Destinations",
    title: "Wetland Lakes & Plains of Akagera",
    excerpt: "A short placeholder note covering savannah plains and quiet lakeside wildlife.",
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
    country: "Uganda",
    category: "Safari Experiences",
    title: "Afternoon Boat Cruises Along the Channel",
    excerpt: "A brief placeholder summary for river safaris and shoreline wildlife photography.",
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
