// 目的地数据
const destinations = [
    {
        name: '巴黎',
        emoji: '🗼',
        description: '浪漫之都，艺术和文化的中心。参观埃菲尔铁塔、卢浮宫和圣母院。',
        tags: ['欧洲', '文化', '浪漫'],
        season: '4月-10月'
    },
    {
        name: '东京',
        emoji: '🗾',
        description: '现代与传统的完美融合。��验寺庙、购物和美食文化。',
        tags: ['亚洲', '现代', '美食'],
        season: '3月-5月、9月-11月'
    },
    {
        name: '纽约',
        emoji: '🗽',
        description: '永不眠城，摩天大楼和百老汇的故乡。充满活力和机遇。',
        tags: ['美洲', '城市', '购物'],
        season: '4月-6月、9月-11月'
    },
    {
        name: '悉尼',
        emoji: '🏖️',
        description: '美丽的海滨城市，歌剧院和邦迪海滩闻名世界。',
        tags: ['大洋洲', '海滩', '休闲'],
        season: '12月-2月（夏季）'
    },
    {
        name: '罗马',
        emoji: '🏛️',
        description: '永恒之城，古罗马遗迹和梵蒂冈的所在地。',
        tags: ['欧洲', '历史', '宗教'],
        season: '4月-10月'
    },
    {
        name: '泰国',
        emoji: '🏰',
        description: '微笑之国，以其寺庙、海滩和美食文化而闻名。',
        tags: ['亚洲', '海滩', '文化'],
        season: '11月-2月'
    }
];

// 旅游攻略数据
const guides = [
    {
        name: '欧洲之旅',
        emoji: '🚂',
        description: '体验欧洲多国风情。推荐路线：巴黎-阿姆斯特丹-柏林-布拉格。',
        tags: ['15天', '中等预算'],
        difficulty: '中等'
    },
    {
        name: '东南亚探险',
        emoji: '🌴',
        description: '发现东南亚的隐藏宝藏。包括泰国、越南、柬埔寨。',
        tags: ['10天', '低预算'],
        difficulty: '简单'
    },
    {
        name: '日本深度游',
        emoji: '⛩️',
        description: '从京都古刹到东京现代建筑，全面体验日本文化。',
        tags: ['14天', '高预算'],
        difficulty: '中等'
    },
    {
        name: '美国西海岸',
        emoji: '🌉',
        description: '自驾游美国西部，欣赏壮观的自然风景和城市风光。',
        tags: ['10天', '中等预算'],
        difficulty: '简单'
    },
    {
        name: '非洲野生动物',
        emoji: '🦁',
        description: '在肯尼亚和坦桑尼亚进行令人兴奋的野生动物园之旅。',
        tags: ['7天', '高预算'],
        difficulty: '中等'
    },
    {
        name: '印度文化之旅',
        emoji: '🕌',
        description: '探索印度的古老文明，参观泰姬陵、神庙和传统市场。',
        tags: ['12天', '低预算'],
        difficulty: '中等'
    }
];

// 渲染目的地卡片
function renderDestinations() {
    const grid = document.getElementById('destinationGrid');
    grid.innerHTML = destinations.map(dest => `
        <div class="destination-card">
            <div class="card-image">${dest.emoji}</div>
            <div class="card-content">
                <h3>${dest.name}</h3>
                <p>${dest.description}</p>
                <div>
                    ${dest.tags.map(tag => `<span class="card-tag">${tag}</span>`).join('')}
                </div>
                <p style="font-size: 0.9rem; color: #888; margin-top: 10px;"><strong>最佳季节:</strong> ${dest.season}</p>
            </div>
        </div>
    `).join('');
}

// 渲染旅游攻略卡片
function renderGuides() {
    const grid = document.getElementById('guidesGrid');
    grid.innerHTML = guides.map(guide => `
        <div class="guide-card">
            <div class="card-image">${guide.emoji}</div>
            <div class="card-content">
                <h3>${guide.name}</h3>
                <p>${guide.description}</p>
                <div>
                    ${guide.tags.map(tag => `<span class="card-tag">${tag}</span>`).join('')}
                </div>
                <p style="font-size: 0.9rem; color: #888; margin-top: 10px;"><strong>难度:</strong> ${guide.difficulty}</p>
            </div>
        </div>
    `).join('');
}

// 搜索功能
function setupSearch() {
    const searchBtn = document.querySelector('.search-btn');
    const searchInput = document.getElementById('searchInput');

    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });
}

function performSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    
    if (!searchTerm) {
        alert('请输入搜索词');
        return;
    }

    // 搜索目的地
    const matchingDests = destinations.filter(dest => 
        dest.name.toLowerCase().includes(searchTerm) ||
        dest.description.toLowerCase().includes(searchTerm) ||
        dest.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );

    // 搜索攻略
    const matchingGuides = guides.filter(guide => 
        guide.name.toLowerCase().includes(searchTerm) ||
        guide.description.toLowerCase().includes(searchTerm) ||
        guide.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );

    // 显示结果
    if (matchingDests.length > 0 || matchingGuides.length > 0) {
        // 滚动到目的地区域
        document.getElementById('destinations').scrollIntoView({ behavior: 'smooth' });
        
        // 高亮显示搜索结果
        setTimeout(() => {
            alert(`找到 ${matchingDests.length} 个目的地和 ${matchingGuides.length} 个攻略！`);
        }, 500);
    } else {
        alert(`抱歉，未找到与 "${searchTerm}" 相关的内容`);
    }
}

// 联系表单提交
function setupContactForm() {
    const form = document.querySelector('.contact-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('感谢您的留言！我们会尽快回复您。');
        form.reset();
    });
}

// 平滑滚动
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// CTA按钮功能
function setupCTAButton() {
    document.querySelector('.cta-button').addEventListener('click', () => {
        document.getElementById('destinations').scrollIntoView({ behavior: 'smooth' });
    });
}

// 初始化页面
document.addEventListener('DOMContentLoaded', () => {
    renderDestinations();
    renderGuides();
    setupSearch();
    setupContactForm();
    setupSmoothScroll();
    setupCTAButton();
    console.log('✅ 旅游攻略网页已加载完成！');
});