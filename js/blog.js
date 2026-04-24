document.addEventListener('DOMContentLoaded', () => {
    // Elementos del DOM
    const imgElement = document.getElementById('pageImage');
    const currentPageNum = document.getElementById('currentPageNum');
    const totalPages = document.getElementById('totalPages');
    const totalPagesLabel = document.getElementById('totalPages');
    const btnFirst = document.getElementById('btnFirst');
    const btnPrev = document.getElementById('btnPrev');
    const btnNext = document.getElementById('btnNext');
    const btnLast = document.getElementById('btnLast');

    let pages = []; // Lista ordenada de IDs (ej: [-4, -3, 0, 1, 2, 24])
    let pagesData = {}; // Objeto con las rutas relativas
    let currentIndex = 0;

    const ASSETS_BASE = '/assets/blog/';

    // 1. Cargar el índice desde el JSON
    fetch('/json/blog/blog/index.json')
        .then(response => response.json())
        .then(data => {
            pagesData = data;
            // Obtenemos las llaves, las convertimos a número y las ordenamos
            pages = Object.keys(data)
                .map(Number)
                .sort((a, b) => a - b);

            totalPagesLabel.textContent = pages.length;
            
            // Inicializar en la primera página disponible
            updateDisplay();
        })
        .catch(error => console.error('Error cargando el índice del blog:', error));

    // 2. Función para actualizar la vista
    function updateDisplay() {
        if (pages.length === 0) return;

        const pageId = pages[currentIndex];
        const relativePath = pagesData[pageId];
        
        // Construimos la ruta completa asumiendo /assets/blog/
        imgElement.src = `${ASSETS_BASE}${relativePath}`;
        
        // Actualizamos el número visual (puedes mostrar el ID real o el índice)
        currentPageNum.textContent = currentIndex + 1;
        totalPages.textContent = pages.length;

        // Control de estado de botones
        btnPrev.disabled = currentIndex === 0;
        btnFirst.disabled = currentIndex === 0;
        btnNext.disabled = currentIndex === pages.length - 1;
        btnLast.disabled = currentIndex === pages.length - 1;
    }

    // 3. Eventos de navegación
    btnFirst.addEventListener('click', () => {
        currentIndex = 0;
        updateDisplay();
    });

    btnLast.addEventListener('click', () => {
        currentIndex = pages.length - 1;
        updateDisplay();
    });

    btnPrev.addEventListener('click', () => {
        if (currentIndex > 0) {
            currentIndex--;
            updateDisplay();
        }
    });

    btnNext.addEventListener('click', () => {
        if (currentIndex < pages.length - 1) {
            currentIndex++;
            updateDisplay();
        }
    });

    // 4. Soporte para teclado (opcional, muy útil para lectura)
    document.addEventListener('keydown', (e) => {
        if (e.key === "ArrowLeft") btnPrev.click();
        if (e.key === "ArrowRight") btnNext.click();
    });
});
