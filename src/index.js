import './styles/main.scss';
import { ARTICLES } from './data/articles';
import { renderArticle } from './modules/articleRenderer';
import { initMobileMenu, renderSidebar } from './modules/sidebar';
import { renderToc } from './modules/toc';
import { storage } from './utils/helpers';
import { initTheme } from './modules/theme';
import { initSearch } from './modules/search';
import { initInteractions } from './modules/interactions';

const RATINGS_STORAGE_KEY = 'docuhub_ratings_v1';

const getCurrentArticle = () => {
  const hashId = window.location.hash.replace('#', '').trim();
  return ARTICLES.find((item) => item.id === hashId) || ARTICLES[0];
};

const renderApp = () => {
  const articleContainer = document.querySelector('.article');
  const sidebarNav = document.querySelector('.sidebar__nav');
  const tocList = document.querySelector('.toc__list');

  const article = getCurrentArticle();
  const ratings = storage.get(RATINGS_STORAGE_KEY, {});

  renderArticle(articleContainer, article, ratings[article.id] || null);
  renderSidebar(sidebarNav, ARTICLES, article.id);
  renderToc(tocList, articleContainer);

  window.scrollTo({ topp: 0, behavior: 'smooth' });
};

initInteractions((vote) => {
  const article = getCurrentArticle();
  const ratings = storage.get(RATINGS_STORAGE_KEY, {});
  ratings[article.id] = vote;
  storage.set(RATINGS_STORAGE_KEY, ratings);
  renderApp();
});

initTheme();
initMobileMenu();
initSearch();

window.addEventListener('hashchange', renderApp);
renderApp();