import { ARTICLES, GLOSSARY } from "../data/articles";
import { createElement, debounce } from "../utils/helpers";

const findMatches = (rawQuery) => {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return [];

  const results = [];

  ARTICLES.forEach((article) => {
    const inTitle = article.title.toLowerCase().includes(query);
    const inSummary = article.summary.toLowerCase().includes(query);

    const inBlocks = article.blocks.some((block) => {
      if (block.text && block.text.toLowerCase().includes(query)) return true;
      if (block.segments) {
        return block.segments.some((seg) => {
          const text = typeof seg === 'string' ? seg : seg.label;
          return text.toLowerCase().includes(query);
        });
      }
      return false;
    });

    if (inTitle || inSummary || inBlocks) {
      results.push({
        articleId: article.id,
        title: article.title,
        meta: `Статья ${article.category}`,
      });
    }
  });

  Object.entries(GLOSSARY).forEach(([termKey, definition]) => {
    if (
      termKey.includes(query) ||
      definition.toLowerCase().includes(query)
    ) {
      const targetArticle = ARTICLES.find((art) =>
        art.blocks.some(
          (b) =>
            b.segments &&
            b.segments.some((s) => typeof s === 'object' && s.term === termKey)
        )
      );

      if (targetArticle) {
        results.push({
          articleId: targetArticle.id,
          title: `Термин: ${termKey.toUpperCase()}`,
          meta: `${definition.slice(0, 65)}...`,
        });
      }
    }
  });

  return results;
};

export const initSearch = () => {
  const input = document.querySelector('.search__input');
  const resultsBox = document.querySelector('.search__results');
  const searchWrapper = input?.closest('.search');

  if (!input || !resultsBox || !searchWrapper) return;

  const hideResults = () => {
    resultsBox.hidden = true;
    input.setAttribute('aria-expanded', 'false');
  };

  const renderResults = (items) => {
    if (items.length === 0) {
      resultsBox.replaceChildren(
        createElement('div', {
          className: 'search__empty',
          textContent: 'Ничего не найдено',
        })
      );
    } else {
      const nodes = items.map((item) => {
        const link = createElement(
          'a',
          {
            className: 'search__item',
            attrs: {
              href: `#${item.articleId}`,
              role: 'option',
            },
          },
          [
            createElement('span', {
              className: 'search__item-title',
              textContent: item.title,
            }),
            createElement('span', {
              className: 'search__item-meta',
              textContent: item.meta,
            }),
          ]
        );

        link.addEventListener('click', () => {
          input.value = '';
          hideResults();
        });

        return link;
      });
      resultsBox.replaceChildren(...nodes);
    }

    resultsBox.hidden = false;
    input.setAttribute('aria-expanded', 'true');
  };

  const handleInput = debounce(() => {
    const query = input.value.trim();
    if (!query) {
      hideResults();
      return;
    }
    const matches = findMatches(query);
    renderResults(matches);
  }, 250);

  input.addEventListener('input', handleInput);

  document.addEventListener('click', (e) => {
    if (!searchWrapper.contains(e.target)) {
      hideResults();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !resultsBox.hidden) {
      hideResults();
      input.focus();
    }
  });
};
