import './styles/main.scss';
import { ARTICLES } from './data/articles';
import { renderArticle } from './modules/articleRenderer';
import { storage } from './utils/helpers';

const RATINGS_STORAGE_KEY = 'docuhub_ratings_v1';

const getCurrentArticle = () => {
  const hashId = window.location.hash.replace('#', '').trim();
  return ARTICLES.find((item) => item.id === hashId) || ARTICLES[0];
};

const renderApp = () => {
  const articleContainer = document.querySelector('.article');
  const article = getCurrentArticle();
  const ratings = storage.get(RATINGS_STORAGE_KEY, {});

  renderArticle(articleContainer, article, ratings[article.id] || null);
  window.scrollTo({ topp: 0, behavior: 'smooth' });
};

window.addEventListener('hashchange', renderApp);
renderApp();