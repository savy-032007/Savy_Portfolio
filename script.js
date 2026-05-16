// Initialize particles
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 20 + 10) + 's';
        particle.style.animationDelay = Math.random() * 5 + 's';
        particlesContainer.appendChild(particle);
    }
}

// Create code rain
function createCodeRain() {
    const codeRainContainer = document.getElementById('codeRain');
    if (!codeRainContainer) return;
    
    const codeSnippets = [
        'import tensorflow',
        'model.fit()',
        'np.array()',
        'def train():',
        'loss = 0.001',
        'accuracy: 99%',
        'epoch 100/100',
        'optimizer="adam"',
        'batch_size=32',
        'learning_rate=0.01'
    ];
    
    for (let i = 0; i < 8; i++) {
        const codeText = document.createElement('div');
        codeText.className = 'code-text';
        codeText.textContent = codeSnippets[Math.floor(Math.random() * codeSnippets.length)];
        codeText.style.left = Math.random() * 100 + '%';
        codeText.style.animationDelay = Math.random() * 5 + 's';
        codeRainContainer.appendChild(codeText);
    }
}

// Navigation functionality
function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const indicator = document.querySelector('.nav-indicator');
    
    function updateIndicator(activeItem) {
        const rect = activeItem.getBoundingClientRect();
        const navRect = activeItem.parentElement.getBoundingClientRect();
        indicator.style.width = rect.width + 'px';
        indicator.style.left = (rect.left - navRect.left) + 'px';
    }
    
    // Set initial indicator position
    const activeItem = document.querySelector('.nav-item.active');
    if (activeItem && indicator) {
        updateIndicator(activeItem);
    }
    
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const section = item.getAttribute('data-section');
            const targetSection = document.getElementById(section);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
            
            // Update active state
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            // Update indicator
            if (indicator) {
                updateIndicator(item);
            }
        });
    });
}

// Scroll-based navigation highlighting
function setupScrollNavigation() {
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-item');
    const indicator = document.querySelector('.nav-indicator');
    
    function updateActiveSection() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('data-section') === current) {
                item.classList.add('active');
                if (indicator) {
                    const rect = item.getBoundingClientRect();
                    const navRect = item.parentElement.getBoundingClientRect();
                    indicator.style.width = rect.width + 'px';
                    indicator.style.left = (rect.left - navRect.left) + 'px';
                }
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveSection);
    updateActiveSection(); // Call on load
}

// Add scroll animations
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe skill cards, project cards
    document.querySelectorAll('.skill-card, .project-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s, transform 0.6s';
        observer.observe(el);
    });
}

// Form submission
function setupForm() {
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Message sent! (This is a demo - no actual submission)');
            form.reset();
        });
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    createCodeRain();
    setupNavigation();
    setupScrollNavigation();
    setupScrollAnimations();
    setupForm();
});

// Handle window resize for navigation indicator
window.addEventListener('resize', () => {
    const activeItem = document.querySelector('.nav-item.active');
    const indicator = document.querySelector('.nav-indicator');
    
    if (activeItem && indicator) {
        const rect = activeItem.getBoundingClientRect();
        const navRect = activeItem.parentElement.getBoundingClientRect();
        indicator.style.width = rect.width + 'px';
        indicator.style.left = (rect.left - navRect.left) + 'px';
    }
});