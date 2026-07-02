document.addEventListener('DOMContentLoaded', function () {
    const header = document.getElementById('mainHeader');
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');
    const learnMoreBtn = document.getElementById('learnMoreBtn');
    const moreArticlesBtn = document.getElementById('moreArticlesBtn');
    const supportBtn = document.getElementById('supportBtn');

    let lastScrollTop = 0;
    let isMenuOpen = false;

    // Инициализация меню
    function initMenu() {
        if (window.innerWidth <= 992) {
            // Мобильный вид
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
            // Десктопный вид
            if (menuToggle) {
                menuToggle.style.display = 'none';
            }

            if (mainNav) {
                mainNav.style.display = 'flex';
                mainNav.classList.remove('active');
            }
        }
    }

    // Инициализация при загрузке
    initMenu();

    // Обработчик скролла для скрытия хедера
    window.addEventListener('scroll', function () {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        // Закрываем меню при скролле на мобильных
        if (window.innerWidth <= 992 && isMenuOpen) {
            closeMenu();
        }

        // Логика скрытия/показа хедера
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

    // Функция открытия меню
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

    // Функция закрытия меню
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

    // Обработчики для меню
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

        // Клик по ссылкам меню на мобильных
        const navLinks = mainNav.querySelectorAll('.nav-slab');
        navLinks.forEach(link => {
            link.addEventListener('click', function () {
                if (window.innerWidth <= 992) {
                    closeMenu();
                }
            });
        });

        // Закрытие меню при клике вне его
        document.addEventListener('click', function (event) {
            if (window.innerWidth <= 992 &&
                isMenuOpen &&
                !mainNav.contains(event.target) &&
                !menuToggle.contains(event.target)) {
                closeMenu();
            }
        });

        // Закрытие меню по Escape
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && isMenuOpen) {
                closeMenu();
            }
        });
    }

    // Обработчик кнопки "Узнать подробнее"
    if (learnMoreBtn) {
        learnMoreBtn.addEventListener('click', function () {
            const firstArticle = document.getElementById('firstArticle');
            if (firstArticle) {
                firstArticle.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    }

    // Обработчик кнопки "Больше статей"
    if (moreArticlesBtn) {
        moreArticlesBtn.addEventListener('click', function () {
            window.location.href = 'articles.html';
        });
    }

    // Обработчик кнопки "Поддержать проект" в футере
    if (supportBtn) {
        supportBtn.addEventListener('click', function () {
            window.location.href = '#';
        });
    }

    // Обработчик ресайза окна
    let resizeTimer;
    window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
            initMenu();

            // Закрываем меню при переходе на десктоп
            if (window.innerWidth > 992 && isMenuOpen) {
                closeMenu();
            }
        }, 250);
    });

    // Анимация при появлении секций статей
    const slabs = document.querySelectorAll('.article-slab');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    slabs.forEach(slab => {
        const index = Array.from(slabs).indexOf(slab);
        slab.style.animationDelay = `${0.3 + (index * 0.3)}s`;
        observer.observe(slab);
    });

    // Анимация при наведении на навигационные ссылки
    const navLinks = document.querySelectorAll('.nav-slab, .foundation-link');
    navLinks.forEach(link => {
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

    // Анимация при нажатии на кнопки
    const buttons = document.querySelectorAll('.concrete-button, .more-articles-button, .support-button');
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

    // Обработка hero-image на мобильных устройствах
    function handleHeroImage() {
        const heroImage = document.querySelector('.hero-image');

        if (window.innerWidth <= 992) {
            if (heroImage) {
                const heroMonolith = document.querySelector('.hero-monolith');
                if (heroMonolith && !heroImage.parentNode.isSameNode(heroMonolith)) {
                    heroMonolith.appendChild(heroImage);
                }
            }
        }
    }

    handleHeroImage();
    window.addEventListener('resize', handleHeroImage);
});