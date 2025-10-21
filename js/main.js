// ========================================
// Utility Functions
// ========================================

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// ========================================
// Navigation
// ========================================

class Navigation {
    constructor() {
        this.navbar = $('#navbar');
        this.navToggle = $('#navToggle');
        this.navMenu = $('#navMenu');
        this.navLinks = $$('.nav-link');
        
        this.init();
    }
    
    init() {
        // Handle scroll effect
        window.addEventListener('scroll', debounce(() => {
            if (window.scrollY > 50) {
                this.navbar.classList.add('scrolled');
            } else {
                this.navbar.classList.remove('scrolled');
            }
        }, 10));
        
        // Mobile menu toggle
        this.navToggle?.addEventListener('click', () => {
            this.navMenu.classList.toggle('active');
        });
        
        // Active link on scroll
        window.addEventListener('scroll', debounce(() => {
            this.updateActiveLink();
        }, 100));
        
        // Smooth scroll for nav links
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = $(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
                
                // Close mobile menu
                this.navMenu.classList.remove('active');
            });
        });
    }
    
    updateActiveLink() {
        const scrollPosition = window.scrollY + 100;
        
        this.navLinks.forEach(link => {
            const targetId = link.getAttribute('href');
            const targetSection = $(targetId);
            
            if (targetSection) {
                const sectionTop = targetSection.offsetTop;
                const sectionHeight = targetSection.offsetHeight;
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    this.navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                }
            }
        });
    }
}

// ========================================
// Scroll Animations
// ========================================

class ScrollAnimations {
    constructor() {
        this.animatedElements = $$('[data-aos]');
        this.init();
    }
    
    init() {
        // Initial check
        this.checkVisibility();
        
        // Check on scroll
        window.addEventListener('scroll', debounce(() => {
            this.checkVisibility();
        }, 50));
    }
    
    checkVisibility() {
        this.animatedElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('aos-animate');
            }
        });
    }
}

// ========================================
// Skills Animation
// ========================================

class SkillsAnimation {
    constructor() {
        this.skillsSection = $('#skills');
        this.skillBars = $$('.skill-progress');
        this.animated = false;
        
        this.init();
    }
    
    init() {
        window.addEventListener('scroll', debounce(() => {
            this.animateSkills();
        }, 100));
    }
    
    animateSkills() {
        if (this.animated) return;
        
        const sectionTop = this.skillsSection?.getBoundingClientRect().top;
        const triggerPoint = window.innerHeight * 0.75;
        
        if (sectionTop < triggerPoint) {
            this.skillBars.forEach(bar => {
                const progress = bar.getAttribute('data-progress');
                setTimeout(() => {
                    bar.style.width = progress + '%';
                }, 200);
            });
            this.animated = true;
        }
    }
}

// ========================================
// YouTube Filter
// ========================================

class YouTubeFilter {
    constructor() {
        this.filterBtns = $$('.filter-btn');
        this.videoCards = $$('.video-card');
        
        this.init();
    }
    
    init() {
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.getAttribute('data-filter');
                
                // Update active button
                this.filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // Filter videos
                this.filterVideos(filter);
            });
        });
    }
    
    filterVideos(filter) {
        this.videoCards.forEach(card => {
            const category = card.getAttribute('data-category');
            
            if (filter === 'all' || category === filter) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 10);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.9)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    }
}

// ========================================
// Coffee Chat Modal
// ========================================

class CoffeeChatModal {
    constructor() {
        this.modal = $('#coffeeChatModal');
        this.openBtns = $$('[id^="coffeeChatBtn"]');
        this.closeBtn = $('#modalClose');
        this.overlay = $('.modal-overlay');
        this.form = $('#coffeeChatForm');
        
        this.init();
    }
    
    init() {
        // Open modal
        this.openBtns.forEach(btn => {
            btn?.addEventListener('click', () => {
                this.open();
            });
        });
        
        // Close modal
        this.closeBtn?.addEventListener('click', () => {
            this.close();
        });
        
        this.overlay?.addEventListener('click', () => {
            this.close();
        });
        
        // Handle form submission
        this.form?.addEventListener('submit', (e) => {
            this.handleSubmit(e);
        });
        
        // Close on Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal.classList.contains('active')) {
                this.close();
            }
        });
    }
    
    open() {
        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    close() {
        this.modal.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    handleSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData);
        
        // Create mailto link
        const subject = encodeURIComponent(`커피챗 신청 - ${data.name}`);
        const body = encodeURIComponent(
            `이름: ${data.name}\n` +
            `이메일: ${data.email}\n` +
            `희망 주제: ${data.topic}\n` +
            `선호 연락 방법: ${data.contact || '이메일'}\n\n` +
            `상세 내용:\n${data.message}`
        );
        
        const mailtoLink = `mailto:taeheon@example.com?subject=${subject}&body=${body}`;
        
        // Open email client
        window.location.href = mailtoLink;
        
        // Show success message
        alert('커피챗 신청이 완료되었습니다! 이메일 클라이언트가 열립니다.');
        
        // Reset form and close modal
        this.form.reset();
        this.close();
    }
}

// ========================================
// Resume Download
// ========================================

class ResumeDownload {
    constructor() {
        this.resumeBtn = $('#resumeBtn');
        this.init();
    }
    
    init() {
        this.resumeBtn?.addEventListener('click', (e) => {
            e.preventDefault();
            
            // In a real scenario, this would trigger an actual download
            // For now, we'll show an alert
            alert('이력서 다운로드 기능입니다. 실제 PDF 파일 경로를 연결해주세요.');
            
            // Example of actual download:
            // const link = document.createElement('a');
            // link.href = '/path/to/resume.pdf';
            // link.download = '김태헌_이력서.pdf';
            // link.click();
        });
    }
}

// ========================================
// Scroll to Top Button
// ========================================

class ScrollToTop {
    constructor() {
        this.btn = $('#scrollToTop');
        this.init();
    }
    
    init() {
        // Show/hide button based on scroll position
        window.addEventListener('scroll', debounce(() => {
            if (window.scrollY > 300) {
                this.btn.classList.add('visible');
            } else {
                this.btn.classList.remove('visible');
            }
        }, 100));
        
        // Scroll to top on click
        this.btn?.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// ========================================
// Smooth Scroll for All Links
// ========================================

class SmoothScroll {
    constructor() {
        this.links = $$('a[href^="#"]');
        this.init();
    }
    
    init() {
        this.links.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                
                // Skip if it's just "#" or "#resume" (special cases)
                if (href === '#' || href === '#resume') {
                    return;
                }
                
                const target = $(href);
                if (target) {
                    e.preventDefault();
                    const offsetTop = target.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
}

// ========================================
// Performance Optimization: Lazy Load Images
// ========================================

class LazyLoad {
    constructor() {
        this.images = $$('img[data-src]');
        this.init();
    }
    
    init() {
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        observer.unobserve(img);
                    }
                });
            });
            
            this.images.forEach(img => imageObserver.observe(img));
        } else {
            // Fallback for older browsers
            this.images.forEach(img => {
                img.src = img.dataset.src;
            });
        }
    }
}

// ========================================
// Typing Effect for Hero (Optional Enhancement)
// ========================================

class TypingEffect {
    constructor(element, texts, typingSpeed = 100, deletingSpeed = 50, pauseTime = 2000) {
        this.element = element;
        this.texts = texts;
        this.typingSpeed = typingSpeed;
        this.deletingSpeed = deletingSpeed;
        this.pauseTime = pauseTime;
        this.textIndex = 0;
        this.charIndex = 0;
        this.isDeleting = false;
        
        if (this.element) {
            this.type();
        }
    }
    
    type() {
        const currentText = this.texts[this.textIndex];
        
        if (this.isDeleting) {
            this.element.textContent = currentText.substring(0, this.charIndex - 1);
            this.charIndex--;
        } else {
            this.element.textContent = currentText.substring(0, this.charIndex + 1);
            this.charIndex++;
        }
        
        let typeSpeed = this.isDeleting ? this.deletingSpeed : this.typingSpeed;
        
        if (!this.isDeleting && this.charIndex === currentText.length) {
            typeSpeed = this.pauseTime;
            this.isDeleting = true;
        } else if (this.isDeleting && this.charIndex === 0) {
            this.isDeleting = false;
            this.textIndex = (this.textIndex + 1) % this.texts.length;
            typeSpeed = 500;
        }
        
        setTimeout(() => this.type(), typeSpeed);
    }
}

// ========================================
// Page Load Performance
// ========================================

class PageLoad {
    constructor() {
        this.init();
    }
    
    init() {
        // Add loaded class to body when page is fully loaded
        window.addEventListener('load', () => {
            document.body.classList.add('loaded');
            
            // Log performance metrics (optional)
            if ('performance' in window) {
                const perfData = window.performance.timing;
                const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
                console.log(`Page load time: ${pageLoadTime}ms`);
            }
        });
    }
}

// ========================================
// Initialize All Components
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Core functionality
    new Navigation();
    new ScrollAnimations();
    new SkillsAnimation();
    new YouTubeFilter();
    new CoffeeChatModal();
    new ResumeDownload();
    new ScrollToTop();
    new SmoothScroll();
    new LazyLoad();
    new PageLoad();
    
    // Optional: Typing effect for hero subtitle
    // Uncomment if you want to add dynamic typing effect
    /*
    const typingElement = document.querySelector('.hero-subtitle');
    if (typingElement) {
        const texts = [
            'AI/ML 전문가 · 콘텐츠 크리에이터 · 저자',
            '기술로 세상을 바꾸는 개발자',
            '함께 성장하는 커뮤니티 빌더'
        ];
        new TypingEffect(typingElement, texts);
    }
    */
    
    console.log('🎉 김태헌 포트폴리오 사이트가 성공적으로 로드되었습니다!');
});

// ========================================
// Service Worker Registration (Optional for PWA)
// ========================================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment when you have a service worker file
        /*
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered:', registration);
            })
            .catch(error => {
                console.log('SW registration failed:', error);
            });
        */
    });
}

