/**
 * ROOTS EAST AFRICA ADVENTURES — AFRICAN SAFARI JOURNAL SCRIPT
 * Handles blog listing search, category filters, Load More pagination,
 * newsletter preparation state, deep-link category/story support, and
 * individual article template hydration & social sharing.
 */

document.addEventListener('DOMContentLoaded', () => {
  const articles = Array.isArray(window.SAFARI_JOURNAL_ARTICLES)
    ? window.SAFARI_JOURNAL_ARTICLES
    : [];

  // Safely escape HTML when rendering dynamic strings
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function buildArticleCardHTML(article) {
    const srcsetAttr = article.featuredSrcset
      ? `srcset="${escapeHtml(article.featuredSrcset)}" sizes="(max-width: 768px) 92vw, (max-width: 1080px) 46vw, 380px"`
      : '';
    return `
      <article class="blog-card" data-category="${escapeHtml(article.category)}">
        <a href="${escapeHtml(article.url)}" class="blog-card-media-link" aria-label="${escapeHtml(article.title)}">
          <img
            src="${escapeHtml(article.featuredImage)}"
            ${srcsetAttr}
            alt="${escapeHtml(article.featuredAlt)}"
            class="blog-card-img"
            width="${Number(article.featuredWidth) || 1200}"
            height="${Number(article.featuredHeight) || 800}"
            loading="lazy"
            decoding="async"
          >
        </a>
        <div class="blog-card-body">
          <div class="blog-card-top">
            <span class="journal-category-badge">${escapeHtml(article.category)}</span>
          </div>
          <h3 class="blog-card-title">
            <a href="${escapeHtml(article.url)}">${escapeHtml(article.title)}</a>
          </h3>
          <p class="blog-card-excerpt">${escapeHtml(article.excerpt)}</p>
          <div class="blog-card-footer">
            <div class="journal-meta-row">
              <span class="journal-meta-item">
                <i class="fa-regular fa-calendar" aria-hidden="true"></i>
                <time datetime="${escapeHtml(article.date)}">${escapeHtml(article.dateDisplay)}</time>
              </span>
              <span class="journal-meta-item">
                <i class="fa-regular fa-clock" aria-hidden="true"></i>
                <span>${escapeHtml(article.readingTime)}</span>
              </span>
            </div>
            <a href="${escapeHtml(article.url)}" class="blog-card-read-link">
              Read Article <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
            </a>
          </div>
        </div>
      </article>
    `;
  }

  // =========================================================================
  // 1. BLOG INDEX PAGE LOGIC (blog.html)
  // =========================================================================
  const blogGrid = document.getElementById('blog-articles-grid');
  if (blogGrid && articles.length > 0) {
    const featuredContainer = document.getElementById('featured-story-container');
    const searchInput = document.getElementById('blog-search-input');
    const searchClearBtn = document.getElementById('blog-search-clear');
    const categoryButtons = document.querySelectorAll('.blog-category-btn');
    const resultsStatus = document.getElementById('blog-results-status');
    const noResultsBox = document.getElementById('blog-no-results');
    const resetFiltersBtn = document.getElementById('blog-reset-btn');
    const paginationWrap = document.getElementById('blog-pagination-wrap');
    const paginationCount = document.getElementById('blog-pagination-count');
    const progressFill = document.getElementById('blog-progress-fill');
    const loadMoreBtn = document.getElementById('blog-load-more-btn');

    const PAGE_SIZE = 6;
    let activeCategory = 'All Stories';
    let searchQuery = '';
    let visibleLimit = PAGE_SIZE;

    const featuredStory = articles.find(a => a.featured) || articles[0];

    // Check URL query parameter for deep-linked category filter (?category=...)
    const urlParams = new URLSearchParams(window.location.search);
    const paramCategory = urlParams.get('category');
    if (paramCategory) {
      const matchingBtn = Array.from(categoryButtons).find(
        btn => btn.getAttribute('data-category') === paramCategory
      );
      if (matchingBtn) {
        activeCategory = paramCategory;
        categoryButtons.forEach(btn => {
          const isMatch = btn === matchingBtn;
          btn.classList.toggle('is-active', isMatch);
          btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
        });
      }
    }

    // Render Featured Story card from data registry
    function renderFeaturedStory() {
      if (!featuredContainer || !featuredStory) return;
      const srcsetAttr = featuredStory.featuredSrcset
        ? `srcset="${escapeHtml(featuredStory.featuredSrcset)}" sizes="(max-width: 1080px) 94vw, 680px"`
        : '';
      featuredContainer.innerHTML = `
        <article class="featured-story-card">
          <div class="featured-story-media">
            <img
              src="${escapeHtml(featuredStory.featuredImage)}"
              ${srcsetAttr}
              alt="${escapeHtml(featuredStory.featuredAlt)}"
              class="featured-story-img"
              width="${Number(featuredStory.featuredWidth) || 1200}"
              height="${Number(featuredStory.featuredHeight) || 800}"
              loading="eager"
              decoding="async"
            >
            <span class="featured-story-tag">Featured Story</span>
          </div>
          <div class="featured-story-body">
            <div>
              <span class="journal-category-badge">${escapeHtml(featuredStory.category)}</span>
            </div>
            <h2 class="featured-story-title">
              <a href="${escapeHtml(featuredStory.url)}">${escapeHtml(featuredStory.title)}</a>
            </h2>
            <p class="featured-story-excerpt">${escapeHtml(featuredStory.excerpt)}</p>
            <div class="journal-meta-row">
              <span class="journal-meta-item">
                <i class="fa-regular fa-calendar" aria-hidden="true"></i>
                <time datetime="${escapeHtml(featuredStory.date)}">${escapeHtml(featuredStory.dateDisplay)}</time>
              </span>
              <span class="journal-meta-item">
                <i class="fa-regular fa-clock" aria-hidden="true"></i>
                <span>${escapeHtml(featuredStory.readingTime)}</span>
              </span>
            </div>
            <div class="featured-story-actions">
              <a href="${escapeHtml(featuredStory.url)}" class="btn-read-story">
                <span>Read Story</span>
                <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
              </a>
            </div>
          </div>
        </article>
      `;
    }

    function getFilteredArticles() {
      const normalizedQuery = searchQuery.trim().toLowerCase();
      const isDefaultUnfiltered = activeCategory === 'All Stories' && !normalizedQuery;

      return articles.filter(article => {
        // In default unfiltered view, Featured Story stays in the hero feature slot above
        if (isDefaultUnfiltered && featuredStory && article.id === featuredStory.id) {
          return false;
        }
        const categoryMatch =
          activeCategory === 'All Stories' || article.category === activeCategory;
        if (!categoryMatch) return false;

        if (!normalizedQuery) return true;
        const searchable = `${article.title} ${article.category} ${article.excerpt} ${article.featuredAlt}`.toLowerCase();
        return normalizedQuery.split(/\s+/).every(term => searchable.includes(term));
      });
    }

    function renderGrid() {
      const filtered = getFilteredArticles();
      const total = filtered.length;
      const toShow = filtered.slice(0, visibleLimit);

      if (resultsStatus) {
        if (total === 0) {
          resultsStatus.textContent = 'No matching stories';
        } else {
          const suffix = total === 1 ? 'story' : 'stories';
          resultsStatus.textContent = `${total} ${suffix} available`;
        }
      }

      if (total === 0) {
        blogGrid.innerHTML = '';
        if (noResultsBox) noResultsBox.style.display = 'block';
        if (paginationWrap) paginationWrap.style.display = 'none';
        return;
      }

      if (noResultsBox) noResultsBox.style.display = 'none';
      blogGrid.innerHTML = toShow.map(buildArticleCardHTML).join('');

      if (paginationWrap) {
        paginationWrap.style.display = 'flex';
        const shownCount = toShow.length;
        if (paginationCount) {
          paginationCount.textContent = `Showing ${shownCount} of ${total} ${total === 1 ? 'article' : 'articles'}`;
        }
        if (progressFill) {
          const pct = Math.min(100, Math.round((shownCount / total) * 100));
          progressFill.style.width = `${pct}%`;
        }
        if (loadMoreBtn) {
          loadMoreBtn.style.display = shownCount < total ? 'inline-flex' : 'none';
        }
      }
    }

    renderFeaturedStory();
    renderGrid();

    // Category filter click listeners
    categoryButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-category') || 'All Stories';
        visibleLimit = PAGE_SIZE;

        categoryButtons.forEach(other => {
          const isCurrent = other === btn;
          other.classList.toggle('is-active', isCurrent);
          other.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
        });

        renderGrid();
      });
    });

    // Live search listeners
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        searchQuery = searchInput.value;
        visibleLimit = PAGE_SIZE;
        if (searchClearBtn) {
          searchClearBtn.classList.toggle('is-visible', searchQuery.trim().length > 0);
        }
        renderGrid();
      });

      searchInput.addEventListener('keydown', e => {
        if (e.key === 'Escape' && searchInput.value) {
          searchInput.value = '';
          searchQuery = '';
          visibleLimit = PAGE_SIZE;
          if (searchClearBtn) searchClearBtn.classList.remove('is-visible');
          renderGrid();
        }
      });
    }

    if (searchClearBtn && searchInput) {
      searchClearBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchQuery = '';
        visibleLimit = PAGE_SIZE;
        searchClearBtn.classList.remove('is-visible');
        searchInput.focus();
        renderGrid();
      });
    }

    if (resetFiltersBtn) {
      resetFiltersBtn.addEventListener('click', () => {
        activeCategory = 'All Stories';
        searchQuery = '';
        visibleLimit = PAGE_SIZE;
        if (searchInput) searchInput.value = '';
        if (searchClearBtn) searchClearBtn.classList.remove('is-visible');
        categoryButtons.forEach(btn => {
          const isAll = btn.getAttribute('data-category') === 'All Stories';
          btn.classList.toggle('is-active', isAll);
          btn.setAttribute('aria-pressed', isAll ? 'true' : 'false');
        });
        renderGrid();
      });
    }

    if (loadMoreBtn) {
      loadMoreBtn.addEventListener('click', () => {
        visibleLimit += PAGE_SIZE;
        renderGrid();
      });
    }
  }

  // =========================================================================
  // 2. NEWSLETTER FORM (PREPARED FOR FUTURE EMAIL-SERVICE INTEGRATION)
  // =========================================================================
  const newsletterForm = document.getElementById('blog-newsletter-form');
  if (newsletterForm) {
    const emailInput = document.getElementById('newsletter-email');
    const statusBox = document.getElementById('newsletter-status-message');

    newsletterForm.addEventListener('submit', e => {
      const configuredAction = (newsletterForm.getAttribute('action') || '').trim();
      const emailVal = emailInput ? emailInput.value.trim() : '';
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(emailVal)) {
        e.preventDefault();
        if (statusBox) {
          statusBox.innerHTML = 'Please enter a valid email address.';
          statusBox.classList.add('is-visible');
        }
        if (emailInput) emailInput.focus();
        return;
      }

      // If no external email provider endpoint is wired yet, do not fake a subscription.
      if (!configuredAction || configuredAction === '#') {
        e.preventDefault();
        if (statusBox) {
          statusBox.innerHTML =
            'Newsletter sign-up is ready to connect to your email provider. In the meantime, you can reach our team directly on the <a href="contact.html">Contact page</a>.';
          statusBox.classList.add('is-visible');
        }
      }
    });
  }

  // =========================================================================
  // 3. INDIVIDUAL ARTICLE PAGE TEMPLATE HYDRATION (blog-post.html)
  // =========================================================================
  const articlePageRoot = document.getElementById('article-page-root');
  if (articlePageRoot) {
    const params = new URLSearchParams(window.location.search);
    const storySlug = params.get('story');
    const matchedArticle = storySlug
      ? articles.find(a => a.slug === storySlug || a.id === storySlug)
      : null;

    const currentArticle = matchedArticle || articles[0];

    if (currentArticle && matchedArticle) {
      document.title = `${currentArticle.title} | The African Safari Journal`;

      const catBadge = document.getElementById('article-category-badge');
      const crumbCat = document.getElementById('article-crumb-category');
      const crumbTitle = document.getElementById('article-crumb-title');
      const postTitle = document.getElementById('article-post-title');
      const leadSummary = document.getElementById('article-lead-summary');
      const postDate = document.getElementById('article-post-date');
      const postReadTime = document.getElementById('article-reading-time');
      const heroImg = document.getElementById('article-hero-img');
      const heroCaption = document.getElementById('article-hero-caption');

      if (catBadge) catBadge.textContent = currentArticle.category;
      if (crumbCat) {
        crumbCat.textContent = currentArticle.category;
        crumbCat.href = `blog.html?category=${encodeURIComponent(currentArticle.category)}`;
      }
      if (crumbTitle) crumbTitle.textContent = currentArticle.title;
      if (postTitle) postTitle.textContent = currentArticle.title;
      if (leadSummary) leadSummary.textContent = currentArticle.excerpt;
      if (postDate) {
        postDate.textContent = currentArticle.dateDisplay;
        postDate.setAttribute('datetime', currentArticle.date);
      }
      if (postReadTime) postReadTime.textContent = currentArticle.readingTime;

      if (heroImg) {
        heroImg.src = currentArticle.featuredImage;
        if (currentArticle.featuredSrcset) {
          heroImg.srcset = currentArticle.featuredSrcset;
        }
        heroImg.alt = currentArticle.featuredAlt || currentArticle.title;
        if (currentArticle.featuredWidth) heroImg.width = currentArticle.featuredWidth;
        if (currentArticle.featuredHeight) heroImg.height = currentArticle.featuredHeight;
      }
      if (heroCaption) {
        heroCaption.textContent =
          `Photograph placeholder: ${currentArticle.featuredAlt || 'East African safari landscape'} — replace with your own photo credit and caption.`;
      }

      // Update JSON-LD structured data block dynamically if present
      const ldEl = document.getElementById('article-structured-data');
      if (ldEl) {
        try {
          const ldData = JSON.parse(ldEl.textContent);
          ldData.headline = currentArticle.title;
          ldData.description = currentArticle.excerpt;
          ldData.datePublished = currentArticle.date;
          ldData.articleSection = currentArticle.category;
          ldEl.textContent = JSON.stringify(ldData, null, 2);
        } catch (err) {
          // Ignore malformed template JSON if edited manually
        }
      }
    }

    // Related Articles Grid (up to 3 articles, prioritizing matching category)
    const relatedGrid = document.getElementById('article-related-grid');
    if (relatedGrid && articles.length > 0) {
      const others = articles.filter(a => !currentArticle || a.slug !== currentArticle.slug);
      const sameCategory = currentArticle
        ? others.filter(a => a.category === currentArticle.category)
        : [];
      const differentCategory = currentArticle
        ? others.filter(a => a.category !== currentArticle.category)
        : others;
      const relatedList = [...sameCategory, ...differentCategory].slice(0, 3);
      relatedGrid.innerHTML = relatedList.map(buildArticleCardHTML).join('');
    }

    // Social Sharing Buttons
    const shareTitle = document.getElementById('article-post-title')
      ? document.getElementById('article-post-title').textContent.trim()
      : document.title;
    const shareUrl = window.location.href;
    const encodedUrl = encodeURIComponent(shareUrl);
    const encodedTitle = encodeURIComponent(shareTitle);

    const shareFb = document.getElementById('share-facebook');
    const shareX = document.getElementById('share-x');
    const shareWa = document.getElementById('share-whatsapp');
    const shareEmail = document.getElementById('share-email');
    const shareCopy = document.getElementById('share-copy');

    if (shareFb) {
      shareFb.href = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
    }
    if (shareX) {
      shareX.href = `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`;
    }
    if (shareWa) {
      shareWa.href = `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`;
    }
    if (shareEmail) {
      shareEmail.href = `mailto:?subject=${encodedTitle}&body=${encodedUrl}`;
    }

    if (shareCopy) {
      shareCopy.addEventListener('click', () => {
        const labelSpan = shareCopy.querySelector('span');
        const originalText = labelSpan ? labelSpan.textContent : 'Copy Link';

        const showCopied = () => {
          if (labelSpan) labelSpan.textContent = 'Link Copied';
          setTimeout(() => {
            if (labelSpan) labelSpan.textContent = originalText;
          }, 2200);
        };

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(shareUrl).then(showCopied).catch(() => {});
        } else {
          const tempInput = document.createElement('input');
          tempInput.value = shareUrl;
          document.body.appendChild(tempInput);
          tempInput.select();
          try {
            document.execCommand('copy');
            showCopied();
          } catch (err) {
            // Clipboard fallback unavailable
          }
          document.body.removeChild(tempInput);
        }
      });
    }
  }
});
