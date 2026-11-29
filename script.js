document.addEventListener('DOMContentLoaded', () => {
  const dropdownToggle = document.getElementById('dropdownToggle');
  const dropdownMenu = document.getElementById('dropdownMenu');

  if (dropdownToggle && dropdownMenu) {
    dropdownToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      const isOpen = dropdownMenu.classList.toggle('dropdown--open');
      dropdownToggle.classList.toggle('header__link--open', isOpen);
      dropdownToggle.setAttribute('aria-expanded', isOpen);
    });

    document.addEventListener('click', (event) => {
      if (!dropdownMenu.contains(event.target) && !dropdownToggle.contains(event.target)) {
        dropdownMenu.classList.remove('dropdown--open');
        dropdownToggle.classList.remove('header__link--open');
        dropdownToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const filterButtons = document.querySelectorAll('.filters__btn');
  const cards = document.querySelectorAll('.card[data-era]');
  const grid = document.querySelector('.featured__grid');

  if (grid && filterButtons.length > 0) {
    const emptyMessage = document.createElement('div');
    emptyMessage.className = 'featured__empty';
    emptyMessage.textContent = '> [0 ARCHIVOS ENCONTRADOS EN ESTA ÉPOCA — PRÓXIMAMENTE]';
    grid.after(emptyMessage);

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('filters__btn--active'));
        btn.classList.add('filters__btn--active');

        const filter = btn.getAttribute('data-filter');
        let visibleCount = 0;

        cards.forEach((card) => {
          if (filter === 'all' || card.getAttribute('data-era') === filter) {
            card.classList.remove('card--hidden');
            visibleCount++;
          } else {
            card.classList.add('card--hidden');
          }
        });

        if (visibleCount === 0) {
          emptyMessage.classList.add('featured__empty--visible');
        } else {
          emptyMessage.classList.remove('featured__empty--visible');
        }
      });
    });
  }

  const modal = document.getElementById('secretModal');
  const modalClose = document.getElementById('modalClose');
  const modalImage = document.getElementById('modalImage');
  const modalMeta = document.getElementById('modalMeta');
  const modalTitle = document.getElementById('modalTitle');
  const modalText = document.getElementById('modalText');
  const openModalButtons = document.querySelectorAll('.card__btn');

  if (modal) {
    openModalButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        modalImage.src = btn.getAttribute('data-img');
        modalImage.alt = btn.getAttribute('data-title');
        modalMeta.textContent = btn.getAttribute('data-meta');
        modalTitle.textContent = btn.getAttribute('data-title');
        modalText.textContent = btn.getAttribute('data-detail');
        modal.classList.add('modal--open');
        modal.setAttribute('aria-hidden', 'false');
      });
    });

    modalClose.addEventListener('click', () => {
      modal.classList.remove('modal--open');
      modal.setAttribute('aria-hidden', 'true');
    });

    modal.addEventListener('click', (event) => {
      if (event.target === modal) {
        modal.classList.remove('modal--open');
        modal.setAttribute('aria-hidden', 'true');
      }
    });
  }
});
