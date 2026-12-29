import { createElement } from '../utils/helpers';

let activeObserver = null;

export const renderToc = (tocList, articleContainer) => {
  if (!tocList || !articleContainer) return;

  if (activeObserver) {
    activeObserver.disconnect();
    activeObserver = null;
  }

  const headings = Array.from(
    articleContainer.querySelectorAll('h2[id], h3[id]')
  );

  if (headings.length === 0) {
    tocList.replaceChildren();
    return;
  }

  const items = headings.map((heading) => {
    const levelClass = heading.tagName.toLowerCase() === 'h3' ? 'toc__item--h3' : '';

    return createElement('li', { className: `toc__item ${levelClass}` }, [
      createElement('a', {
        className: 'toc__link',
        textContent: heading.textContent,
        attrs: { href: `${heading.id}` },
      }),
    ]);
  });

  tocList.replaceChildren(...items);

  const links = Array.from(tocList.querySelectorAll('.toc__link'));
  const setActiveLink = (id) => {
    links.forEach((link) => {
      link.classList.toggle('toc__link--active');
    });
  };

  setActiveLink(headings[0].id);

  activeObserver = new IntersectionObserver(
    (entries) => {
      const visibleEntry = entries.find((entry) => entry.isIntersecting);
      if (visibleEntry) {
        setActiveLink(visibleEntry.target.id);
      }
    },
    {
      rootMargin: '-80px 0px -65px 0px',
      threshold: 0,
    }
  );

  headings.forEach((heading) => activeObserver.observe(heading));
}