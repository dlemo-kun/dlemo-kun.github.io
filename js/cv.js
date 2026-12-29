document.addEventListener('DOMContentLoaded', function () {
  // Control del menú móvil
  const menuToggle = document.getElementById('menuToggle');
  const sidebar = document.getElementById('side-bar');

  // sidebar.classList.toggle('active');
  updateMenuToggleSVG();

  menuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    sidebar.classList.toggle('active');
    updateMenuToggleSVG();
  });

  function updateMenuToggleSVG() {
    menuToggle.innerHTML = sidebar.classList.contains('active') 
      ? '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" class="bi bi-list-nested" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M4.5 11.5A.5.5 0 0 1 5 11h10a.5.5 0 0 1 0 1H5a.5.5 0 0 1-.5-.5m-2-4A.5.5 0 0 1 3 7h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m-2-4A.5.5 0 0 1 1 3h10a.5.5 0 0 1 0 1H1a.5.5 0 0 1-.5-.5"/></svg>' 
      : '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" class="bi bi-list" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"/></svg>';
  }
  // Cerrar menú al hacer click fuera
  document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768 && !sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
      sidebar.classList.remove('active');
      updateMenuToggleSVG();
    }
  });

  // Igualar la altura de cada elemento (por posición) dentro de los .post-img-container-new de un mismo .post-img-div
  function equalizePostImgContainers() {
    document.querySelectorAll('.post-img-div').forEach((group) => {
      const containers = group.querySelectorAll(':scope > .post-img-container-new');
      if (containers.length === 0) return;

      // Restablecer alturas para recalcular correctamente
      containers.forEach((container) => {
        Array.from(container.children).forEach((child) => {
          child.style.height = '';
        });
      });

      // No aplicar si el grid tiene una sola columna
      const gridColumns = getComputedStyle(group).gridTemplateColumns.trim();
      const columnCount = gridColumns && gridColumns !== 'none' ? gridColumns.split(/\s+/).length : 1;
      if (columnCount <= 1) return;

      // Agrupar contenedores por fila según su posición vertical
      const rows = [];
      containers.forEach((container) => {
        const top = container.getBoundingClientRect().top;
        const lastRow = rows[rows.length - 1];
        if (!lastRow || Math.abs(top - lastRow.top) > 2) {
          rows.push({ top, items: [container] });
        } else {
          lastRow.items.push(container);
        }
      });

      // Igualar alturas solo entre contenedores de la misma fila
      rows.forEach(({ items }) => {
        if (items.length <= 1) return;

        let maxChildren = 0;
        items.forEach((container) => {
          if (container.children.length > maxChildren) {
            maxChildren = container.children.length;
          }
        });

        for (let i = 0; i < maxChildren; i++) {
          let maxHeight = 0;

          items.forEach((container) => {
            const child = container.children[i];
            if (child) {
              const height = child.getBoundingClientRect().height;
              if (height > maxHeight) {
                maxHeight = height;
              }
            }
          });

          if (maxHeight > 0) {
            items.forEach((container) => {
              const child = container.children[i];
              if (child) {
                child.style.height = `${maxHeight}px`;
              }
            });
          }
        }
      });
    });
  }

  // Ejecutar al cargar el DOM, al terminar de cargar imágenes y al redimensionar
  equalizePostImgContainers();
  window.addEventListener('load', equalizePostImgContainers);

  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(equalizePostImgContainers, 100);
  });
});
