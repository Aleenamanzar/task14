// Feature data
const features = [
    {
        icon: 'fa-solid fa-bolt',
        title: 'Instant Analytics',
        desc: 'Get real-time insights to make smarter decisions.',
        category: 'productivity'
    },
    {
        icon: 'fa-solid fa-lock',
        title: 'Enterprise Security',
        desc: 'Your data is protected with industry-leading security.',
        category: 'security'
    },
    {
        icon: 'fa-solid fa-headset',
        title: '24/7 Support',
        desc: 'Our team is always available to help you.',
        category: 'support'
    },
    {
        icon: 'fa-solid fa-cloud-arrow-up',
        title: 'Cloud Sync',
        desc: 'Access your data anywhere, anytime.',
        category: 'productivity'
    },
    {
        icon: 'fa-solid fa-chart-line',
        title: 'Growth Tracking',
        desc: 'Monitor your progress and scale efficiently.',
        category: 'productivity'
    },
    {
        icon: 'fa-solid fa-shield-halved',
        title: 'Data Encryption',
        desc: 'All information is encrypted end-to-end.',
        category: 'security'
    },
    {
        icon: 'fa-solid fa-users',
        title: 'Team Collaboration',
        desc: 'Work together seamlessly with shared workspaces.',
        category: 'productivity'
    },
    {
        icon: 'fa-solid fa-mobile-screen',
        title: 'Mobile Access',
        desc: 'Manage your business on the go with our mobile app.',
        category: 'productivity'
    }
];

function renderFeatures(category = 'all') {
    const grid = document.getElementById('features-grid');
    grid.innerHTML = '';
    const filtered = category === 'all' ? features : features.filter(f => f.category === category);
    filtered.forEach(feature => {
        const card = document.createElement('div');
        card.className = 'feature-card';
        card.innerHTML = `
            <div class="feature-icon"><i class="${feature.icon}" aria-hidden="true"></i></div>
            <div class="feature-title">${feature.title}</div>
            <div class="feature-desc">${feature.desc}</div>
        `;
        grid.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    // Initial render
    renderFeatures();
    // Filtering
    document.getElementById('feature-category').addEventListener('change', e => {
        renderFeatures(e.target.value);
    });
    // Scroll to top button
    const scrollBtn = document.getElementById('scrollToTop');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollBtn.style.display = 'block';
        } else {
            scrollBtn.style.display = 'none';
        }
    });
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
