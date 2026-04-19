// ==========================================
// K-SOL Website - Main JavaScript
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initLanguageToggle();
    initMobileMenu();
    initScrollEffects();
    initAOS();
    loadRecentColumns();
});

// ==========================================
// Language Toggle (Korean/English)
// ==========================================

let currentLang = 'ko'; // Default language

function initLanguageToggle() {
    const langToggle = document.getElementById('langToggle');
    if (!langToggle) return;

    // Load saved language preference
    const savedLang = localStorage.getItem('ksol-language') || 'ko';
    setLanguage(savedLang);

    langToggle.addEventListener('click', function() {
        const newLang = currentLang === 'ko' ? 'en' : 'ko';
        setLanguage(newLang);
    });
}

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('ksol-language', lang);

    // Update toggle buttons
    document.querySelectorAll('.lang-option').forEach(option => {
        if (option.dataset.lang === lang) {
            option.classList.add('active');
        } else {
            option.classList.remove('active');
        }
    });

    // Update all bilingual content
    document.querySelectorAll('[data-ko][data-en]').forEach(element => {
        const text = lang === 'ko' ? element.dataset.ko : element.dataset.en;
        
        // Handle different element types
        if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
            element.placeholder = text;
        } else {
            element.textContent = text;
        }
    });

    // Update HTML lang attribute
    document.documentElement.lang = lang;
}

// ==========================================
// Mobile Menu
// ==========================================

function initMobileMenu() {
    const toggle = document.getElementById('mobileMenuToggle');
    const navLinks = document.querySelector('.nav-links');
    
    if (!toggle || !navLinks) return;

    toggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        toggle.classList.toggle('active');
    });

    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!toggle.contains(e.target) && !navLinks.contains(e.target)) {
            navLinks.classList.remove('active');
            toggle.classList.remove('active');
        }
    });
}

// ==========================================
// Scroll Effects
// ==========================================

function initScrollEffects() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ==========================================
// Animate on Scroll (AOS)
// ==========================================

function initAOS() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.aosDelay || 0;
                setTimeout(() => {
                    entry.target.classList.add('aos-animate');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-aos]').forEach(element => {
        observer.observe(element);
    });
}

// ==========================================
// Load Recent Columns (Dynamic Content)
// ==========================================

async function loadRecentColumns() {
    const container = document.getElementById('recentColumns');
    if (!container) return;

    try {
        // Try to load from articles.json
        const response = await fetch('articles/articles.json');
        
        if (response.ok) {
            const articles = await response.json();
            const recent = articles.slice(0, 3); // Get 3 most recent
            renderColumns(container, recent);
        } else {
            // Fallback to sample data if articles.json doesn't exist
            renderColumns(container, getSampleArticles());
        }
    } catch (error) {
        // If fetch fails, use sample data
        renderColumns(container, getSampleArticles());
    }
}

function renderColumns(container, articles) {
    container.innerHTML = articles.map(article => `
        <a href="columns.html#${article.id}" class="column-card">
            <div class="column-card-content">
                <div class="column-meta">
                    <span class="column-category">${currentLang === 'ko' ? article.category_ko : article.category_en}</span>
                    <span class="column-date">${article.date}</span>
                </div>
                <h3 class="column-card-title">${currentLang === 'ko' ? article.title_ko : article.title_en}</h3>
                <p class="column-excerpt">${currentLang === 'ko' ? article.excerpt_ko : article.excerpt_en}</p>
                <span class="column-read-more">${currentLang === 'ko' ? '자세히 읽기 →' : 'Read More →'}</span>
            </div>
        </a>
    `).join('');
}

function getSampleArticles() {
    return [
        {
            id: 'article-1',
            title_ko: '투자자를 위한 하나의 크고 아름다운 법안의 개요',
            title_en: 'Overview of the One Big Beautiful Bill for Investors',
            excerpt_ko: '부동산 투자자들이 알아야 할 새로운 세법 변화와 그 영향을 분석합니다.',
            excerpt_en: 'Analyzing new tax law changes and their impact on real estate investors.',
            category_ko: '세무',
            category_en: 'Tax',
            date: '2025-04-15'
        },
        {
            id: 'article-2',
            title_ko: '1031 교환: 부동산 투자의 세금이연 전략',
            title_en: '1031 Exchange: Tax Deferral Strategy for Real Estate Investment',
            excerpt_ko: '1031 교환을 통한 세금 이연 전략과 실제 적용 사례를 소개합니다.',
            excerpt_en: 'Introduction to tax deferral strategies through 1031 exchanges and real-world application cases.',
            category_ko: '부동산',
            category_en: 'Real Estate',
            date: '2025-04-10'
        },
        {
            id: 'article-3',
            title_ko: '첫 주택 구매자를 위한 정부 지원 프로그램',
            title_en: 'Government Support Programs for First-Time Homebuyers',
            excerpt_ko: '워싱턴주에서 첫 주택을 구매하는 분들을 위한 다양한 지원 프로그램을 안내합니다.',
            excerpt_en: 'Guide to various support programs for first-time homebuyers in Washington State.',
            category_ko: '부동산',
            category_en: 'Real Estate',
            date: '2025-04-05'
        }
    ];
}

// ==========================================
// Form Handling (for Netlify Forms)
// ==========================================

function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        const submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.textContent = currentLang === 'ko' ? '전송 중...' : 'Sending...';
    });
}

// ==========================================
// Utility Functions
// ==========================================

function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    
    if (currentLang === 'ko') {
        return date.toLocaleDateString('ko-KR', options);
    } else {
        return date.toLocaleDateString('en-US', options);
    }
}

// ==========================================
// Export for use in other pages
// ==========================================

window.KSOLApp = {
    setLanguage,
    formatDate,
    currentLang: () => currentLang
};
