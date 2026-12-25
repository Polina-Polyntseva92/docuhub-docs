import { GLOSSARY } from "../data/articles";
import { createElement } from '../utils/helpers';

const renderParagraph = (segments) => {
  return segments.map((segment) => {
    if (typeof segment === 'string') {
      return segment;
    }

    const definition = GLOSSARY[segment.term] || '';

    return createElement('button', {
      className: 'tooltip-trigger',
      textContent: segment.label,
      attrs: {
        type: 'button',
        'aria-describedby': 'global-tooltip',
      },
      dataset: {
        tooltip: definition,
      }
    });
  });
};

const renderBlock = (block) => {
  switch (block.type) {
    case 'heading': {
      const tag = block.level === 3 ? 'h3' : 'h2';
      return createElement(tag, {
        className: `acticle__${tag}`,
        textContent: block.text,
        attrs: { id: block.id },
      });
    }
      
    case 'paragraph':
      return createElement('p', { className: 'acticle__p' }, renderParagraph(block.segments));
    
    case 'code':
      return createElement('div', { className: 'code-block' }, [
        createElement('button', {
          className: 'code-block__copy',
          textContent: 'Копировать',
          attrs: {
            type: 'button',
            'aria-label': 'Скопировать код',
          },
        }),
        createElement('pre', { className: 'code-block__pre' }, [
          createElement('code', { textContent: block.code }),
        ])
      ]);
    
    case 'image':
      return createElement('figure', { className: 'article__figure' }, [
        createElement('img', {
          className: 'article__img',
          attrs: {
            src: block.src,
            alt: block.alt,
            tabindex: '0',
            role: 'button',
            'aria-label': `${block.alt} - нажмите для увеличения`,
          },
        }),
        block.caption ? createElement('figcaption', {
          className: 'article__caption',
          textContent: block.caption,
        }) : null,
      ]);
    
    case 'table':
      return createElement('div', { className: 'article__table-wrap' }, [
        createElement('table', { className: 'article__table' }, [
          createElement('thead', {}, [
            createElement('tr', {}, block.headers.map((header) =>
              createElement('th', { textContent: header }))
            ),
          ]),
          createElement('tbody', {}, block.rows.map((row) =>
            createElement('tr', {}, row.map((cell) => createElement('td', { textContent: cell })))
          )),
        ]),
      ]);
    
    case 'callout':
      return createElement('div', {
        className: `callout callout--${block.variant || 'info'}`,
        textContent: block.text,
        attrs: {
          role: 'note',
        },
      });
    
    default:
      return null;
  }
};

export const renderArticle = (container, article, currentVote = null) => {
  if (!container || !article) return;

  const meta = createElement('div', { className: 'article__table-wrap' }, [
    createElement('span', { textContent: article.category }),
    createElement('span', { textContent: '•' }),
    createElement('span', { textContent: `Обновлено: ${article.updateAt}` }),
    createElement('span', { textContent: '•' }),
    createElement('span', { textContent: article.readTime }),
  ]);

  const title = createElement('h1', {
    className: 'article__title',
    textContent: article.title,
  });

  const contentBlocks = article.blocks.map(renderBlock).filter(Boolean);

  const ratingSection = createElement('section', {
    className: 'rating',
    attrs: { 'aria-label': `Оценка статьи` },
  },
    [
      createElement('span', {
        className: 'rating__label',
        textContent: 'Была ли эта статья полезной?',
      }),
      createElement('div', { className: 'rating__buttons' }, [
        createElement('button', {
          className: `rating__btn ${currentVote === 'yes' ? 'rating__btn--active' : ''
            }`,
          textContent: 'Да, помогло',
          attrs: {
            type: `button`,
            'aria-pressed': String(currentVote === 'yes'),
          },
        }),
        createElement('button', {
          className: `rating__btn ${currentVote === 'no' ? 'rating__btn--active' : ''
            }`,
          textContent: 'Можно улучшить',
          attrs: {
            type: `button`,
            'aria-pressed': String(currentVote === 'no'),
          },
        }),
      ]),
    ]);

  container.replaceChildren(meta, title, ...contentBlocks, ratingSection);
};