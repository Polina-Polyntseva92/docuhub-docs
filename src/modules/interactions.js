import { GLOSSARY } from "../data/articles";

const findDefinitionByLabel = (labelText) => {
  const normalized = labelText.trim().toLowerCase();
  const entry = Object.entries(GLOSSARY).find(
    ([key, desc]) =>
      normalized.includes(key) || desc.toLowerCase().startsWith(normalized)
  );
  return entry ? entry[1] : Object.values(GLOSSARY).find((_, i) => i >= 0);
};

export const initInteractions = (onVote) => {
  const articleContainer = document.querySelector('.article');
  const tooltip = document.querySelector('.tooltip');
  const zoomModal = document.querySelector('.zoom-modal');
  const zoomImg = document.querySelector('.zoom-modal__img');
  const zoomCaption = document.querySelector('.zoom-modal__caption');
  const zoomClose = document.querySelector('.zoom-modal__close');

  const showTooltip = (trigger) => {
    if (!tooltip) return;
    const text = trigger.getAttribute('data-tooltip') || findDefinitionByLabel(trigger.textContent);
    if (!text) return;

    tooltip.textContent = text;
    tooltip.hidden = false;

    const rect = trigger.getBoundingClientRect();
    const tipRect = tooltip.getBoundingClientRect();

    const left = Math.min(
      Math.max(12, rect.left + rect.width / 2 - tipRect.width / 2),
      window.innerWidth - tipRect.width - 12
    );
    const top = rect.top - tipRect.height - 8 > 8
      ? rect.top - tipRect.height - 8
      : rect.bottom + 8;
    
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
  };

  const hideTooltip = () => {
    if (tooltip) tooltip.hidden = true;
  };

  if (articleContainer) {
    articleContainer.addEventListener('mouseover', (e) => {
      const trigger = e.target.closest('.tooltip-trigger');
      if (trigger) showTooltip(trigger);
    });

    articleContainer.addEventListener('mouseout', (e) => {
      if (e.target.closest('.tooltip-trigger')) hideTooltip();
    });

    articleContainer.addEventListener('focusin', (e) => {
      const trigger = e.target.closest('.tooltip-trigger');
      if (trigger) showTooltip(trigger);
    });

    articleContainer.addEventListener('focusout', (e) => {
      if (e.target.closest('.tooltip-trigger')) hideTooltip();
    });

    articleContainer.addEventListener('click', async (e) => {
      const img = e.target.closest('.article__img');
      if (img && zoomModal && zoomImg) {
        zoomImg.src = img.src;
        zoomImg.alt = img.alt;
        const caption = img.closest('figure')?.querySelector('figcaption');
        if (zoomCaption) zoomCaption.textContent = caption ? caption.textContent : '';
        zoomModal.hidden = false;
        zoomClose?.focus();
        return;
      }

      const copyBtn = e.target.closest('.code-block__copy');
      if (copyBtn) {
        const codeText = copyBtn.closest('.code-block')?.querySelector('code')?.textContent || '';
        try {
          await navigator.clipboard.writeText(codeText);
          copyBtn.textContent = 'Скопировано!';
          setTimeout(() => {
            copyBtn.textContent = 'Копировать';
          }, 2000);
        } catch {
          copyBtn.textContent = 'Ошибка копирования';
        }
        return;
      }

      const ratingBtn = e.target.closest('.rating__btn');
      if (ratingBtn && onVote) {
        const isYes = ratingBtn.textContent.includes('Да');
        onVote(isYes ? 'yes' : 'no');
      }
    });
  }

  const closeZoom = () => {
    if (zoomModal && !zoomModal.hidden) {
      zoomModal.hidden = true;
    }
  };

  zoomClose?.addEventListener('click', closeZoom);
  zoomModal?.addEventListener('click', (e) => {
    if (event.target === zoomModal) closeZoom();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      hideTooltip();
      closeZoom();
    }
  });
};