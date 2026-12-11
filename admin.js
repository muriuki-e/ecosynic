const loginPanel = document.querySelector('#admin-login');
const dashboard = document.querySelector('#admin-dashboard');
const runAdminChecksButton = document.querySelector('#run-admin-checks');
const adminCheckDialog = document.querySelector('#admin-check-dialog');
const closeAdminChecksButton = document.querySelector('#close-admin-checks');
const adminCheckResults = document.querySelector('#admin-check-results');
const adminCheckList = document.querySelector('#admin-check-list');
const adminCheckSummary = document.querySelector('#admin-check-summary');
const loginForm = document.querySelector('#login-form');
const loginError = document.querySelector('#login-error');
const logoutButton = document.querySelector('#admin-logout');
const themeToggle = document.querySelector('#admin-theme-toggle');
const sectionNav = document.querySelector('#admin-section-nav');
const maintenanceToggle = document.querySelector('#maintenance-toggle');
const festiveSeasonToggle = document.querySelector('#festive-season-toggle');
const siteKillSwitch = document.querySelector('#site-kill-switch');
const siteControlStatus = document.querySelector('#site-control-status');
const festiveSeasonStatus = document.querySelector('#festive-season-status');
const contentPageSearch = document.querySelector('#content-page-search');
const contentPageList = document.querySelector('#content-page-list');
const contentPageNavHint = document.querySelector('#content-page-nav-hint');
const contentPageTitle = document.querySelector('#content-page-title');
const contentSearch = document.querySelector('#content-search');
const contentCategoryTabs = document.querySelector('.content-category-tabs');
const contentFieldCount = document.querySelector('#content-field-count');
const contentEditorFields = document.querySelector('#content-editor-fields');
const contentImageList = document.querySelector('#content-image-list');
const contentImageEmpty = document.querySelector('#content-image-empty');
const contentAdminError = document.querySelector('#content-admin-error');
const saveSiteContentButton = document.querySelector('#save-site-content');
const addContentSectionButton = document.querySelector('#add-content-section');
const contentAddedList = document.querySelector('#content-added-list');
const contentSectionLayout = document.querySelector('#content-section-layout');
const profileForm = document.querySelector('#profile-form');
const profileFormTitle = document.querySelector('#profile-form-title');
const profileDialog = document.querySelector('#profile-dialog');
const confirmDialog = document.querySelector('#confirm-dialog');
const confirmTitle = document.querySelector('#confirm-title');
const confirmMessage = document.querySelector('#confirm-message');
const confirmActionButton = document.querySelector('#confirm-action');
const confirmCancelButton = document.querySelector('#confirm-cancel');
const confirmSecretField = document.querySelector('#confirm-secret-field');
const confirmSecretInput = document.querySelector('#confirm-secret');
const confirmSecretError = document.querySelector('#confirm-secret-error');
const closeProfileButton = document.querySelector('#close-profile');
const photoDropzone = document.querySelector('#photo-dropzone');
const profileError = document.querySelector('#profile-error');
const photoError = document.querySelector('#photo-error');
const dashboardError = document.querySelector('#dashboard-error');
const adminToast = document.querySelector('#admin-toast');
const photoInput = document.querySelector('#profile-photo');
const photoPreview = document.querySelector('#photo-preview');
const adminList = document.querySelector('#admin-list');
const profileCount = document.querySelector('#profile-count');
const storageNotice = document.querySelector('#storage-notice');
const profileName = document.querySelector('#profile-name');
const profileRole = document.querySelector('#profile-role');
const profileCategory = document.querySelector('#profile-category');
const profileCvSections = document.querySelector('#profile-cv-sections');
const addProfileCvSectionButton = document.querySelector('#add-profile-cv-section');
const saveButton = document.querySelector('#save-profile');
const subscriberCount = document.querySelector('#subscriber-count');
const subscriberList = document.querySelector('#subscriber-list');
const newsletterAdminError = document.querySelector('#newsletter-admin-error');
const newsletterCampaignForm = document.querySelector('#newsletter-campaign-form');
const newsletterCampaignStatus = document.querySelector('#newsletter-campaign-status');
const sendNewsletterButton = document.querySelector('#send-newsletter');
const campaignImageInput = document.querySelector('#campaign-image');
const campaignImagePreview = document.querySelector('#campaign-image-preview');
const campaignImagePreviewImg = document.querySelector('#campaign-image-preview-img');
const campaignImageAltInput = document.querySelector('#campaign-image-alt');
const removeCampaignImageButton = document.querySelector('#remove-campaign-image');
let campaignImagePreviewUrl = '';
const farmerSmsCount = document.querySelector('#farmer-sms-count');
const farmerSmsError = document.querySelector('#farmer-sms-error');
const farmerSmsScheduleStatus = document.querySelector('#farmer-sms-schedule-status');
const farmerRecipientForm = document.querySelector('#farmer-recipient-form');
const farmerPhoneInput = document.querySelector('#farmer-phone');
const farmerRegionSelect = document.querySelector('#farmer-region');
const farmerConsentConfirm = document.querySelector('#farmer-consent-confirm');
const farmerRecipientList = document.querySelector('#farmer-recipient-list');
const farmerSmsCampaignForm = document.querySelector('#farmer-sms-campaign-form');
const farmerSmsAudience = document.querySelector('#farmer-sms-audience');
const farmerSmsMessage = document.querySelector('#farmer-sms-message');
const draftFarmerAdvisoryButton = document.querySelector('#draft-farmer-advisory');
const farmerSmsSendStatus = document.querySelector('#farmer-sms-send-status');
const sendFarmerSmsButton = document.querySelector('#send-farmer-sms');
const refreshFarmerRecipientsButton = document.querySelector('#refresh-farmer-recipients');
const inboxUnreadCount = document.querySelector('#inbox-unread-count');
const inboxNavCount = document.querySelector('#inbox-nav-count');
const inboxAdminError = document.querySelector('#inbox-admin-error');
const inboxConversationList = document.querySelector('#inbox-conversation-list');
const inboxThread = document.querySelector('#inbox-thread');
const inboxMessageTotal = document.querySelector('#inbox-message-total');
const inboxSearch = document.querySelector('#inbox-search');
const inboxFilters = document.querySelector('.inbox-filters');
const refreshInboxButton = document.querySelector('#refresh-inbox');
const markAllReadButton = document.querySelector('#mark-all-read');
const inboxConfirmDialog = document.querySelector('#inbox-confirm-dialog');
const inboxConfirmTitle = document.querySelector('#inbox-confirm-title');
const inboxConfirmMessage = document.querySelector('#inbox-confirm-message');
const inboxConfirmCancelButton = document.querySelector('#inbox-confirm-cancel');
const inboxConfirmSubmitButton = document.querySelector('#inbox-confirm-submit');
const galleryUploadForm = document.querySelector('#gallery-upload-form');
const galleryPhotoInput = document.querySelector('#gallery-photo');
const galleryPhotoDropzone = document.querySelector('#gallery-photo-dropzone');
const galleryPhotoTitle = document.querySelector('#gallery-photo-title');
const galleryAltInput = document.querySelector('#gallery-alt');
const galleryAdminError = document.querySelector('#gallery-admin-error');
const galleryAdminList = document.querySelector('#gallery-admin-list');
const addGalleryPhotoButton = document.querySelector('#add-gallery-photo');
const articleForm = document.querySelector('#article-form');
const articleTitleInput = document.querySelector('#article-title');
const articleTypeSelect = document.querySelector('#article-type');
const articleDateInput = document.querySelector('#article-date');
const articleStatusField = document.querySelector('#article-status-field');
const articleStatusSelect = document.querySelector('#article-status');
const articleImageInput = document.querySelector('#article-image');
const articleImageDropzone = document.querySelector('#article-image-dropzone');
const articleImageTitle = document.querySelector('#article-image-title');
const articleImagePreview = document.querySelector('#article-image-preview');
const articleImageAltInput = document.querySelector('#article-image-alt');
const articleVideoField = document.querySelector('#article-video-field');
const articleVideoUrlInput = document.querySelector('#article-video-url');
const articleRemoveImageField = document.querySelector('#article-remove-image-field');
const articleRemoveImageInput = document.querySelector('#article-remove-image');
const articleSummaryInput = document.querySelector('#article-summary');
const articleContentInput = document.querySelector('#article-content');
const articleAdminError = document.querySelector('#article-admin-error');
const articleListError = document.querySelector('#article-list-error');
const articleAdminList = document.querySelector('#article-admin-list');
const articleCount = document.querySelector('#article-count');
const saveArticleButton = document.querySelector('#save-article');
const cancelArticleEditButton = document.querySelector('#cancel-article-edit');

let profiles = [];
let subscribers = [];
let farmerRecipients = [];
let farmerRegions = [];
let farmerSmsConfigured = false;
let farmerScheduleConfigured = false;
let inboxMessages = [];
let selectedInboxMessageId = null;
let inboxFilter = 'all';
let pendingInboxAction = null;
let galleryImages = [];
let articles = [];
let editingArticleId = null;
let festiveSeasonActive = false;
let articleImage = null;
let articleImagePreviewUrl = '';
let editingId = null;
let photo = null;
let previewUrl = '';
let photoUploadPending = false;
let pendingAction = null;
let toastTimer = null;
let siteContent = { overrides: {}, sections: {}, sectionLayouts: {} };
let contentFieldsByPage = {};
let contentDrafts = {};
let contentImageTargets = {};
let selectedContentPage = '';
let contentPageLoadSequence = 0;
let siteMode = 'online';

function updateTheme(theme, savePreference = false) {
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
  themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  themeToggle.title = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
  if (!savePreference) return;
  try {
    localStorage.setItem('ecosynic-theme', theme);
  } catch {
    // The current dashboard still changes theme when storage is unavailable.
  }
}

updateTheme(document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
themeToggle.addEventListener('click', () => {
  updateTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark', true);
});

async function api(path, options = {}) {
  const response = await fetch(path, { credentials: 'same-origin', ...options });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'The request could not be completed.');
  return data;
}

const adminSystemChecks = [
  {
    label: 'Admin session',
    run: async () => {
      const state = await api('/api/admin');
      if (!state.authenticated) throw new Error('Admin session is not active.');
    },
  },
  {
    label: 'Public website',
    run: async () => {
      const response = await fetch('/home', { credentials: 'same-origin' });
      if (!response.ok) throw new Error(`Page returned HTTP ${response.status}.`);
      const html = await response.text();
      if (!html.includes('<title>')) throw new Error('Page response did not contain a title.');
    },
  },
  {
    label: 'Team profiles',
    run: async () => {
      const data = await api('/api/team');
      if (!Array.isArray(data.profiles)) throw new Error('Team profile data is unavailable.');
    },
  },
  {
    label: 'Photo gallery',
    run: async () => {
      const data = await api('/api/gallery');
      if (!Array.isArray(data.images)) throw new Error('Gallery data is unavailable.');
    },
  },
  {
    label: 'Articles and news',
    run: async () => {
      const data = await api('/api/articles');
      if (!Array.isArray(data.articles)) throw new Error('Article data is unavailable.');
    },
  },
  {
    label: 'Website content',
    run: async () => {
      const data = await api('/api/content');
      if (!data || typeof data.overrides !== 'object' || typeof data.sections !== 'object') {
        throw new Error('Website content data is unavailable.');
      }
    },
  },
  {
    label: 'Newsletter subscribers',
    run: async () => {
      const data = await api('/api/newsletter?action=admin');
      if (!Array.isArray(data.subscribers) || typeof data.activeCount !== 'number') {
        throw new Error('Newsletter subscriber data is unavailable.');
      }
    },
  },
  {
    label: 'Admin inbox',
    run: async () => {
      const data = await api('/api/inbox');
      if (!Array.isArray(data.inquiries) || typeof data.unreadCount !== 'number') {
        throw new Error('Inbox message data is unavailable.');
      }
    },
  },
  {
    label: 'SMTP connection',
    run: async () => {
      await api('/api/newsletter?action=admin&check=smtp');
    },
  },
];

function createAdminCheckRow(label) {
  const row = document.createElement('li');
  row.className = 'admin-system-check';
  row.dataset.state = 'checking';
  const indicator = document.createElement('span');
  indicator.className = 'admin-system-check-indicator';
  indicator.setAttribute('aria-hidden', 'true');
  const name = document.createElement('span');
  name.className = 'admin-system-check-name';
  name.textContent = label;
  const status = document.createElement('span');
  status.className = 'admin-system-check-status';
  status.textContent = 'Checking...';
  row.append(indicator, name, status);
  return { row, status };
}

async function runAdminSystemChecks() {
  runAdminChecksButton.disabled = true;
  runAdminChecksButton.textContent = 'Checking...';
  adminCheckResults.hidden = false;
  adminCheckResults.setAttribute('aria-busy', 'true');
  adminCheckSummary.textContent = 'Checking core services...';
  adminCheckList.replaceChildren();

  const rows = adminSystemChecks.map((check) => {
    const row = createAdminCheckRow(check.label);
    adminCheckList.append(row.row);
    return row;
  });

  const results = await Promise.all(adminSystemChecks.map(async (check, index) => {
    try {
      await check.run();
      rows[index].row.dataset.state = 'passed';
      rows[index].status.textContent = 'Working';
      return true;
    } catch (error) {
      rows[index].row.dataset.state = 'failed';
      rows[index].status.textContent = error.message;
      return false;
    }
  }));
  const passed = results.filter(Boolean).length;
  adminCheckSummary.textContent = `${passed} of ${results.length} checks passed.`;
  adminCheckResults.setAttribute('aria-busy', 'false');
  runAdminChecksButton.disabled = false;
  runAdminChecksButton.textContent = 'Test functions';
}

runAdminChecksButton.addEventListener('click', () => {
  adminCheckDialog.showModal();
  runAdminSystemChecks();
});
closeAdminChecksButton.addEventListener('click', () => adminCheckDialog.close());

function showDashboard(storageReady) {
  loginPanel.hidden = true;
  dashboard.hidden = false;
  sectionNav.hidden = false;
  logoutButton.classList.add('is-visible');
  storageNotice.hidden = storageReady;
  storageNotice.textContent = storageReady ? '' : 'Team profiles, gallery photos, inbox messages, newsletter data and website content need a Vercel Blob store. Create and connect one in your Vercel project Storage settings.';
  const requestedSection = location.hash.slice(1);
  setAdminSection(['inbox-management', 'gallery-management', 'articles-management', 'content-management', 'site-controls', 'newsletter-management', 'farmer-sms-management'].includes(requestedSection) ? requestedSection : 'inbox-management');
  loadSiteAvailability();
  loadInbox();
  loadProfiles();
  loadGallery();
  loadArticles();
  loadSubscribers();
  loadFarmerRecipients();
  loadSiteContent();
}

function setAdminSection(sectionId) {
  const activeSection = document.querySelector(`#${sectionId}`);
  if (!activeSection) return;
  dashboard.querySelectorAll('.admin-panel').forEach((section) => {
    section.hidden = section !== activeSection;
  });
  sectionNav.querySelectorAll('a').forEach((link) => {
    if (link.dataset.adminSection === sectionId) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
}

function updateFestiveSeason(active) {
  festiveSeasonActive = active === true;
  festiveSeasonToggle.setAttribute('aria-checked', String(festiveSeasonActive));
  festiveSeasonStatus.textContent = festiveSeasonActive
    ? 'Festive accents are showing on the public website.'
    : 'Festive accents are off.';
}

function updateSiteControls(mode, festiveSeason) {
  siteMode = mode;
  maintenanceToggle.setAttribute('aria-checked', String(mode === 'maintenance'));
  siteKillSwitch.textContent = mode === 'offline' ? 'Restore website' : 'Activate kill switch';
  siteControlStatus.dataset.mode = mode;
  siteControlStatus.textContent = mode === 'maintenance'
    ? 'Maintenance mode is on. Visitors see the maintenance page.'
    : mode === 'offline'
      ? 'The kill switch is on. Visitors see the temporarily unavailable page.'
      : 'The public website is live.';
  updateFestiveSeason(festiveSeason);
}

function setSiteControlsDisabled(disabled) {
  maintenanceToggle.disabled = disabled;
  festiveSeasonToggle.disabled = disabled;
  siteKillSwitch.disabled = disabled;
}

async function loadSiteAvailability() {
  siteControlStatus.textContent = 'Checking website status...';
  festiveSeasonStatus.textContent = 'Checking festive season setting...';
  try {
    const status = await api('/api/site-status');
    updateSiteControls(status.mode, status.festiveSeason);
  } catch (error) {
    siteControlStatus.textContent = error.message;
    siteControlStatus.dataset.mode = 'error';
    festiveSeasonStatus.textContent = 'Could not load festive season setting.';
  }
}

async function saveSiteAvailability(mode, secretCode = '') {
  setSiteControlsDisabled(true);
  siteControlStatus.textContent = 'Updating website status...';
  try {
    const status = await api('/api/site-status', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mode, ...(mode === 'offline' || secretCode ? { secretCode } : {}) }),
    });
    updateSiteControls(status.mode, status.festiveSeason);
    showToast(status.mode === 'online' ? 'The public website is live.' : 'Website status updated.');
  } catch (error) {
    siteControlStatus.textContent = error.message;
    siteControlStatus.dataset.mode = 'error';
  } finally {
    setSiteControlsDisabled(false);
  }
}

async function saveFestiveSeason(active) {
  setSiteControlsDisabled(true);
  festiveSeasonStatus.textContent = 'Updating festive season setting...';
  try {
    const status = await api('/api/site-status', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ festiveSeason: active }),
    });
    updateSiteControls(status.mode, status.festiveSeason);
    showToast(active ? 'Festive season accents enabled.' : 'Festive season accents disabled.');
  } catch (error) {
    festiveSeasonStatus.textContent = error.message;
  } finally {
    setSiteControlsDisabled(false);
  }
}

maintenanceToggle.addEventListener('click', () => {
  saveSiteAvailability(siteMode === 'maintenance' ? 'online' : 'maintenance');
});

festiveSeasonToggle.addEventListener('click', () => {
  saveFestiveSeason(!festiveSeasonActive);
});

siteKillSwitch.addEventListener('click', () => {
  if (siteMode === 'offline') {
    requestConfirmation({
      title: 'Restore the website?',
      message: 'Visitors will be able to access the public website again. Enter your kill switch secret code to continue.',
      confirmLabel: 'Restore website',
      requireSecretCode: true,
      run: (secretCode) => saveSiteAvailability('online', secretCode),
    });
    return;
  }
  requestConfirmation({
    title: 'Take the website offline?',
    message: 'Visitors will see a temporary unavailability page until you restore the website. Enter your kill switch secret code to continue.',
    confirmLabel: 'Activate kill switch',
    danger: true,
    requireSecretCode: true,
    run: (secretCode) => saveSiteAvailability('offline', secretCode),
  });
});

sectionNav.addEventListener('click', (event) => {
  const link = event.target.closest('a[data-admin-section]');
  if (!link) return;
  event.preventDefault();
  setAdminSection(link.dataset.adminSection);
  history.replaceState(null, '', link.hash);
});

async function loadSiteContent() {
  contentAdminError.textContent = '';
  contentFieldCount.textContent = 'Loading website content...';
  try {
    siteContent = await api('/api/content');
    siteContent.overrides ||= {};
    siteContent.sections ||= {};
    siteContent.sectionLayouts ||= {};
    siteContent.images ||= {};
    contentFieldsByPage = {};
    contentDrafts = {};
    window.EcosynicContent.pages.forEach((page) => {
      siteContent.overrides[page.id] ||= {};
      siteContent.sections[page.id] ||= [];
      siteContent.sectionLayouts[page.id] ||= 'stacked';
      siteContent.images[page.id] ||= {};
    });
    selectedContentPage = window.EcosynicContent.pages[0]?.id || '';
    renderContentPageNavigation();
    await loadContentPage(selectedContentPage);
  } catch (error) {
    contentFieldCount.textContent = '';
    contentAdminError.textContent = error.message;
  }
}

async function loadContentPage(pageId) {
  const loadSequence = ++contentPageLoadSequence;
  contentAdminError.textContent = '';
  contentFieldCount.textContent = 'Loading page text...';
  const page = window.EcosynicContent.pages.find((entry) => entry.id === pageId);
  if (!page) return;
  selectedContentPage = pageId;
  contentPageTitle.textContent = page.label;
  renderContentPageNavigation();
  try {
    const response = await fetch(`/${page.file}`);
    if (!response.ok) throw new Error(`Could not load ${page.label}.`);
    const documentCopy = new DOMParser().parseFromString(await response.text(), 'text/html');
    if (loadSequence !== contentPageLoadSequence) return;
    const main = documentCopy.querySelector('main');
    if (!main) throw new Error(`${page.label} does not contain editable page content.`);
    contentFieldsByPage[pageId] = window.EcosynicContent.collectTextNodes(main).map(({ key, value, node }) => {
      const section = node.parentElement.closest('section');
      const heading = section?.querySelector('h1, h2, h3')?.cloneNode(true);
      heading?.querySelectorAll('br').forEach((lineBreak) => lineBreak.replaceWith(' '));
      const headingText = heading?.textContent.replace(/\s+/g, ' ').trim();
      return {
        key,
        value,
        label: `${node.parentElement.tagName.toLowerCase()}${headingText ? ` · ${headingText}` : ''}`,
      };
    });
    contentImageTargets[pageId] = pageId === 'gallery' ? [] : collectContentImageTargets(main, pageId);
    renderContentFields();
    renderContentImages();
    renderAddedContentSections();
  } catch (error) {
    contentFieldCount.textContent = '';
    contentAdminError.textContent = error.message;
  }
}

function renderContentPageNavigation() {
  const query = contentPageSearch.value.trim().toLowerCase();
  const pages = window.EcosynicContent.pages.filter((page) => page.label.toLowerCase().includes(query));
  contentPageList.replaceChildren();
  contentPageNavHint.textContent = query ? `${pages.length} of ${window.EcosynicContent.pages.length} pages` : `${pages.length} pages`;
  if (!pages.length) {
    const empty = document.createElement('p');
    empty.className = 'content-page-empty';
    empty.textContent = 'No pages match that search.';
    contentPageList.append(empty);
    return;
  }
  pages.forEach((page) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'content-page-button';
    button.textContent = page.label;
    button.dataset.pageId = page.id;
    button.setAttribute('aria-current', String(page.id === selectedContentPage));
    contentPageList.append(button);
  });
}

function contentImageKey(element, main) {
  const path = [];
  for (let current = element; current !== main; current = current.parentNode) {
    if (!current.parentNode) return '';
    path.unshift(Array.prototype.indexOf.call(current.parentNode.childNodes, current));
  }
  return `image:${path.join('.')}`;
}

function collectContentImageTargets(main, pageId) {
  const targets = [...main.querySelectorAll('img')]
    .filter((element) => !element.closest('.impact-gallery, .photo-gallery-rows'))
    .map((element) => ({
    key: contentImageKey(element, main),
    element,
    alt: element.alt,
    url: element.getAttribute('src')?.startsWith('/') ? element.getAttribute('src') : `/${element.getAttribute('src') || ''}`,
    label: element.closest('figure')?.querySelector('figcaption')?.textContent.trim() || `Page photo ${element.alt || ''}`.trim(),
    }));
  const backgroundSelectors = pageId === 'index'
    ? [
      ['technology', '.technology-image', 'Climate technology', 'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=1400&q=85'],
      ['initiative-farm', '.image-farm', 'Smart agriculture pathway', 'https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?auto=format&fit=crop&w=900&q=80'],
      ['initiative-data', '.image-data', 'Climate technology pathway', 'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=80'],
      ['initiative-nature', '.image-nature', 'Ecosystem restoration pathway', 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=80'],
      ['knowledge', '.knowledge-image', 'Knowledge hub', 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=2200&q=85'],
    ]
    : ['climate-resilience', 'ecosystem-restoration', 'smart-agriculture', 'climate-technology', 'green-livelihoods', 'community-leadership'].includes(pageId)
      ? [['pathway-hero', '.pathway-hero', 'Page hero', ({
        'climate-resilience': 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=2200&q=85',
        'ecosystem-restoration': 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=2200&q=85',
        'smart-agriculture': 'https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?auto=format&fit=crop&w=2200&q=85',
        'climate-technology': 'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=2200&q=85',
        'green-livelihoods': 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=2200&q=85',
        'community-leadership': 'https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=2200&q=85',
      })[pageId]]]
      : [];
  backgroundSelectors.forEach(([key, selector, label, url]) => {
    const element = main.querySelector(selector);
    if (element) targets.push({ key: `background:${key}`, element, alt: element.getAttribute('aria-label') || '', label, url, background: true });
  });
  return targets;
}

function renderContentImages() {
  const targets = contentImageTargets[selectedContentPage] || [];
  const pageId = selectedContentPage;
  contentImageList.replaceChildren();
  contentImageEmpty.hidden = targets.length > 0;
  contentImageEmpty.textContent = selectedContentPage === 'gallery'
    ? 'Gallery images are managed in Gallery Management.'
    : 'No editable images were found on this page.';
  targets.forEach((target) => {
    const override = siteContent.images[pageId][target.key] || {};
    const card = document.createElement('article');
    card.className = 'content-image-card';
    const preview = document.createElement('img');
    preview.src = override.url || target.url || '';
    preview.alt = '';
    const heading = document.createElement('h4');
    heading.textContent = target.label;
    const uploadLabel = document.createElement('label');
    uploadLabel.textContent = 'Replace image (JPEG, PNG or WebP, up to 4 MB)';
    const upload = document.createElement('input');
    upload.type = 'file';
    upload.accept = 'image/jpeg,image/png,image/webp';
    upload.addEventListener('change', async () => {
      const [file] = upload.files || [];
      if (!file) return;
      try {
        const result = await api('/api/content-image', { method: 'POST', headers: { 'Content-Type': file.type }, body: file });
        siteContent.images[pageId][target.key] = { url: result.url, alt: altInput.value };
        preview.src = result.url;
        reset.hidden = false;
      } catch (error) {
        contentAdminError.textContent = error.message;
      }
    });
    uploadLabel.append(upload);
    const altLabel = document.createElement('label');
    altLabel.textContent = 'Alternative text';
    const altInput = document.createElement('input');
    altInput.maxLength = 200;
    altInput.value = override.alt ?? target.alt;
    altInput.addEventListener('input', () => {
      const current = siteContent.images[pageId][target.key] || { url: target.url };
      siteContent.images[pageId][target.key] = { ...current, alt: altInput.value };
      reset.hidden = false;
    });
    altLabel.append(altInput);
    const reset = document.createElement('button');
    reset.type = 'button';
    reset.className = 'admin-button-secondary';
    reset.textContent = 'Use original image';
    reset.hidden = !override.url && override.alt === undefined;
    reset.addEventListener('click', () => {
      delete siteContent.images[pageId][target.key];
      preview.src = target.url || '';
      altInput.value = target.alt;
      reset.hidden = true;
    });
    card.append(preview, heading, uploadLabel, altLabel, reset);
    contentImageList.append(card);
  });
}

function renderContentFields() {
  const pageId = selectedContentPage;
  const fields = contentFieldsByPage[pageId] || [];
  const query = contentSearch.value.trim().toLowerCase();
  const visible = fields.filter((field) => {
    const value = contentDrafts[pageId]?.[field.key] ?? siteContent.overrides[pageId]?.[field.key] ?? field.value;
    return matchesContentSearch(query, `${field.label} ${value}`);
  });
  contentEditorFields.replaceChildren();
  contentFieldCount.textContent = `${visible.length} of ${fields.length} text fields`;
  if (!visible.length) {
    const empty = document.createElement('p');
    empty.className = 'admin-empty';
    empty.textContent = fields.length ? 'No text matches that search.' : 'No editable text was found on this page.';
    contentEditorFields.append(empty);
    return;
  }

  const overrides = siteContent.overrides[pageId] || {};
  const drafts = contentDrafts[pageId] || {};
  visible.forEach((field) => {
    const label = document.createElement('label');
    label.className = 'content-editor-field';
    const fieldHeader = document.createElement('span');
    fieldHeader.className = 'content-editor-field-header';
    const location = document.createElement('span');
    location.className = 'content-editor-field-location';
    const [elementName, sectionName] = field.label.split(' · ', 2);
    location.textContent = elementName;
    const context = document.createElement('span');
    context.className = 'content-editor-field-context';
    context.textContent = sectionName || 'Page text';
    fieldHeader.append(location, context);
    const preview = document.createElement('span');
    preview.className = 'content-editor-field-preview';
    preview.textContent = field.value.slice(0, 120);
    const value = drafts[field.key] ?? overrides[field.key] ?? field.value;
    const input = value.length > 120 || value.includes('\n')
      ? document.createElement('textarea')
      : document.createElement('input');
    input.setAttribute('aria-label', `Edit ${field.label}`);
    if (input instanceof HTMLTextAreaElement) input.rows = Math.min(7, Math.max(2, Math.ceil(value.length / 90)));
    input.value = value;
    input.addEventListener('input', () => {
      contentDrafts[pageId] ||= {};
      contentDrafts[pageId][field.key] = input.value;
    });
    label.append(fieldHeader, preview, input);
    contentEditorFields.append(label);
  });
}

function matchesContentSearch(query, text) {
  if (!query) return true;
  const queryWords = query.split(/\s+/).filter(Boolean);
  const textWords = text.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  return queryWords.every((queryWord) => textWords.some((textWord) => {
    if (textWord.includes(queryWord) || queryWord.includes(textWord)) return true;
    if (queryWord.length < 3 || textWord.length < 3) return false;
    const maxDistance = queryWord.length >= 7 ? 2 : 1;
    return editDistanceWithin(queryWord, textWord, maxDistance);
  }));
}

function editDistanceWithin(left, right, limit) {
  if (Math.abs(left.length - right.length) > limit) return false;
  let previous = Array.from({ length: right.length + 1 }, (_, index) => index);
  for (let leftIndex = 1; leftIndex <= left.length; leftIndex += 1) {
    const current = [leftIndex];
    let rowMinimum = leftIndex;
    for (let rightIndex = 1; rightIndex <= right.length; rightIndex += 1) {
      current[rightIndex] = Math.min(
        previous[rightIndex] + 1,
        current[rightIndex - 1] + 1,
        previous[rightIndex - 1] + (left[leftIndex - 1] === right[rightIndex - 1] ? 0 : 1),
      );
      rowMinimum = Math.min(rowMinimum, current[rightIndex]);
    }
    if (rowMinimum > limit) return false;
    previous = current;
  }
  return previous[right.length] <= limit;
}

contentCategoryTabs.addEventListener('click', (event) => {
  const tab = event.target.closest('[data-content-category]');
  if (!tab) return;
  contentCategoryTabs.querySelectorAll('[role="tab"]').forEach((item) => {
    const selected = item === tab;
    item.classList.toggle('is-active', selected);
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
    document.querySelector(`#${item.getAttribute('aria-controls')}`).hidden = !selected;
  });
});

contentCategoryTabs.addEventListener('keydown', (event) => {
  if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
  const tabs = [...contentCategoryTabs.querySelectorAll('[role="tab"]')];
  const activeIndex = tabs.findIndex((tab) => tab.getAttribute('aria-selected') === 'true');
  const nextIndex = event.key === 'Home' ? 0
    : event.key === 'End' ? tabs.length - 1
      : (activeIndex + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
  event.preventDefault();
  tabs[nextIndex].focus();
  tabs[nextIndex].click();
});

function renderAddedContentSections() {
  const sections = siteContent.sections[selectedContentPage] || [];
  contentSectionLayout.value = siteContent.sectionLayouts[selectedContentPage] || 'stacked';
  contentAddedList.replaceChildren();
  if (!sections.length) {
    const empty = document.createElement('p');
    empty.className = 'admin-empty';
    empty.textContent = 'No additional sections on this page yet.';
    contentAddedList.append(empty);
    return;
  }

  sections.forEach((section, index) => {
    section.alignment ||= 'left';
    const card = document.createElement('article');
    card.className = 'content-added-card';
    const alignmentLabel = document.createElement('label');
    alignmentLabel.textContent = 'Content alignment';
    const alignment = document.createElement('select');
    alignment.setAttribute('aria-label', `Content alignment for section ${index + 1}`);
    [
      ['left', 'Left'],
      ['center', 'Center'],
      ['right', 'Right'],
    ].forEach(([value, label]) => {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = label;
      alignment.append(option);
    });
    alignment.value = section.alignment;
    alignment.addEventListener('change', () => {
      section.alignment = alignment.value;
    });
    alignmentLabel.append(alignment);
    const titleLabel = document.createElement('label');
    titleLabel.textContent = 'Section heading';
    const title = document.createElement('input');
    title.maxLength = 120;
    title.required = true;
    title.value = section.title;
    title.addEventListener('input', () => {
      section.title = title.value;
    });
    titleLabel.append(title);
    const bodyLabel = document.createElement('label');
    bodyLabel.textContent = 'Section text';
    const body = document.createElement('textarea');
    body.maxLength = 5000;
    body.rows = 4;
    body.required = true;
    body.value = section.body;
    body.addEventListener('input', () => {
      section.body = body.value;
    });
    bodyLabel.append(body);
    const imageLabel = document.createElement('div');
    imageLabel.className = 'content-added-image-field';
    const imageFileLabel = document.createElement('label');
    imageFileLabel.textContent = 'Optional section image';
    const imageInput = document.createElement('input');
    imageInput.type = 'file';
    imageInput.accept = 'image/jpeg,image/png,image/webp';
    const imagePreview = document.createElement('img');
    imagePreview.className = 'content-section-image-preview';
    imagePreview.alt = '';
    imagePreview.hidden = !section.imageUrl;
    if (section.imageUrl) imagePreview.src = section.imageUrl;
    imageFileLabel.append(imageInput, imagePreview);
    imageInput.addEventListener('change', async () => {
      const [file] = imageInput.files || [];
      if (!file) return;
      try {
        const result = await api('/api/content-image', { method: 'POST', headers: { 'Content-Type': file.type }, body: file });
        section.imageUrl = result.url;
        imageAlt.required = true;
        removeImage.hidden = false;
        imagePreview.src = result.url;
        imagePreview.hidden = false;
      } catch (error) {
        contentAdminError.textContent = error.message;
      }
    });
    const altLabel = document.createElement('label');
    altLabel.textContent = 'Image alternative text';
    const imageAlt = document.createElement('input');
    imageAlt.id = `content-image-alt-${section.id}`;
    altLabel.htmlFor = imageAlt.id;
    imageAlt.maxLength = 200;
    imageAlt.value = section.imageAlt || '';
    imageAlt.addEventListener('input', () => { section.imageAlt = imageAlt.value; });
    const dimensions = document.createElement('div');
    dimensions.className = 'content-added-image-dimensions';
    const imageWidthLabel = document.createElement('label');
    imageWidthLabel.textContent = 'Image width (px)';
    const imageWidth = document.createElement('input');
    imageWidth.type = 'number';
    imageWidth.min = '1';
    imageWidth.max = '2400';
    imageWidth.step = '1';
    imageWidth.inputMode = 'numeric';
    imageWidth.value = section.imageWidth || '';
    imageWidth.addEventListener('input', () => {
      if (imageWidth.value === '') delete section.imageWidth;
      else section.imageWidth = Number(imageWidth.value);
    });
    imageWidthLabel.append(imageWidth);
    const imageHeightLabel = document.createElement('label');
    imageHeightLabel.textContent = 'Image height (px)';
    const imageHeight = document.createElement('input');
    imageHeight.type = 'number';
    imageHeight.min = '1';
    imageHeight.max = '2400';
    imageHeight.step = '1';
    imageHeight.inputMode = 'numeric';
    imageHeight.value = section.imageHeight || '';
    imageHeight.addEventListener('input', () => {
      if (imageHeight.value === '') delete section.imageHeight;
      else section.imageHeight = Number(imageHeight.value);
    });
    imageHeightLabel.append(imageHeight);
    dimensions.append(imageWidthLabel, imageHeightLabel);
    const dimensionHelp = document.createElement('p');
    dimensionHelp.className = 'content-added-image-help';
    dimensionHelp.textContent = 'Leave blank to use the responsive default size.';
    const removeImage = document.createElement('button');
    removeImage.type = 'button';
    removeImage.className = 'admin-button-secondary';
    removeImage.textContent = 'Remove image';
    removeImage.hidden = !section.imageUrl;
    removeImage.addEventListener('click', () => {
      delete section.imageUrl;
      delete section.imageAlt;
      delete section.imageWidth;
      delete section.imageHeight;
      imagePreview.removeAttribute('src');
      imagePreview.hidden = true;
      imageAlt.value = '';
      imageWidth.value = '';
      imageHeight.value = '';
      removeImage.hidden = true;
    });
    imageAlt.required = Boolean(section.imageUrl);
    imageInput.addEventListener('change', () => { imageAlt.required = Boolean(imageInput.files?.length || section.imageUrl); });
    imageLabel.append(imageFileLabel, altLabel, imageAlt, dimensions, dimensionHelp, removeImage);
    const actions = document.createElement('div');
    actions.className = 'content-added-actions';
    const up = document.createElement('button');
    up.type = 'button';
    up.className = 'admin-button-secondary';
    up.textContent = 'Move up';
    up.disabled = index === 0;
    up.addEventListener('click', () => moveContentSection(index, -1));
    const down = document.createElement('button');
    down.type = 'button';
    down.className = 'admin-button-secondary';
    down.textContent = 'Move down';
    down.disabled = index === sections.length - 1;
    down.addEventListener('click', () => moveContentSection(index, 1));
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'admin-button-secondary';
    remove.textContent = 'Remove';
    remove.addEventListener('click', () => {
      sections.splice(index, 1);
      renderAddedContentSections();
    });
    actions.append(up, down, remove);
    card.append(alignmentLabel, titleLabel, bodyLabel, imageLabel, actions);
    contentAddedList.append(card);
  });
}

function moveContentSection(index, direction) {
  const sections = siteContent.sections[selectedContentPage];
  const destination = index + direction;
  [sections[index], sections[destination]] = [sections[destination], sections[index]];
  renderAddedContentSections();
}

contentPageSearch.addEventListener('input', renderContentPageNavigation);
contentPageList.addEventListener('click', (event) => {
  const button = event.target.closest('[data-page-id]');
  if (!button || button.dataset.pageId === selectedContentPage) return;
  loadContentPage(button.dataset.pageId);
});
contentSectionLayout.addEventListener('change', () => {
  siteContent.sectionLayouts[selectedContentPage] = contentSectionLayout.value;
});
contentSearch.addEventListener('input', renderContentFields);
addContentSectionButton.addEventListener('click', () => {
  const sections = siteContent.sections[selectedContentPage];
  if (sections.length >= 40) {
    contentAdminError.textContent = 'A page can contain up to 40 added sections.';
    return;
  }
  sections.push({ id: crypto.randomUUID(), title: '', body: '' });
  contentAdminError.textContent = '';
  renderAddedContentSections();
  contentAddedList.lastElementChild?.querySelector('input')?.focus();
});
saveSiteContentButton.addEventListener('click', async () => {
  contentAdminError.textContent = '';
  saveSiteContentButton.disabled = true;
  saveSiteContentButton.textContent = 'Saving...';
  try {
    Object.entries(contentFieldsByPage).forEach(([pageId, fields]) => {
      const overrides = siteContent.overrides[pageId];
      fields.forEach((field) => {
        const value = contentDrafts[pageId]?.[field.key];
        if (value === undefined) return;
        if (value === field.value) delete overrides[field.key];
        else overrides[field.key] = value;
      });
    });
    await api('/api/content', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(siteContent),
    });
    contentDrafts = {};
    showToast('Website content saved.');
  } catch (error) {
    contentAdminError.textContent = error.message;
  } finally {
    saveSiteContentButton.disabled = false;
    saveSiteContentButton.textContent = 'Save page changes';
  }
});

async function checkSession() {
  try {
    const state = await api('/api/admin');
    if (state.authenticated) showDashboard(state.storageReady);
  } catch {
    loginError.textContent = 'Could not reach the admin service. Refresh and try again.';
  }
}

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  loginError.textContent = '';
  const button = loginForm.querySelector('button[type="submit"]');
  button.disabled = true;
  try {
    const state = await api('/api/admin?action=login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        username: new FormData(loginForm).get('username'),
        password: new FormData(loginForm).get('password'),
      }),
    });
    loginForm.reset();
    showDashboard(state.storageReady);
  } catch (error) {
    loginError.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});

logoutButton.addEventListener('click', async () => {
  try {
    await api('/api/admin?action=logout', { method: 'POST' });
  } finally {
    dashboard.hidden = true;
    sectionNav.hidden = true;
    logoutButton.classList.remove('is-visible');
    loginPanel.hidden = false;
    profiles = [];
    adminList.replaceChildren();
    galleryImages = [];
    galleryAdminList.replaceChildren();
    galleryUploadForm.reset();
    galleryAdminError.textContent = '';
    articles = [];
    articleAdminList.replaceChildren();
    articleCount.textContent = 'Sign in to manage articles and events.';
    resetArticleForm();
    inboxMessages = [];
    selectedInboxMessageId = null;
    inboxConversationList.replaceChildren();
    inboxThread.replaceChildren();
    inboxUnreadCount.textContent = 'Sign in to load inbox messages.';
    inboxNavCount.hidden = true;
    markAllReadButton.disabled = true;
    inboxMessageTotal.textContent = '0';
    subscribers = [];
    subscriberList.replaceChildren();
    subscriberCount.textContent = 'Sign in to load subscribers.';
    sendNewsletterButton.disabled = true;
    farmerRecipients = [];
    farmerRecipientList.replaceChildren();
    farmerSmsCount.textContent = 'Sign in to load farmer numbers.';
    farmerSmsError.textContent = '';
    farmerSmsSendStatus.textContent = '';
    sendFarmerSmsButton.disabled = true;
  }
});

document.querySelector('#new-profile').addEventListener('click', () => openForm());
document.querySelector('#cancel-profile').addEventListener('click', closeForm);
document.querySelector('#refresh-subscribers').addEventListener('click', loadSubscribers);
refreshFarmerRecipientsButton.addEventListener('click', loadFarmerRecipients);
refreshInboxButton.addEventListener('click', loadInbox);
markAllReadButton.addEventListener('click', markAllInboxMessagesRead);
farmerRecipientForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const phone = farmerPhoneInput.value.trim();
  requestConfirmation({
    title: 'Add this opted-in farmer?',
    message: `Add ${phone} to the recurring forecast and climate advisory list? Continue only if this farmer has agreed to receive SMS.`,
    confirmLabel: 'Add farmer number',
    run: addFarmerRecipient,
  });
});
draftFarmerAdvisoryButton.addEventListener('click', draftFarmerAdvisory);
farmerSmsCampaignForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const campaign = {
    message: farmerSmsMessage.value.trim(),
    regionId: farmerSmsAudience.value,
  };
  const recipientCount = farmerRecipients.filter((recipient) => (
    recipient.active && (campaign.regionId === 'all' || recipient.regionId === campaign.regionId)
  )).length;
  if (!campaign.message) {
    farmerSmsSendStatus.textContent = 'Enter a message or draft one from the weather forecast.';
    return;
  }
  if (!farmerSmsConfigured) {
    farmerSmsSendStatus.textContent = 'Configure Africa’s Talking credentials before sending SMS.';
    return;
  }
  if (recipientCount === 0) {
    farmerSmsSendStatus.textContent = 'There are no active farmer numbers in this audience.';
    return;
  }
  requestConfirmation({
    title: 'Send this farmer advisory?',
    message: `Send this SMS to ${recipientCount} opted-in farmer number(s)? Standard SMS charges may apply. The message includes instructions to reply STOP.`,
    confirmLabel: 'Send SMS',
    run: () => sendFarmerSms(campaign, recipientCount),
  });
});
inboxSearch.addEventListener('input', renderInboxMessages);
inboxFilters.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-inbox-filter]');
  if (!button) return;
  inboxFilter = button.dataset.inboxFilter;
  inboxFilters.querySelectorAll('button').forEach((filterButton) => {
    const active = filterButton === button;
    filterButton.classList.toggle('is-active', active);
    filterButton.setAttribute('aria-pressed', String(active));
  });
  renderInboxMessages();
});
inboxConversationList.addEventListener('click', (event) => {
  const conversation = event.target.closest('button[data-inbox-id]');
  if (conversation) openInboxConversation(conversation.dataset.inboxId);
});

galleryPhotoInput.addEventListener('change', () => {
  galleryPhotoTitle.textContent = galleryPhotoInput.files?.[0]?.name || 'Browse or drag an image here';
});

galleryPhotoDropzone.addEventListener('dragover', (event) => {
  event.preventDefault();
  galleryPhotoDropzone.classList.add('is-dragging');
});

galleryPhotoDropzone.addEventListener('dragleave', (event) => {
  if (!galleryPhotoDropzone.contains(event.relatedTarget)) {
    galleryPhotoDropzone.classList.remove('is-dragging');
  }
});

galleryPhotoDropzone.addEventListener('drop', (event) => {
  event.preventDefault();
  galleryPhotoDropzone.classList.remove('is-dragging');
  const [file] = event.dataTransfer?.files || [];
  if (!file) return;
  const transfer = new DataTransfer();
  transfer.items.add(file);
  galleryPhotoInput.files = transfer.files;
  galleryPhotoTitle.textContent = file.name;
});

galleryUploadForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  galleryAdminError.textContent = '';
  const file = galleryPhotoInput.files?.[0];
  if (!file) {
    galleryAdminError.textContent = 'Choose an image to add.';
    return;
  }
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 4_000_000) {
    galleryAdminError.textContent = 'Choose a JPEG, PNG or WebP image under 4 MB.';
    return;
  }
  addGalleryPhotoButton.disabled = true;
  addGalleryPhotoButton.textContent = 'Uploading...';
  try {
    const result = await api('/api/gallery', {
      method: 'POST',
      headers: {
        'Content-Type': file.type,
        'X-Gallery-Alt': encodeURIComponent(galleryAltInput.value.trim()),
      },
      body: file,
    });
    galleryImages = result.images;
    renderGalleryImages();
    galleryUploadForm.reset();
    galleryPhotoTitle.textContent = 'Browse or drag an image here';
    showToast('Photo added to the gallery.');
  } catch (error) {
    galleryAdminError.textContent = error.message;
  } finally {
    addGalleryPhotoButton.disabled = false;
    addGalleryPhotoButton.innerHTML = 'Add to gallery <span aria-hidden="true">+</span>';
  }
});

async function loadGallery() {
  galleryAdminError.textContent = '';
  try {
    const result = await api('/api/gallery');
    galleryImages = result.images;
    renderGalleryImages();
  } catch (error) {
    galleryAdminError.textContent = error.message;
    galleryAdminList.replaceChildren();
  }
}

function renderGalleryImages() {
  galleryAdminList.replaceChildren();
  if (!galleryImages.length) {
    const empty = document.createElement('p');
    empty.className = 'admin-empty';
    empty.textContent = 'No photos have been added from the dashboard yet.';
    galleryAdminList.append(empty);
    return;
  }
  [...galleryImages].reverse().forEach((image) => {
    const row = document.createElement('article');
    row.className = 'admin-profile-row gallery-admin-row';
    const thumbnail = document.createElement('img');
    thumbnail.src = image.url;
    thumbnail.alt = '';
    thumbnail.loading = 'lazy';
    const description = document.createElement('div');
    description.className = 'admin-profile-details';
    const alt = document.createElement('p');
    alt.textContent = image.alt;
    const date = document.createElement('p');
    date.textContent = new Date(image.createdAt).toLocaleDateString();
    description.append(alt, date);
    const actions = document.createElement('div');
    actions.className = 'admin-profile-actions';
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = 'Delete';
    remove.setAttribute('aria-label', `Delete gallery photo: ${image.alt}`);
    remove.addEventListener('click', () => deleteGalleryImage(image));
    actions.append(remove);
    row.append(thumbnail, description, actions);
    galleryAdminList.append(row);
  });
}

function deleteGalleryImage(image) {
  requestConfirmation({
    title: 'Remove this gallery photo?',
    message: `Remove this photo from the public gallery?`,
    confirmLabel: 'Remove photo',
    danger: true,
    run: async () => {
      galleryAdminError.textContent = '';
      try {
        const result = await api(`/api/gallery?id=${encodeURIComponent(image.id)}`, { method: 'DELETE' });
        galleryImages = result.images;
        renderGalleryImages();
        showToast('Photo removed from the gallery.');
      } catch (error) {
        galleryAdminError.textContent = error.message;
      }
    },
  });
}

articleTypeSelect.addEventListener('change', updateArticleStatusField);
articleImageInput.addEventListener('change', () => selectArticleImage(articleImageInput.files?.[0]));
articleImageDropzone.addEventListener('dragover', (event) => {
  event.preventDefault();
  articleImageDropzone.classList.add('is-dragging');
});
articleImageDropzone.addEventListener('dragleave', (event) => {
  if (!articleImageDropzone.contains(event.relatedTarget)) {
    articleImageDropzone.classList.remove('is-dragging');
  }
});
articleImageDropzone.addEventListener('drop', (event) => {
  event.preventDefault();
  articleImageDropzone.classList.remove('is-dragging');
  const [file] = event.dataTransfer?.files || [];
  if (!file) return;
  const transfer = new DataTransfer();
  transfer.items.add(file);
  articleImageInput.files = transfer.files;
  selectArticleImage(file);
});
articleRemoveImageInput.addEventListener('change', () => {
  if (articleRemoveImageInput.checked) {
    discardUploadedArticleImage(articleImage);
    articleImage = null;
    articleImageInput.value = '';
    articleImageAltInput.value = '';
    if (articleImagePreviewUrl.startsWith('blob:')) URL.revokeObjectURL(articleImagePreviewUrl);
    articleImagePreviewUrl = '';
    articleImagePreview.hidden = true;
    articleImageTitle.textContent = 'Current image will be removed';
  } else {
    const existing = articles.find((article) => article.id === editingArticleId);
    articleImagePreview.hidden = !existing?.imageUrl;
    articleImagePreview.src = existing?.imageUrl || '';
    articleImageTitle.textContent = existing?.imageUrl ? 'Current image attached' : 'Browse or drag an image here';
  }
});

function selectArticleImage(file) {
  articleAdminError.textContent = '';
  discardUploadedArticleImage(articleImage);
  articleImage = null;
  articleRemoveImageInput.checked = false;
  if (articleImagePreviewUrl.startsWith('blob:')) URL.revokeObjectURL(articleImagePreviewUrl);
  articleImagePreviewUrl = '';
  if (!file) {
    const existing = articles.find((article) => article.id === editingArticleId);
    articleImagePreview.hidden = !existing?.imageUrl || articleRemoveImageInput.checked;
    articleImagePreview.src = existing?.imageUrl || '';
    articleImageTitle.textContent = existing?.imageUrl ? 'Current image attached' : 'Browse or drag an image here';
    return;
  }
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 4_000_000) {
    articleAdminError.textContent = 'Choose a JPEG, PNG or WebP image under 4 MB.';
    articleImageInput.value = '';
    articleImagePreview.hidden = true;
    articleImageTitle.textContent = 'Browse or drag an image here';
    return;
  }
  articleImagePreviewUrl = URL.createObjectURL(file);
  articleImagePreview.src = articleImagePreviewUrl;
  articleImagePreview.hidden = false;
  articleImageTitle.textContent = file.name;
}

function discardUploadedArticleImage(image) {
  if (!image?.path || articles.some((article) => article.imagePath === image.path)) return;
  api(`/api/articles?image=1&path=${encodeURIComponent(image.path)}`, { method: 'DELETE' })
    .catch((error) => {
      articleAdminError.textContent = `Could not remove an unused uploaded image: ${error.message}`;
    });
}

articleForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  articleAdminError.textContent = '';
  const type = articleTypeSelect.value;
  const isEditing = Boolean(editingArticleId);
  const selectedImage = articleImageInput.files?.[0];
  if (selectedImage && (!['image/jpeg', 'image/png', 'image/webp'].includes(selectedImage.type) || selectedImage.size > 4_000_000)) {
    articleAdminError.textContent = 'Choose a JPEG, PNG or WebP image under 4 MB.';
    return;
  }
  if (selectedImage && !articleImageAltInput.value.trim()) {
    articleAdminError.textContent = 'Add a description for the article image.';
    articleImageAltInput.focus();
    return;
  }
  saveArticleButton.disabled = true;
  saveArticleButton.textContent = isEditing ? 'Saving...' : 'Publishing...';
  try {
    if (selectedImage && !articleImage) {
      articleImage = await api('/api/articles?image=1', {
        method: 'POST',
        headers: { 'Content-Type': selectedImage.type },
        body: selectedImage,
      });
      articleImagePreview.src = articleImage.url;
      articleImagePreview.hidden = false;
      articleImageTitle.textContent = selectedImage.name;
    }
    const existingArticle = articles.find((article) => article.id === editingArticleId);
    const retainedImage = existingArticle && !articleRemoveImageInput.checked ? existingArticle : null;
    const image = articleImage || retainedImage;
    const payload = {
      title: articleTitleInput.value,
      type,
      date: articleDateInput.value,
      status: type === 'event' ? articleStatusSelect.value : 'published',
      summary: articleSummaryInput.value,
      content: articleContentInput.value,
      imageUrl: articleRemoveImageInput.checked ? '' : image?.url || '',
      imagePath: articleRemoveImageInput.checked ? '' : image?.path || '',
      imageAlt: articleRemoveImageInput.checked ? '' : articleImage ? articleImageAltInput.value.trim() : image?.imageAlt || '',
      videoUrl: type === 'event' ? articleVideoUrlInput.value.trim() : '',
    };
    const route = isEditing ? `/api/articles?id=${encodeURIComponent(editingArticleId)}` : '/api/articles';
    const result = await api(route, {
      method: isEditing ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    articles = result.articles;
    renderArticles();
    resetArticleForm();
    showToast(isEditing ? 'Article updated.' : 'Article published.');
  } catch (error) {
    articleAdminError.textContent = error.message;
  } finally {
    saveArticleButton.disabled = false;
    updateArticleStatusField();
  }
});

cancelArticleEditButton.addEventListener('click', resetArticleForm);

function updateArticleStatusField() {
  const isEvent = articleTypeSelect.value === 'event';
  articleStatusField.hidden = !isEvent;
  articleVideoField.hidden = !isEvent;
  if (!isEvent) articleVideoUrlInput.value = '';
  saveArticleButton.innerHTML = editingArticleId
    ? 'Save changes'
    : isEvent ? 'Publish event <span aria-hidden="true">↗</span>' : 'Publish news <span aria-hidden="true">↗</span>';
}

function resetArticleForm() {
  discardUploadedArticleImage(articleImage);
  articleForm.reset();
  editingArticleId = null;
  articleImage = null;
  if (articleImagePreviewUrl.startsWith('blob:')) URL.revokeObjectURL(articleImagePreviewUrl);
  articleImagePreviewUrl = '';
  articleImagePreview.hidden = true;
  articleImagePreview.removeAttribute('src');
  articleImageTitle.textContent = 'Browse or drag an image here';
  articleRemoveImageField.hidden = true;
  const today = new Date();
  articleDateInput.value = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
  articleTypeSelect.value = 'news';
  articleStatusSelect.value = 'upcoming';
  articleAdminError.textContent = '';
  cancelArticleEditButton.hidden = true;
  updateArticleStatusField();
}

function editArticle(article) {
  editingArticleId = article.id;
  articleTitleInput.value = article.title;
  articleTypeSelect.value = article.type;
  articleDateInput.value = article.date;
  articleStatusSelect.value = article.type === 'event' ? article.status : 'upcoming';
  articleSummaryInput.value = article.summary;
  articleContentInput.value = article.content;
  articleVideoUrlInput.value = article.videoUrl || '';
  articleImageAltInput.value = article.imageAlt || '';
  articleImageInput.value = '';
  articleRemoveImageInput.checked = false;
  articleRemoveImageField.hidden = !article.imageUrl;
  articleImagePreview.src = article.imageUrl || '';
  articleImagePreview.hidden = !article.imageUrl;
  articleImageTitle.textContent = article.imageUrl ? 'Current image attached' : 'Browse or drag an image here';
  articleImage = null;
  cancelArticleEditButton.hidden = false;
  articleAdminError.textContent = '';
  updateArticleStatusField();
  articleForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
  articleTitleInput.focus({ preventScroll: true });
}

async function loadArticles() {
  articleListError.textContent = '';
  articleCount.textContent = 'Loading...';
  try {
    const result = await api('/api/articles');
    articles = result.articles;
    renderArticles();
  } catch (error) {
    articleCount.textContent = '—';
    articleListError.textContent = error.message;
    articleAdminList.replaceChildren();
  }
}

function renderArticles() {
  articleAdminList.replaceChildren();
  articleCount.textContent = `${articles.length} ${articles.length === 1 ? 'entry' : 'entries'}`;
  if (!articles.length) {
    const empty = document.createElement('p');
    empty.className = 'admin-empty';
    empty.textContent = 'No articles or events yet. Publish your first update above.';
    articleAdminList.append(empty);
    return;
  }

  [...articles].sort((first, second) => second.date.localeCompare(first.date)).forEach((article) => {
    const row = document.createElement('article');
    row.className = 'article-admin-row';
    const details = document.createElement('div');
    details.className = 'article-admin-details';
    const meta = document.createElement('p');
    meta.className = 'article-admin-meta';
    meta.textContent = `${article.type === 'event' ? (article.status === 'past' ? 'Past event' : 'Upcoming event') : 'Article / news'} · ${formatArticleDate(article.date)}`;
    const title = document.createElement('h3');
    title.textContent = article.title;
    const summary = document.createElement('p');
    summary.textContent = article.summary;
    details.append(meta, title, summary);
    const actions = document.createElement('div');
    actions.className = 'article-admin-actions';
    const edit = document.createElement('button');
    edit.type = 'button';
    edit.className = 'admin-button-secondary';
    edit.textContent = 'Edit';
    edit.addEventListener('click', () => editArticle(article));
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'admin-button-secondary';
    remove.textContent = 'Delete';
    remove.setAttribute('aria-label', `Delete ${article.type === 'event' ? 'event' : 'article'}: ${article.title}`);
    remove.addEventListener('click', () => deleteArticle(article));
    actions.append(edit, remove);
    row.append(details, actions);
    articleAdminList.append(row);
  });
}

function formatArticleDate(date) {
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00.000Z`));
}

function deleteArticle(article) {
  requestConfirmation({
    title: 'Delete this entry?',
    message: `Delete “${article.title}” from Articles & news?`,
    confirmLabel: 'Delete entry',
    danger: true,
    run: async () => {
      articleListError.textContent = '';
      try {
        const result = await api(`/api/articles?id=${encodeURIComponent(article.id)}`, { method: 'DELETE' });
        articles = result.articles;
        renderArticles();
        if (editingArticleId === article.id) resetArticleForm();
        showToast('Entry deleted.');
      } catch (error) {
        articleListError.textContent = error.message;
      }
    },
  });
}

newsletterCampaignForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const campaign = {
    subject: newsletterCampaignForm.elements.subject.value,
    message: newsletterCampaignForm.elements.message.value,
    imageAlt: campaignImageAltInput.value,
    imageFile: campaignImageInput.files[0] || null,
  };
  if (!campaign.message.trim() && !campaign.imageFile) {
    newsletterCampaignStatus.textContent = 'Enter a message or attach an image.';
    return;
  }
  if (!subscribers.some((subscriber) => subscriber.status === 'active')) {
    newsletterCampaignStatus.textContent = 'There are no active subscribers to email.';
    return;
  }
  newsletterCampaignStatus.textContent = '';
  requestConfirmation({
    title: 'Send this newsletter?',
    message: `Send “${campaign.subject}” to all ${subscribers.filter((subscriber) => subscriber.status === 'active').length} active subscribers${campaign.imageFile ? ' with the attached image' : ''} and publish the text to the Ecosynic Africa Facebook Page?`,
    confirmLabel: 'Send newsletter',
    run: () => sendNewsletter(campaign),
  });
});

function clearCampaignImage() {
  campaignImageInput.value = '';
  campaignImageAltInput.value = '';
  if (campaignImagePreviewUrl) URL.revokeObjectURL(campaignImagePreviewUrl);
  campaignImagePreviewUrl = '';
  campaignImagePreviewImg.removeAttribute('src');
  campaignImagePreview.hidden = true;
}

campaignImageInput.addEventListener('change', () => {
  const file = campaignImageInput.files[0];
  if (!file) {
    clearCampaignImage();
    return;
  }
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 3_000_000) {
    newsletterCampaignStatus.textContent = 'Choose a JPEG, PNG or WebP image up to 3 MB.';
    clearCampaignImage();
    return;
  }
  newsletterCampaignStatus.textContent = '';
  if (campaignImagePreviewUrl) URL.revokeObjectURL(campaignImagePreviewUrl);
  campaignImagePreviewUrl = URL.createObjectURL(file);
  campaignImagePreviewImg.src = campaignImagePreviewUrl;
  campaignImagePreview.hidden = false;
});

removeCampaignImageButton.addEventListener('click', clearCampaignImage);

async function loadInbox() {
  inboxAdminError.textContent = '';
  inboxUnreadCount.textContent = 'Loading inbox...';
  refreshInboxButton.disabled = true;
  try {
    const result = await api('/api/inbox');
    inboxMessages = result.inquiries;
    renderInboxMessages();
  } catch (error) {
    inboxUnreadCount.textContent = 'Inbox unavailable';
    inboxAdminError.textContent = error.message;
    inboxConversationList.replaceChildren();
    inboxThread.replaceChildren();
    inboxNavCount.hidden = true;
    markAllReadButton.disabled = true;
  } finally {
    refreshInboxButton.disabled = false;
  }
}

function renderInboxMessages() {
  inboxConversationList.replaceChildren();
  const unreadCount = inboxMessages.filter((message) => !message.isRead).length;
  inboxUnreadCount.textContent = `${unreadCount} unread · ${inboxMessages.length} total`;
  inboxMessageTotal.textContent = String(inboxMessages.length);
  inboxNavCount.textContent = String(unreadCount);
  inboxNavCount.hidden = unreadCount === 0;
  markAllReadButton.disabled = unreadCount === 0;

  const search = inboxSearch.value.trim().toLowerCase();
  const visibleMessages = [...inboxMessages]
    .sort((first, second) => new Date(second.createdAt) - new Date(first.createdAt))
    .filter((message) => (inboxFilter !== 'unread' || !message.isRead)
      && (!search || [message.name, message.email, message.inquiry, message.message].some((value) => value.toLowerCase().includes(search))));

  if (!visibleMessages.length) {
    const empty = document.createElement('p');
    empty.className = 'inbox-list-empty';
    empty.textContent = inboxMessages.length ? 'No conversations match your search.' : 'Your inbox is empty.';
    inboxConversationList.append(empty);
  }

  visibleMessages.forEach((message) => {
    const conversation = document.createElement('button');
    conversation.type = 'button';
    conversation.className = `inbox-conversation${message.id === selectedInboxMessageId ? ' is-selected' : ''}${message.isRead ? '' : ' is-unread'}`;
    conversation.dataset.inboxId = message.id;
    conversation.setAttribute('aria-current', String(message.id === selectedInboxMessageId));
    const avatar = document.createElement('span');
    avatar.className = 'inbox-avatar';
    avatar.setAttribute('aria-hidden', 'true');
    avatar.textContent = message.name.trim().charAt(0).toUpperCase();
    const copy = document.createElement('span');
    copy.className = 'inbox-conversation-copy';
    const firstLine = document.createElement('span');
    firstLine.className = 'inbox-conversation-first-line';
    const name = document.createElement('span');
    name.className = 'inbox-conversation-name';
    name.textContent = message.name;
    const date = document.createElement('time');
    date.className = 'inbox-conversation-date';
    date.dateTime = message.createdAt;
    date.textContent = inboxShortDate(message.createdAt);
    firstLine.append(name, date);
    const preview = document.createElement('span');
    preview.className = 'inbox-conversation-preview';
    preview.textContent = `${message.inquiry} · ${message.message.replace(/\s+/g, ' ')}`;
    copy.append(firstLine, preview);
    conversation.append(avatar, copy);
    if (!message.isRead) {
      const unread = document.createElement('span');
      unread.className = 'inbox-unread-dot';
      unread.setAttribute('aria-label', 'Unread');
      conversation.append(unread);
    }
    inboxConversationList.append(conversation);
  });

  const selected = inboxMessages.find((message) => message.id === selectedInboxMessageId);
  renderInboxThread(selected);
}

function inboxShortDate(value) {
  const date = new Date(value);
  const today = new Date();
  if (date.toDateString() === today.toDateString()) {
    return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  }
  if (date.getFullYear() === today.getFullYear()) {
    return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
  }
  return date.toLocaleDateString([], { year: '2-digit', month: 'short', day: 'numeric' });
}

function renderInboxThread(message) {
  inboxThread.replaceChildren();
  if (!message) {
    const empty = document.createElement('div');
    empty.className = 'inbox-thread-empty';
    const icon = document.createElement('span');
    icon.className = 'inbox-empty-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.textContent = '✉';
    const heading = document.createElement('h3');
    heading.textContent = inboxMessages.length ? 'Select a conversation' : 'Your inbox is empty';
    const description = document.createElement('p');
    description.textContent = inboxMessages.length ? 'Choose a message to read and reply.' : 'Website contact form messages will appear here.';
    empty.append(icon, heading, description);
    inboxThread.append(empty);
    return;
  }

  const header = document.createElement('header');
  header.className = 'inbox-thread-header';
  const sender = document.createElement('div');
  sender.className = 'inbox-thread-sender';
  const avatar = document.createElement('span');
  avatar.className = 'inbox-avatar inbox-thread-avatar';
  avatar.setAttribute('aria-hidden', 'true');
  avatar.textContent = message.name.trim().charAt(0).toUpperCase();
  const identity = document.createElement('div');
  const name = document.createElement('h3');
  name.textContent = message.name;
  const email = document.createElement('a');
  email.href = `mailto:${message.email}`;
  email.textContent = message.email;
  identity.append(name, email);
  sender.append(avatar, identity);

  const actions = document.createElement('div');
  actions.className = 'inbox-thread-actions';
  const readButton = document.createElement('button');
  readButton.className = 'admin-button-secondary';
  readButton.type = 'button';
  readButton.textContent = message.isRead ? 'Mark unread' : 'Mark as read';
  readButton.addEventListener('click', () => requestInboxConfirmation({
    title: message.isRead ? 'Mark as unread?' : 'Mark as read?',
    message: message.isRead
      ? `Mark the message from ${message.name} as unread?`
      : `Mark the message from ${message.name} as read?`,
    actionLabel: message.isRead ? 'Mark unread' : 'Mark as read',
    run: () => setInboxMessageRead(message.id, !message.isRead),
  }));
  const deleteButton = document.createElement('button');
  deleteButton.className = 'inbox-delete-button';
  deleteButton.type = 'button';
  deleteButton.textContent = 'Delete';
  deleteButton.addEventListener('click', () => requestInboxConfirmation({
    title: 'Delete this message?',
    message: `Delete the message from ${message.name}? This cannot be undone.`,
    actionLabel: 'Delete message',
    danger: true,
    run: () => deleteInboxMessage(message.id),
  }));
  actions.append(readButton, deleteButton);
  header.append(sender, actions);

  const content = document.createElement('div');
  content.className = 'inbox-thread-content';
  const subject = document.createElement('p');
  subject.className = 'inbox-thread-subject';
  subject.textContent = message.inquiry;
  const timestamp = document.createElement('time');
  timestamp.className = 'inbox-thread-date';
  timestamp.dateTime = message.createdAt;
  timestamp.textContent = new Date(message.createdAt).toLocaleString([], { dateStyle: 'full', timeStyle: 'short' });
  const bubble = document.createElement('article');
  bubble.className = 'inbox-message-bubble';
  const body = document.createElement('p');
  body.textContent = message.message;
  bubble.append(body);
  const reply = document.createElement('a');
  reply.className = 'inbox-reply-button';
  reply.href = `mailto:${message.email}?subject=${encodeURIComponent(`Re: ${message.inquiry}`)}`;
  reply.textContent = 'Reply';
  content.append(subject, timestamp, bubble, reply);
  inboxThread.append(header, content);
}

function openInboxConversation(id) {
  selectedInboxMessageId = id;
  renderInboxMessages();
}

function requestInboxConfirmation({ title, message, actionLabel, danger = false, run }) {
  pendingInboxAction = run;
  inboxConfirmTitle.textContent = title;
  inboxConfirmMessage.textContent = message;
  inboxConfirmSubmitButton.textContent = actionLabel;
  inboxConfirmSubmitButton.classList.toggle('is-danger', danger);
  inboxConfirmDialog.showModal();
  inboxConfirmCancelButton.focus();
}

async function setInboxMessageRead(id, isRead) {
  inboxAdminError.textContent = '';
  try {
    const result = await api('/api/inbox', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: isRead ? 'mark-read' : 'mark-unread', id }),
    });
    inboxMessages = result.inquiries;
    renderInboxMessages();
  } catch (error) {
    inboxAdminError.textContent = error.message;
  }
}

inboxConfirmSubmitButton.addEventListener('click', async () => {
  const action = pendingInboxAction;
  pendingInboxAction = null;
  inboxConfirmDialog.close();
  if (action) await action();
});
inboxConfirmCancelButton.addEventListener('click', () => inboxConfirmDialog.close());
inboxConfirmDialog.addEventListener('close', () => {
  pendingInboxAction = null;
  inboxConfirmSubmitButton.classList.remove('is-danger');
});

async function deleteInboxMessage(id) {
  inboxAdminError.textContent = '';
  try {
    await api('/api/inbox', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'delete', id }),
    });
    inboxMessages = inboxMessages.filter((message) => message.id !== id);
    selectedInboxMessageId = inboxMessages[0]?.id || null;
    renderInboxMessages();
    showToast('Inbox message deleted.');
  } catch (error) {
    inboxAdminError.textContent = error.message;
  }
}

async function markAllInboxMessagesRead() {
  inboxAdminError.textContent = '';
  markAllReadButton.disabled = true;
  try {
    const result = await api('/api/inbox', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'mark-all-read' }),
    });
    inboxMessages = result.inquiries;
    renderInboxMessages();
    showToast('All inbox messages marked as read.');
  } catch (error) {
    inboxAdminError.textContent = error.message;
    markAllReadButton.disabled = false;
  }
}

async function loadSubscribers() {
  newsletterAdminError.textContent = '';
  subscriberCount.textContent = '...';
  sendNewsletterButton.disabled = true;
  try {
    const result = await api('/api/newsletter?action=admin');
    subscribers = result.subscribers;
    subscriberCount.textContent = String(result.activeCount);
    renderSubscribers();
    sendNewsletterButton.disabled = result.activeCount === 0;
  } catch (error) {
    subscriberCount.textContent = '—';
    newsletterAdminError.textContent = error.message;
    subscriberList.replaceChildren();
  }
}

function renderSubscribers() {
  subscriberList.replaceChildren();
  if (!subscribers.length) {
    const empty = document.createElement('p');
    empty.className = 'admin-empty';
    empty.textContent = 'No newsletter subscriptions yet.';
    subscriberList.append(empty);
    return;
  }
  subscribers.forEach((subscriber) => {
    const row = document.createElement('div');
    row.className = 'newsletter-subscriber-row';
    const details = document.createElement('div');
    const name = document.createElement('strong');
    name.textContent = subscriber.name;
    const email = document.createElement('span');
    email.textContent = subscriber.email;
    details.append(name, email);
    const state = document.createElement('span');
    state.className = `newsletter-subscriber-state is-${subscriber.status}`;
    state.textContent = subscriber.status === 'active' ? 'Subscribed' : 'Unsubscribed';
    row.append(details, state);
    subscriberList.append(row);
  });
}

function populateFarmerRegionSelects() {
  const selectedRecipientRegion = farmerRegionSelect.value || 'meru';
  const selectedAudience = farmerSmsAudience.value || 'all';
  farmerRegionSelect.replaceChildren();
  farmerSmsAudience.replaceChildren();

  farmerRegions.forEach((region) => {
    const recipientOption = document.createElement('option');
    recipientOption.value = region.id;
    recipientOption.textContent = region.name;
    farmerRegionSelect.append(recipientOption);

    const audienceOption = document.createElement('option');
    audienceOption.value = region.id;
    audienceOption.textContent = region.name;
    farmerSmsAudience.append(audienceOption);
  });
  if (!farmerRegions.some((region) => region.id === 'all')) {
    const allOption = document.createElement('option');
    allOption.value = 'all';
    allOption.textContent = 'All active farmers';
    farmerSmsAudience.prepend(allOption);
  }
  farmerRegionSelect.value = farmerRegions.some((region) => region.id === selectedRecipientRegion)
    ? selectedRecipientRegion
    : farmerRegions[0]?.id || '';
  farmerSmsAudience.value = selectedAudience === 'all' || farmerRegions.some((region) => region.id === selectedAudience)
    ? selectedAudience
    : 'all';
}

async function loadFarmerRecipients() {
  farmerSmsError.textContent = '';
  farmerSmsCount.textContent = 'Loading...';
  sendFarmerSmsButton.disabled = true;
  try {
    const result = await api('/api/farmer-advisories');
    farmerRecipients = result.recipients;
    farmerRegions = result.regions;
    farmerSmsConfigured = result.smsConfigured;
    farmerScheduleConfigured = result.scheduleConfigured;
    farmerSmsCount.textContent = String(result.activeCount);
    populateFarmerRegionSelects();
    renderFarmerRecipients();
    farmerSmsScheduleStatus.textContent = result.smsConfigured && result.scheduleConfigured
      ? 'SMS and automatic scheduling are configured. Advisories run at 9:00 a.m. East Africa Time on Mondays and Fridays, except during the final week of each month.'
      : result.smsConfigured
        ? 'Manual SMS is configured. Set CRON_SECRET in Vercel to enable automatic advisories. Schedule: 9:00 a.m. East Africa Time on Mondays and Fridays, except during the final week of each month.'
        : 'Automatic and manual SMS are paused until Africa’s Talking credentials are configured. Schedule: 9:00 a.m. East Africa Time on Mondays and Fridays, except during the final week of each month.';
    sendFarmerSmsButton.disabled = !result.smsConfigured || result.activeCount === 0;
  } catch (error) {
    farmerSmsCount.textContent = '—';
    farmerSmsError.textContent = error.message;
    farmerRecipientList.replaceChildren();
  }
}

function renderFarmerRecipients() {
  farmerRecipientList.replaceChildren();
  if (!farmerRecipients.length) {
    const empty = document.createElement('p');
    empty.className = 'admin-empty';
    empty.textContent = 'No farmer numbers added yet.';
    farmerRecipientList.append(empty);
    return;
  }
  farmerRecipients.forEach((recipient) => {
    const row = document.createElement('div');
    row.className = 'newsletter-subscriber-row farmer-recipient-row';
    const details = document.createElement('div');
    const phone = document.createElement('strong');
    phone.textContent = recipient.phone;
    const region = document.createElement('span');
    region.textContent = farmerRegions.find((item) => item.id === recipient.regionId)?.name || recipient.regionId;
    details.append(phone, region);
    row.append(details);
    if (recipient.active) {
      const removeButton = document.createElement('button');
      removeButton.type = 'button';
      removeButton.className = 'admin-button-secondary';
      removeButton.textContent = 'Remove';
      removeButton.addEventListener('click', () => {
        requestConfirmation({
          title: 'Remove this farmer number?',
          message: `Stop sending future advisories to ${recipient.phone}?`,
          confirmLabel: 'Remove number',
          run: async () => {
            try {
              await api('/api/farmer-advisories', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ action: 'deactivate', id: recipient.id }),
              });
              await loadFarmerRecipients();
              showToast('Farmer number removed from future SMS sends.');
            } catch (error) {
              farmerSmsError.textContent = error.message;
            }
          },
        });
      });
      row.append(removeButton);
    } else {
      const state = document.createElement('span');
      state.className = 'newsletter-subscriber-state is-unsubscribed';
      state.textContent = 'Opted out';
      row.append(state);
    }
    farmerRecipientList.append(row);
  });
}

async function addFarmerRecipient() {
  const button = document.querySelector('#add-farmer-recipient');
  button.disabled = true;
  farmerSmsError.textContent = '';
  try {
    const result = await api('/api/farmer-advisories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'add',
        phone: farmerPhoneInput.value,
        regionId: farmerRegionSelect.value,
        consentConfirmed: farmerConsentConfirm.checked,
      }),
    });
    farmerRecipientForm.reset();
    await loadFarmerRecipients();
    showToast(result.message);
  } catch (error) {
    farmerSmsError.textContent = error.message;
  } finally {
    button.disabled = false;
  }
}

async function draftFarmerAdvisory() {
  if (farmerSmsAudience.value === 'all') {
    farmerSmsSendStatus.textContent = 'Choose a specific forecast location before drafting a weather-based message.';
    return;
  }
  draftFarmerAdvisoryButton.disabled = true;
  farmerSmsSendStatus.textContent = 'Checking the latest forecast...';
  try {
    const result = await api('/api/farmer-advisories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'draft', regionId: farmerSmsAudience.value }),
    });
    farmerSmsMessage.value = result.message;
    farmerSmsSendStatus.textContent = `Forecast advisory drafted (${result.message.length} characters). Review it before sending.`;
  } catch (error) {
    farmerSmsSendStatus.textContent = error.message;
  } finally {
    draftFarmerAdvisoryButton.disabled = false;
  }
}

async function sendFarmerSms(campaign, recipientCount) {
  sendFarmerSmsButton.disabled = true;
  farmerSmsSendStatus.textContent = 'Sending SMS...';
  try {
    const result = await api('/api/farmer-advisories', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'send', message: campaign.message, regionId: campaign.regionId }),
    });
    farmerSmsSendStatus.textContent = result.message;
    showToast(result.message);
    await loadFarmerRecipients();
  } catch (error) {
    farmerSmsSendStatus.textContent = error.message;
    sendFarmerSmsButton.disabled = !farmerSmsConfigured || recipientCount === 0;
  }
}

async function sendNewsletter(campaign) {
  sendNewsletterButton.disabled = true;
  newsletterCampaignStatus.textContent = 'Sending emails and publishing to Facebook...';
  try {
    let image = null;
    if (campaign.imageFile) {
      const dataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.addEventListener('load', () => resolve(reader.result));
        reader.addEventListener('error', () => reject(new Error('Could not read the selected newsletter image.')));
        reader.readAsDataURL(campaign.imageFile);
      });
      image = {
        contentType: campaign.imageFile.type,
        data: dataUrl.split(',', 2)[1],
        alt: campaign.imageAlt,
      };
    }
    const result = await api('/api/newsletter?action=admin', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        subject: campaign.subject,
        message: campaign.message,
        image,
      }),
    });
    newsletterCampaignStatus.textContent = result.message;
    showToast(result.message);
  } catch (error) {
    newsletterCampaignStatus.textContent = error.message;
  } finally {
    sendNewsletterButton.disabled = !subscribers.some((subscriber) => subscriber.status === 'active');
  }
}

async function uploadPhoto(file) {
  photoError.textContent = '';
  photo = null;
  if (!file) return;
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 4_000_000) {
    photoError.textContent = 'Choose a JPEG, PNG or WebP image under 4 MB.';
    photoInput.value = '';
    photoPreview.hidden = true;
    return;
  }
  if (previewUrl.startsWith('blob:')) URL.revokeObjectURL(previewUrl);
  previewUrl = URL.createObjectURL(file);
  photoPreview.src = previewUrl;
  photoPreview.hidden = false;
  photoUploadPending = true;
  saveButton.disabled = true;
  saveButton.textContent = 'Uploading photo...';
  try {
    photo = await api('/api/team-photo', {
      method: 'POST',
      headers: { 'Content-Type': file.type },
      body: file,
    });
    photoPreview.src = photo.url;
  } catch (error) {
    photoError.textContent = error.message;
    photo = null;
    photoPreview.hidden = true;
  } finally {
    photoUploadPending = false;
    saveButton.disabled = false;
    saveButton.textContent = 'Save profile';
  }
}

photoInput.addEventListener('change', () => uploadPhoto(photoInput.files?.[0]));

photoDropzone.addEventListener('dragover', (event) => {
  event.preventDefault();
  photoDropzone.classList.add('is-dragging');
});

photoDropzone.addEventListener('dragleave', (event) => {
  if (event.target === photoDropzone) photoDropzone.classList.remove('is-dragging');
});

photoDropzone.addEventListener('drop', (event) => {
  event.preventDefault();
  photoDropzone.classList.remove('is-dragging');
  uploadPhoto(event.dataTransfer?.files?.[0]);
});

profileForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (photoUploadPending) {
    profileError.textContent = 'Wait for the photo upload to finish before saving.';
    return;
  }
  profileError.textContent = '';
  const existing = profiles.find((profile) => profile.id === editingId);
  const payload = {
    name: profileName.value,
    role: profileRole.value,
    category: profileCategory.value,
    cvSections: [...profileCvSections.querySelectorAll('.profile-cv-section')].map((section) => ({
      heading: section.querySelector('[name="cv-heading"]').value,
      content: section.querySelector('[name="cv-content"]').value,
    })),
    photoUrl: photo?.url || existing?.photoUrl || '',
    photoPath: photo?.path || existing?.photoPath || '',
  };
  const isEditing = Boolean(editingId);
  requestConfirmation({
    title: isEditing ? 'Save these changes?' : 'Add this team member?',
    message: isEditing
      ? `Update the team profile for ${payload.name}?`
      : `Add ${payload.name} to the team directory?`,
    confirmLabel: isEditing ? 'Save changes' : 'Add member',
    run: () => saveProfile(payload, isEditing),
  });
});

async function saveProfile(payload, isEditing) {
  saveButton.disabled = true;
  saveButton.textContent = isEditing ? 'Saving...' : 'Adding...';
  try {
    const route = editingId ? `/api/team?id=${encodeURIComponent(editingId)}` : '/api/team';
    const result = await api(route, {
      method: isEditing ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    profiles = result.profiles;
    renderProfiles();
    closeForm();
    showToast(isEditing ? 'Team member updated.' : 'Team member added.');
  } catch (error) {
    profileError.textContent = error.message;
  } finally {
    saveButton.disabled = false;
    saveButton.textContent = 'Save profile';
  }
}

async function loadProfiles() {
  dashboardError.textContent = '';
  try {
    const result = await api('/api/team');
    profiles = result.profiles;
    renderProfiles();
  } catch (error) {
    dashboardError.textContent = error.message;
  }
}

function renderProfiles() {
  adminList.replaceChildren();
  profileCount.textContent = `${profiles.length} ${profiles.length === 1 ? 'profile' : 'profiles'}`;
  if (!profiles.length) {
    const empty = document.createElement('p');
    empty.className = 'admin-empty';
    empty.textContent = 'No team profiles yet.';
    adminList.append(empty);
    return;
  }
  profiles.forEach((profile) => {
    const row = document.createElement('article');
    row.className = 'admin-profile-row';
    const image = document.createElement('img');
    image.src = profile.photoUrl;
    image.alt = '';
    image.loading = 'lazy';
    const details = document.createElement('div');
    details.className = 'admin-profile-details';
    const name = document.createElement('h3');
    name.textContent = profile.name;
    const role = document.createElement('p');
    role.textContent = profile.role;
    const category = document.createElement('p');
    category.textContent = profile.category === 'board' ? 'Board of Directors' : 'Our Staff';
    details.append(name, role, category);
    const actions = document.createElement('div');
    actions.className = 'admin-profile-actions';
    const edit = document.createElement('button');
    edit.type = 'button';
    edit.textContent = 'Edit';
    edit.addEventListener('click', () => openForm(profile));
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = 'Delete';
    remove.setAttribute('aria-label', `Delete ${profile.name}`);
    remove.addEventListener('click', () => deleteProfile(profile));
    actions.append(edit, remove);
    row.append(image, details, actions);
    adminList.append(row);
  });
}

function openForm(profile = null) {
  editingId = profile?.id || null;
  photo = profile ? { url: profile.photoUrl, path: profile.photoPath } : null;
  profileFormTitle.textContent = profile ? 'Edit team member' : 'Add team member';
  profileName.value = profile?.name || '';
  profileRole.value = profile?.role || '';
  profileCategory.value = profile?.category || 'staff';
  renderProfileCvSections(profile?.cvSections || []);
  profileError.textContent = '';
  photoError.textContent = '';
  photoInput.value = '';
  photoDropzone.classList.remove('is-dragging');
  photoPreview.hidden = !profile?.photoUrl;
  photoPreview.src = profile?.photoUrl || '';
  profileDialog.showModal();
  profileName.focus();
}

function closeForm() {
  if (profileDialog.open) profileDialog.close();
  resetProfileForm();
}

function resetProfileForm() {
  profileForm.reset();
  profileCvSections.replaceChildren();
  editingId = null;
  photo = null;
  photoUploadPending = false;
  photoDropzone.classList.remove('is-dragging');
  photoPreview.hidden = true;
  photoPreview.removeAttribute('src');
  if (previewUrl.startsWith('blob:')) URL.revokeObjectURL(previewUrl);
  previewUrl = '';
}

function renderProfileCvSections(sections) {
  profileCvSections.replaceChildren();
  sections.forEach((section) => addProfileCvSection(section));
}

function addProfileCvSection(section = {}) {
  if (profileCvSections.children.length >= 20) {
    profileError.textContent = 'A team profile can have up to 20 CV sections.';
    return;
  }
  profileError.textContent = '';

  const fieldset = document.createElement('fieldset');
  fieldset.className = 'profile-cv-section';

  const legend = document.createElement('legend');
  legend.textContent = 'CV section';

  const headingLabel = document.createElement('label');
  headingLabel.textContent = 'Header';
  const headingInput = document.createElement('input');
  headingInput.name = 'cv-heading';
  headingInput.maxLength = 80;
  headingInput.placeholder = 'e.g. Hobbies';
  headingInput.value = section.heading || '';
  headingLabel.append(headingInput);

  const contentLabel = document.createElement('label');
  contentLabel.textContent = 'Text';
  const contentInput = document.createElement('textarea');
  contentInput.name = 'cv-content';
  contentInput.maxLength = 2000;
  contentInput.rows = 4;
  contentInput.placeholder = 'Write the details to display under this header.';
  contentInput.value = section.content || '';
  contentLabel.append(contentInput);

  const removeButton = document.createElement('button');
  removeButton.type = 'button';
  removeButton.className = 'admin-button-secondary profile-cv-remove';
  removeButton.textContent = 'Remove section';
  removeButton.addEventListener('click', () => fieldset.remove());

  fieldset.append(legend, headingLabel, contentLabel, removeButton);
  profileCvSections.append(fieldset);
}

addProfileCvSectionButton.addEventListener('click', () => addProfileCvSection());

function requestConfirmation({ title, message, confirmLabel, danger = false, requireSecretCode = false, run }) {
  pendingAction = run;
  confirmTitle.textContent = title;
  confirmMessage.textContent = message;
  confirmActionButton.textContent = confirmLabel;
  confirmActionButton.classList.toggle('is-danger', danger);
  confirmSecretField.hidden = !requireSecretCode;
  confirmSecretInput.required = requireSecretCode;
  confirmSecretInput.value = '';
  confirmSecretError.textContent = '';
  confirmDialog.showModal();
  if (requireSecretCode) confirmSecretInput.focus();
  else confirmCancelButton.focus();
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  adminToast.textContent = message;
  adminToast.classList.add('is-visible');
  toastTimer = window.setTimeout(() => adminToast.classList.remove('is-visible'), 3600);
}

confirmActionButton.addEventListener('click', async () => {
  if (!confirmSecretField.hidden && !confirmSecretInput.value.trim()) {
    confirmSecretError.textContent = 'Enter the kill switch secret code to continue.';
    confirmSecretInput.focus();
    return;
  }
  const action = pendingAction;
  pendingAction = null;
  const secretCode = confirmSecretInput.value;
  confirmDialog.close();
  if (action) await action(secretCode);
});

confirmCancelButton.addEventListener('click', () => confirmDialog.close());
confirmDialog.addEventListener('close', () => {
  pendingAction = null;
  confirmActionButton.classList.remove('is-danger');
  confirmSecretInput.value = '';
  confirmSecretError.textContent = '';
  confirmSecretField.hidden = true;
});
closeProfileButton.addEventListener('click', closeForm);
profileDialog.addEventListener('close', resetProfileForm);

async function deleteProfile(profile) {
  requestConfirmation({
    title: 'Remove this team member?',
    message: `Delete ${profile.name} from the team directory? This action cannot be undone.`,
    confirmLabel: 'Delete member',
    danger: true,
    run: async () => {
      dashboardError.textContent = '';
      try {
        const result = await api(`/api/team?id=${encodeURIComponent(profile.id)}`, { method: 'DELETE' });
        profiles = result.profiles;
        renderProfiles();
        showToast('Team member deleted.');
      } catch (error) {
        dashboardError.textContent = error.message;
      }
    },
  });
}

checkSession();