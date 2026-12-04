(() => {
  const header = document.querySelector('[data-header]');
  const menuButton = document.querySelector('[data-menu-toggle]');
  const navigation = document.querySelector('[data-nav]');
  const year = document.querySelector('[data-year]');
  const form = document.querySelector('[data-contact-form]');
  const formStatus = document.querySelector('[data-form-status]');

  if (year) year.textContent = String(new Date().getFullYear());

  const updateHeader = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
  };

  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  if (menuButton && navigation) {
    const closeMenu = () => {
      navigation.classList.remove('is-open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.querySelector('.sr-only').textContent = 'Abrir menú';
    };

    menuButton.addEventListener('click', () => {
      const willOpen = !navigation.classList.contains('is-open');
      navigation.classList.toggle('is-open', willOpen);
      menuButton.setAttribute('aria-expanded', String(willOpen));
      menuButton.querySelector('.sr-only').textContent = willOpen ? 'Cerrar menú' : 'Abrir menú';
    });

    navigation.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeMenu();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  if (form && formStatus) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      if (!form.checkValidity()) {
        formStatus.textContent = 'Revisa los campos obligatorios antes de continuar.';
        form.reportValidity();
        return;
      }

      const data = new FormData(form);
      const subject = `Consulta web · ${data.get('service')}`;
      const body = [
        `Nombre: ${data.get('name')}`,
        `Correo: ${data.get('email')}`,
        `Organización: ${data.get('organization') || 'No indicada'}`,
        `Servicio: ${data.get('service')}`,
        '',
        'Descripción general del proyecto:',
        String(data.get('message')).trim()
      ].join('\n');

      formStatus.textContent = 'Abriendo tu aplicación de correo para que revises y envíes el mensaje.';
      window.location.href = `mailto:info@pharmadietics.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  }
})();
