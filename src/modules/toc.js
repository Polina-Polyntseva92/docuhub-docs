import { createElement } from '../utils/helpers';

let activeObserver = null;
let isTocClickBound = false;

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
        attrs: { href: `#${heading.id}` },
        dataset: { tocId: heading.id },
      }),
    ]);
  });

  tocList.replaceChildren(...items);

  const setActiveLink = (id) => {
    const links = tocList.querySelectorAll('.toc__link');
    links.forEach((link) => {
      link.classList.toggle('toc__link--active');
    });
  };

  if (!isTocClickBound) {
    tocList.addEventListener('click', (event) => {
      const link = event.target.closest('.toc__link');
      if (!link) return;

      event.preventDefault();
      const targetId = link.dataset.tocId;
      const targetHeading = document.getElementById(targetId);

      if (targetHeading) {
        targetHeading.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setActiveLink(targetId);
      }
    });
    isTocClickBound = true;
  }

  setActiveLink(headings[0].id);

  activeObserver = new IntersectionObserver(
    (entries) => {
      const visibleEntry = entries.find((entry) => entry.isIntersecting);
      if (visibleEntry) {
        setActiveLink(visibleEntry.target.id);
      }
    },
    {
      rootMargin: '-80px 0px -65% 0px',
      threshold: 0,
    }
  );

  headings.forEach((heading) => activeObserver.observe(heading));
};
