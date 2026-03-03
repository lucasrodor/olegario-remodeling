/* ============================================
   OLEGARIO REMODELING — Script
   Handles: Sticky nav, Mobile menu, Modal popup,
            Scroll animations, Form handling
============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ── Sticky Navigation ────────────────────────
    const header = document.getElementById('header');
    
    const handleScroll = () => {
        if (window.scrollY > 80) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });

    // ── Mobile Hamburger Menu ────────────────────
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
        document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });
    
    // Close mobile menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // ── Lead Generation Modal ────────────────────
    const modalOverlay = document.getElementById('estimateModal');
    const modalClose = document.getElementById('modalClose');
    const modalFormContent = document.getElementById('modalFormContent');
    const modalSuccess = document.getElementById('modalSuccess');
    const estimateForm = document.getElementById('estimateForm');

    // Open modal on all CTA buttons with [data-open-modal]
    document.querySelectorAll('[data-open-modal]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            modalFormContent.style.display = 'block';
            modalSuccess.classList.remove('active');
            modalOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    // Close modal
    const closeModal = () => {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    };
    
    modalClose.addEventListener('click', closeModal);
    
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });

    // Handle estimate form submission
    estimateForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Collect data (for future backend integration)
        const formData = {
            name: document.getElementById('modalName').value,
            phone: document.getElementById('modalPhone').value,
            email: document.getElementById('modalEmail').value,
            projectType: document.getElementById('modalProject').value,
            message: document.getElementById('modalMessage').value,
        };
        
        console.log('Estimate form submitted:', formData);
        
        // Show success state
        modalFormContent.style.display = 'none';
        modalSuccess.classList.add('active');
        
        // Reset form
        estimateForm.reset();
        
        // Auto-close after 3 seconds
        setTimeout(() => {
            closeModal();
            // Reset to form view after close animation
            setTimeout(() => {
                modalFormContent.style.display = 'block';
                modalSuccess.classList.remove('active');
            }, 400);
        }, 3000);
    });

    // Handle contact form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById('contactName').value,
                phone: document.getElementById('contactPhone').value,
                email: document.getElementById('contactEmail').value,
                message: document.getElementById('contactMessage').value,
            };
            
            console.log('Contact form submitted:', formData);
            
            // Show simple success feedback
            const btn = contactForm.querySelector('.btn');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fa-solid fa-check"></i> Message Sent!';
            btn.style.background = '#22c55e';
            btn.style.boxShadow = 'none';
            
            contactForm.reset();
            
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.style.background = '';
                btn.style.boxShadow = '';
            }, 3000);
        });
    }

    // ── Scroll-triggered Animations ──────────────
    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all animation targets
    const animatedElements = document.querySelectorAll(
        '.fade-in, .fade-in-left, .fade-in-right, .stagger'
    );
    
    animatedElements.forEach(el => observer.observe(el));

    // ── Smooth Scroll for anchor links ────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#' || this.hasAttribute('data-open-modal')) return;
            
            e.preventDefault();
            const target = document.querySelector(targetId);
            if (target) {
                const headerHeight = header.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ── Counter Animation (Hero Stats) ───────────
    const animateCounters = () => {
        const statNumbers = document.querySelectorAll('.hero-stat-number');
        
        statNumbers.forEach(stat => {
            const text = stat.textContent;
            const match = text.match(/(\d+)/);
            if (!match) return;
            
            const target = parseInt(match[1]);
            const suffix = text.replace(match[1], '');
            let current = 0;
            const increment = target / 60;
            const duration = 2000;
            const stepTime = duration / 60;
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                stat.textContent = Math.floor(current) + suffix;
            }, stepTime);
        });
    };

    // Animate counters when hero is in view
    const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                heroObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) heroObserver.observe(heroStats);

    // Active Nav Link Highlighting is now handled by the .active class on the HTML directly
});
