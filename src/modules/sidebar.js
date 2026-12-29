import { createElement } from '../utils/helpers';

const groupByCategory = (articles) => {
  return articles.reduce((acc, article) => {
    if (!acc[article.category]) {
      acc[article.category] = [];
    }
    acc[article.category].push(article);
    return acc;
  }, {});
};

export const renderSidebar = (navContainer, articles, activeId) => {
  if (!navContainer) return;

  const grouped = groupByCategory(articles);

  const groups = Object.entries(grouped).map(([category, items]) => {
    const listItems = items.map((article) => {
      const isActive = article.id === activeId;
      return createElement('li', { className: 'sidebar__item' }, [
        createElement('a', {
          className: `sidebar__link ${isActive ? 'sidebar__link--active' : ''}`,
          textContent: article.title,
          attrs: {
            href: `#${article.id}`,
            'aria-current': isActive ? 'page' : null,
          },
        }),
      ]);
    });

    return createElement('div', { className: 'sidebar__group' }, [
      createElement('h2', {
        className: 'sidebar__category',
        textContent: category,
      }),
      createElement('ul', { className: 'sidebar__list' }, listItems),
    ]);
  });

  navContainer.replaceChildren(...groups);
};

export const initMobileMenu = () => {
  const toggleBtn = document.querySelector('.header__burger');
  const sidebar = document.querySelector('.sidebar');
  const backgrop = document.querySelector('.sidebar-backdrop');

  if (!toggleBtn || !sidebar || !backgrop) return;

  const setMenuOpen = (isOpen) => {
    sidebar.classList.toggle('sidebar--open', isOpen);
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    backgrop.hidden = !isOpen;
  };

  toggleBtn.addEventListener('click', () => {
    const isCurrentOpen = sidebar.classList.contains('sidebar--open');
    setMenuOpen(!isCurrentOpen);
  });

  backgrop.addEventListener('click', () => setMenuOpen(false));

  sidebar.addEventListener('click', (e) => {
    if (e.key === 'Escape' && sidebar.classList.contains('sidebar--open')) {
      setMenuOpen(false);
      toggleBtn.focus();
    }
  });
};