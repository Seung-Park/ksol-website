// ==========================================
// Columns Page JavaScript
// ==========================================

let allArticles = [];
let currentFilter = 'all';

document.addEventListener('DOMContentLoaded', function() {
    loadAllColumns();
    initFilters();
});

async function loadAllColumns() {
    const container = document.getElementById('allColumnsGrid');
    if (!container) return;

    try {
        const response = await fetch('articles/articles.json');
        if (response.ok) {
            allArticles = await response.json();
        } else {
            allArticles = getSampleArticles();
        }
    } catch (error) {
        allArticles = getSampleArticles();
    }

    renderAllColumns();
}

function renderAllColumns(filterCategory = 'all') {
    const container = document.getElementById('allColumnsGrid');
    const currentLang = window.KSOLApp ? window.KSOLApp.currentLang() : 'ko';
    
    let filtered = allArticles;
    if (filterCategory !== 'all') {
        filtered = allArticles.filter(article => 
            article.category_ko === filterCategory || article.category_en === filterCategory
        );
    }

    container.innerHTML = filtered.map(article => {
        const categoryText = currentLang === 'ko' ? article.category_ko : article.category_en;
        const titleText = currentLang === 'ko' ? article.title_ko : article.title_en;
        const excerptText = currentLang === 'ko' ? article.excerpt_ko : article.excerpt_en;
        const readMoreText = currentLang === 'ko' ? '자세히 읽기 →' : 'Read More →';
        
        // If external URL exists, link to it, otherwise link to detail page
        const linkUrl = article.external_url || `column-detail.html?id=${article.id}`;
        const linkTarget = article.external_url ? '_blank' : '_self';
        
        return `
            <a href="${linkUrl}" target="${linkTarget}" class="column-card">
                <div class="column-card-content">
                    <div class="column-meta">
                        <span class="column-category">${categoryText}</span>
                        <span class="column-date">${article.date}</span>
                    </div>
                    <h3 class="column-card-title">${titleText}</h3>
                    <p class="column-excerpt">${excerptText}</p>
                    <span class="column-read-more">${readMoreText}</span>
                </div>
            </a>
        `;
    }).join('');
}

function initFilters() {
    const filters = document.getElementById('columnsFilters');
    if (!filters) return;

    filters.addEventListener('click', function(e) {
        if (e.target.classList.contains('filter-btn')) {
            // Remove active from all buttons
            filters.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            // Add active to clicked button
            e.target.classList.add('active');
            
            // Get category and filter
            const category = e.target.dataset.category;
            currentFilter = category;
            renderAllColumns(category);
        }
    });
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
            date: '2025-04-15',
            external_url: 'https://www.kseattle.com/%ec%a0%84%eb%ac%b8%ea%b0%80%ec%b9%bc%eb%9f%bc/%eb%b6%80%eb%8f%99%ec%82%b0/%eb%b6%80%eb%8f%99%ec%82%b0-%ec%b9%bc%eb%9f%bc/?uid=928817&mod=document'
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
        },
        {
            id: 'article-4',
            title_ko: '식당 매매 시 필수 확인 항목',
            title_en: 'Essential Checklist for Restaurant Transactions',
            excerpt_ko: '식당이나 요식업 사업체를 매입할 때 반드시 확인해야 할 항목들을 정리했습니다.',
            excerpt_en: 'Compiled essential items to check when purchasing a restaurant or food service business.',
            category_ko: '사업체',
            category_en: 'Business',
            date: '2025-03-28'
        },
        {
            id: 'article-5',
            title_ko: '사업체의 유형: LLC, C-Corp, S-Corp 비교',
            title_en: 'Business Entity Types: Comparing LLC, C-Corp, and S-Corp',
            excerpt_ko: '사업을 시작할 때 선택할 수 있는 다양한 법인 형태를 비교 분석합니다.',
            excerpt_en: 'Comparative analysis of various business entity forms available when starting a business.',
            category_ko: '신규사업',
            category_en: 'New Business',
            date: '2025-03-20'
        },
        {
            id: 'article-6',
            title_ko: '워싱턴주가 비즈니스와 이민에 적합한 이유',
            title_en: 'Why Washington State is Ideal for Business and Immigration',
            excerpt_ko: '워싱턴주의 비즈니스 환경, 세금 혜택, 생활 여건 등을 종합적으로 분석합니다.',
            excerpt_en: 'Comprehensive analysis of Washington State\'s business environment, tax benefits, and living conditions.',
            category_ko: '신규사업',
            category_en: 'New Business',
            date: '2025-03-15'
        }
    ];
}
