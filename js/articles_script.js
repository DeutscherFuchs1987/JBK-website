document.addEventListener('DOMContentLoaded', function () {
    
    const header = document.getElementById('mainHeader');
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');
    const supportBtn = document.getElementById('supportBtn');

    let lastScrollTop = 0;
    let isMenuOpen = false;

    // Инициализация меню
    function initMenu() {
        if (window.innerWidth <= 992) {
            // Мобильный режим
            if (menuToggle) {
                menuToggle.style.display = 'flex';
                menuToggle.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
            }

            if (mainNav) {
                mainNav.style.display = 'none';
                mainNav.classList.remove('active');
            }
        } else {
            // Десктоп режим
            if (menuToggle) {
                menuToggle.style.display = 'none';
            }

            if (mainNav) {
                mainNav.style.display = 'flex';
                mainNav.classList.remove('active');
            }
        }
    }

    initMenu();

    // Скрытие хедера при скролле
    window.addEventListener('scroll', function () {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        // Закрываем меню при скролле на мобильных
        if (window.innerWidth <= 992 && isMenuOpen) {
            closeMenu();
        }

        // Показываем/скрываем хедер
        if (scrollTop > 100) {
            if (scrollTop > lastScrollTop && !isMenuOpen) {
                header.classList.add('hidden');
            } else {
                header.classList.remove('hidden');
            }
        } else {
            header.classList.remove('hidden');
        }

        lastScrollTop = scrollTop;
    });

    // Функции меню
    function openMenu() {
        if (menuToggle) {
            menuToggle.classList.add('active');
            menuToggle.setAttribute('aria-expanded', 'true');
        }

        if (mainNav) {
            mainNav.style.display = 'flex';
            setTimeout(() => {
                mainNav.classList.add('active');
            }, 10);
        }

        document.body.style.overflow = 'hidden';
        isMenuOpen = true;
    }

    function closeMenu() {
        if (menuToggle) {
            menuToggle.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
        }

        if (mainNav) {
            mainNav.classList.remove('active');

            setTimeout(() => {
                if (mainNav && !mainNav.classList.contains('active')) {
                    mainNav.style.display = 'none';
                }
            }, 400);
        }

        document.body.style.overflow = '';
        isMenuOpen = false;
    }

    // Обработчики меню
    if (menuToggle && mainNav) {
        // Клик по бургеру
        menuToggle.addEventListener('click', function (e) {
            e.stopPropagation();

            if (isMenuOpen) {
                closeMenu();
            } else {
                openMenu();
            }
        });

        // Клик по ссылкам меню
        const navLinks = mainNav.querySelectorAll('.nav-slab');
        navLinks.forEach(link => {
            link.addEventListener('click', function () {
                if (window.innerWidth <= 992) {
                    closeMenu();
                }
            });
        });

        // Клик вне меню
        document.addEventListener('click', function (event) {
            if (window.innerWidth <= 992 &&
                isMenuOpen &&
                !mainNav.contains(event.target) &&
                !menuToggle.contains(event.target)) {
                closeMenu();
            }
        });

        // Закрытие по Escape
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && isMenuOpen) {
                closeMenu();
            }
        });
    }

    // Кнопка поддержки
    if (supportBtn) {
        supportBtn.addEventListener('click', function () {
            window.location.href = '#';
        });
    }

    // Ресайз окна
    let resizeTimer;
    window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
            initMenu();

            if (window.innerWidth > 992 && isMenuOpen) {
                closeMenu();
            }
        }, 250);
    });

    // Ховер-эффекты для навигации
    const navLinksAll = document.querySelectorAll('.nav-slab, .foundation-link');
    navLinksAll.forEach(link => {
        link.addEventListener('mouseenter', function () {
            if (window.innerWidth > 992) {
                this.style.transform = 'translateY(-3px)';
            }
        });

        link.addEventListener('mouseleave', function () {
            if (window.innerWidth > 992 && !this.classList.contains('active')) {
                this.style.transform = 'translateY(0)';
            }
        });
    });

    // Ховер-эффекты для кнопок
    const buttons = document.querySelectorAll('.support-button');
    buttons.forEach(button => {
        button.addEventListener('mousedown', function () {
            this.style.transform = 'translateY(2px)';
        });

        button.addEventListener('mouseup', function () {
            this.style.transform = '';
        });

        button.addEventListener('mouseleave', function () {
            this.style.transform = '';
        });
    });


    // Конфигурация
    const ITEMS_PER_PAGE = 6;
    const VISIBLE_PAGES = 5;

    // Элементы страницы статей
    const filterToggle = document.getElementById('filterToggle');
    const filtersDropdown = document.getElementById('filtersDropdown');
    const filtersClose = document.getElementById('filtersClose');
    const filterCheckboxes = document.querySelectorAll('input[name="category"]');
    const filtersApply = document.getElementById('filtersApply');
    const filtersReset = document.getElementById('filtersReset');
    const activeFilters = document.getElementById('activeFilters');
    const filterTags = document.getElementById('filterTags');
    const searchInput = document.getElementById('searchInput');
    const searchClear = document.getElementById('searchClear');
    const articlesGrid = document.getElementById('articlesGrid');
    const articleCards = document.querySelectorAll('.article-card');
    const articlesEmpty = document.getElementById('articlesEmpty');
    const resetAllFilters = document.getElementById('resetAllFilters');
    const paginationContainer = document.querySelector('.articles-pagination');

    // Состояние фильтров и пагинации
    let activeCategoryFilters = new Set();
    let searchQuery = '';
    let allArticles = Array.from(articleCards);
    let currentPage = 1;
    let totalPages = 1;
    let filteredArticles = [];

    // Инициализация страницы статей
    function initArticlesPage() {
        filteredArticles = [...allArticles];
        totalPages = Math.max(1, Math.ceil(filteredArticles.length / ITEMS_PER_PAGE));

        updateArticlesDisplay();
        setupArticlesEventListeners();
        updatePagination();
        updateFilterTags();
    }



    function setupArticlesEventListeners() {
        // Открытие/закрытие меню фильтров
        if (filterToggle && filtersDropdown) {
            filterToggle.addEventListener('click', function (e) {
                e.stopPropagation();
                filterToggle.classList.toggle('active');
                filtersDropdown.classList.toggle('show');
            });

            filtersClose.addEventListener('click', function () {
                filterToggle.classList.remove('active');
                filtersDropdown.classList.remove('show');
            });

            document.addEventListener('click', function (e) {
                if (!filtersDropdown.contains(e.target) && !filterToggle.contains(e.target)) {
                    filterToggle.classList.remove('active');
                    filtersDropdown.classList.remove('show');
                }
            });
        }

        // Применение фильтров
        if (filtersApply) {
            filtersApply.addEventListener('click', function () {
                filterToggle.classList.remove('active');
                filtersDropdown.classList.remove('show');
                updateActiveFilters();
                filterArticles();
                goToPage(1);
            });
        }

        // Сброс фильтров
        if (filtersReset) {
            filtersReset.addEventListener('click', function () {
                resetFilters();
            });
        }

        // Поиск
        if (searchInput) {
            searchInput.addEventListener('input', function () {
                searchQuery = this.value.toLowerCase().trim();
                searchClear.style.display = searchQuery ? 'block' : 'none';
                filterArticles();
                goToPage(1);
            });

            if (searchClear) {
                searchClear.addEventListener('click', function () {
                    searchInput.value = '';
                    searchQuery = '';
                    searchClear.style.display = 'none';
                    filterArticles();
                    goToPage(1);
                });
            }
        }

        if (resetAllFilters) {
            resetAllFilters.addEventListener('click', function () {
                resetFilters();
                goToPage(1);
            });
        }

        initPaginationButtons();
    }


    function initPaginationButtons() {
        if (!paginationContainer) return;


        const prevButton = paginationContainer.querySelector('.pagination-button.prev');
        if (prevButton) {

            const newPrevButton = prevButton.cloneNode(true);
            prevButton.parentNode.replaceChild(newPrevButton, prevButton);
            
            newPrevButton.addEventListener('click', function (e) {
                e.preventDefault();
                if (currentPage > 1) {
                    goToPage(currentPage - 1);
                }
            });
        }


        const nextButton = paginationContainer.querySelector('.pagination-button.next');
        if (nextButton) {

            const newNextButton = nextButton.cloneNode(true);
            nextButton.parentNode.replaceChild(newNextButton, nextButton);
            
            newNextButton.addEventListener('click', function (e) {
                e.preventDefault();
                if (currentPage < totalPages) {
                    goToPage(currentPage + 1);
                }
            });
        }

        const pageButtons = paginationContainer.querySelectorAll('.pagination-page');
        pageButtons.forEach(button => {
            const newButton = button.cloneNode(true);
            button.parentNode.replaceChild(newButton, button);
            
            newButton.addEventListener('click', function (e) {
                e.preventDefault();
                const pageNum = parseInt(this.textContent);
                if (!isNaN(pageNum) && pageNum !== currentPage) {
                    goToPage(pageNum);
                }
            });
        });
    }

    function resetFilters() {
        filterCheckboxes.forEach(checkbox => {
            checkbox.checked = false;
        });

        if (searchInput) {
            searchInput.value = '';
            searchQuery = '';
            searchClear.style.display = 'none';
        }

        activeCategoryFilters.clear();
        updateFilterTags();
        activeFilters.classList.remove('show');
        filterArticles();
        goToPage(1);
    }

    function updateActiveFilters() {
        activeCategoryFilters.clear();

        filterCheckboxes.forEach(checkbox => {
            if (checkbox.checked) {
                activeCategoryFilters.add(checkbox.value);
            }
        });

        updateFilterTags();

        if (activeCategoryFilters.size > 0) {
            activeFilters.classList.add('show');
        } else {
            activeFilters.classList.remove('show');
        }
    }

    function updateFilterTags() {
        if (!filterTags) return;

        filterTags.innerHTML = '';

        filterCheckboxes.forEach(checkbox => {
            if (checkbox.checked) {
                const category = checkbox.value;
                const label = checkbox.nextElementSibling.nextElementSibling.textContent;

                const tag = document.createElement('div');
                tag.className = 'filter-tag';
                tag.innerHTML = `
                    <span>${label}</span>
                    <button class="filter-tag-remove" data-category="${category}">
                        <i class="fas fa-times"></i>
                    </button>
                `;

                filterTags.appendChild(tag);
            }
        });

        document.querySelectorAll('.filter-tag-remove').forEach(button => {
            button.addEventListener('click', function () {
                const category = this.getAttribute('data-category');
                const checkbox = document.querySelector(`input[name="category"][value="${category}"]`);
                if (checkbox) {
                    checkbox.checked = false;
                    updateActiveFilters();
                    filterArticles();
                    goToPage(1);
                }
            });
        });
    }

    function filterArticles() {
        filteredArticles = [];

        allArticles.forEach(card => {
            const categories = card.getAttribute('data-categories').split(' ');
            const title = card.querySelector('.article-card-title').textContent.toLowerCase();
            const excerpt = card.querySelector('.article-card-excerpt').textContent.toLowerCase();

            const categoryMatch = activeCategoryFilters.size === 0 ? true :
                Array.from(activeCategoryFilters).some(category =>
                    categories.includes(category)
                );

            const searchMatch = !searchQuery ||
                title.includes(searchQuery) ||
                excerpt.includes(searchQuery);

            if (categoryMatch && searchMatch) {
                filteredArticles.push(card);
            }
        });

        totalPages = Math.max(1, Math.ceil(filteredArticles.length / ITEMS_PER_PAGE));

        if (currentPage > totalPages) {
            currentPage = totalPages;
        }

        updateArticlesDisplay();
        updatePagination();

        if (articlesEmpty) {
            if (filteredArticles.length === 0) {
                articlesEmpty.classList.add('show');
            } else {
                articlesEmpty.classList.remove('show');
            }
        }
    }

    function updateArticlesDisplay() {
        allArticles.forEach(card => {
            card.style.display = 'none';
        });

        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
        const endIndex = startIndex + ITEMS_PER_PAGE;
        const currentPageArticles = filteredArticles.slice(startIndex, endIndex);

        currentPageArticles.forEach(card => {
            card.style.display = 'flex';
        });
    }


    function goToPage(pageNum) {
        if (pageNum < 1 || pageNum > totalPages || pageNum === currentPage) return;

        currentPage = pageNum;
        updateArticlesDisplay();
        updatePagination();
        scrollToTop();
    }

    function updatePagination() {
        if (!paginationContainer) return;

        const pagesContainer = paginationContainer.querySelector('.pagination-pages');
        if (!pagesContainer) return;


        const prevButton = paginationContainer.querySelector('.pagination-button.prev');
        const nextButton = paginationContainer.querySelector('.pagination-button.next');
        
        if (prevButton) {
            prevButton.disabled = (currentPage === 1);
        }
        if (nextButton) {
            nextButton.disabled = (currentPage === totalPages);
        }


        let pagesHTML = '';

        if (totalPages <= VISIBLE_PAGES) {
            for (let i = 1; i <= totalPages; i++) {
                pagesHTML += createPageButton(i);
            }
        } else {
            let startPage = Math.max(1, currentPage - Math.floor(VISIBLE_PAGES / 2));
            let endPage = Math.min(totalPages, startPage + VISIBLE_PAGES - 1);

            if (endPage - startPage + 1 < VISIBLE_PAGES) {
                startPage = Math.max(1, endPage - VISIBLE_PAGES + 1);
            }

            if (startPage > 1) {
                pagesHTML += createPageButton(1);
                if (startPage > 2) {
                    pagesHTML += '<span class="pagination-ellipsis">...</span>';
                }
            }

            for (let i = startPage; i <= endPage; i++) {
                pagesHTML += createPageButton(i);
            }

            if (endPage < totalPages) {
                if (endPage < totalPages - 1) {
                    pagesHTML += '<span class="pagination-ellipsis">...</span>';
                }
                pagesHTML += createPageButton(totalPages);
            }
        }

        pagesContainer.innerHTML = pagesHTML;

        initPaginationButtons();
        updateArticlesCounter();
    }

    function createPageButton(pageNum) {
        const isActive = pageNum === currentPage;
        return `<button class="pagination-page ${isActive ? 'active' : ''}">${pageNum}</button>`;
    }

    function updateArticlesCounter() {
        if (filteredArticles.length === 0) return;

        const startIndex = (currentPage - 1) * ITEMS_PER_PAGE + 1;
        const endIndex = Math.min(currentPage * ITEMS_PER_PAGE, filteredArticles.length);
        const total = filteredArticles.length;

        let counterElement = document.querySelector('.articles-counter');
        if (!counterElement) {
            counterElement = document.createElement('div');
            counterElement.className = 'articles-counter';
            if (paginationContainer && paginationContainer.parentNode) {
                paginationContainer.parentNode.insertBefore(counterElement, paginationContainer);
            }
        }

        counterElement.innerHTML = `
            <span class="counter-text">
                Показано <strong>${startIndex}-${endIndex}</strong> из <strong>${total}</strong> статей
            </span>
        `;
    }

    function scrollToTop() {
        const gridSection = document.querySelector('.articles-grid-section');
        if (gridSection) {
            gridSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }


    const style = document.createElement('style');
    style.textContent = `
        .articles-counter {
            text-align: center;
            margin-top: 20px;
            color: var(--text-mono);
            font-family: 'Inter', sans-serif;
            font-size: 14px;
            font-weight: 300;
        }
        
        .counter-text strong {
            color: var(--primary-color);
            font-weight: 500;
        }
        
        /* Стили для disabled кнопок */
        .pagination-button:disabled {
            opacity: 0.5;
            cursor: not-allowed;
            pointer-events: none;
        }
        
        .pagination-button:disabled:hover {
            transform: none;
        }
    `;
    document.head.appendChild(style);

    
    initArticlesPage();
});