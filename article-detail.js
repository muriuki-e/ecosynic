(() => {
  const status = document.querySelector('#article-detail-status');
  const container = document.querySelector('#article-detail');
  const articleId = new URLSearchParams(location.search).get('id');

  function formatDate(date) {
    return new Intl.DateTimeFormat(undefined, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00.000Z`));
  }

  function youtubeVideoId(value) {
    if (typeof value !== 'string' || !value) return '';
    try {
      const url = new URL(value);
      if (!['https:', 'http:'].includes(url.protocol)) return '';
      const host = url.hostname.toLowerCase().replace(/^www\./, '');
      const id = host === 'youtu.be'
        ? url.pathname.split('/').filter(Boolean)[0]
        : host === 'youtube.com' || host === 'm.youtube.com'
          ? url.pathname === '/watch' ? url.searchParams.get('v') : url.pathname.match(/^\/(?:embed|shorts)\/([A-Za-z0-9_-]{11})\/?$/)?.[1]
          : '';
      return /^[A-Za-z0-9_-]{11}$/.test(id || '') ? id : '';
    } catch {
      return '';
    }
  }

  function renderArticle(article) {
    const metadata = document.createElement('div');
    metadata.className = 'article-card-meta';
    const badge = document.createElement('span');
    badge.className = `article-badge is-${article.type === 'news' ? 'news' : article.status}`;
    badge.textContent = article.type === 'news'
      ? 'News & story'
      : article.status === 'past' ? 'Past event' : 'Upcoming event';
    const date = document.createElement('time');
    date.dateTime = article.date;
    date.textContent = formatDate(article.date);
    metadata.append(badge, date);

    const title = document.createElement('h1');
    title.textContent = article.title;
    const summary = document.createElement('p');
    summary.className = 'article-detail-summary';
    summary.textContent = article.summary;
    container.append(metadata, title, summary);

    if (article.imageUrl) {
      const image = document.createElement('img');
      image.className = 'article-detail-image';
      image.src = article.imageUrl;
      image.alt = article.imageAlt || '';
      image.loading = 'eager';
      container.append(image);
    }

    const story = document.createElement('div');
    story.className = 'article-detail-story';
    article.content.split(/\n{2,}/).forEach((paragraphText) => {
      const paragraph = document.createElement('p');
      paragraph.textContent = paragraphText;
      story.append(paragraph);
    });
    container.append(story);

    const videoId = article.type === 'event' ? youtubeVideoId(article.videoUrl) : '';
    if (videoId) {
      const video = document.createElement('div');
      video.className = 'article-video article-detail-video';
      const player = document.createElement('iframe');
      player.src = `https://www.youtube-nocookie.com/embed/${videoId}`;
      player.title = `YouTube video: ${article.title}`;
      player.loading = 'lazy';
      player.referrerPolicy = 'strict-origin-when-cross-origin';
      player.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      player.allowFullscreen = true;
      video.append(player);
      container.append(video);
    }

    document.title = `${article.title} | Ecosynic Africa`;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = article.summary;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = location.href;
    status.textContent = '';
    container.hidden = false;
  }

  async function loadArticle() {
    if (!articleId) {
      status.textContent = 'This story could not be found. Return to news and stories to choose another.';
      return;
    }
    try {
      const response = await fetch('/api/articles');
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'News and stories are unavailable.');
      const articles = Array.isArray(result.articles) ? result.articles : [];
      const article = articles.find((entry) => entry.id === articleId);
      if (!article) {
        status.textContent = 'This story could not be found. It may have been removed.';
        return;
      }
      renderArticle(article);
    } catch (error) {
      status.textContent = error.message || 'This story is unavailable right now.';
      console.error('Could not load the selected story:', error.message || error);
    }
  }

  loadArticle();
})();
