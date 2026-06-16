// script.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Navbar Effect on Scroll
    const navbar = document.querySelector('.navbar');
    const heroSlider = document.querySelector('.hero-slider');
    
    // Elegant Hero Slider
    const slides = document.querySelectorAll('.hero-slider .slide');
    let currentSlide = 0;
    
    if (slides.length > 0) {
        setInterval(() => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }, 4000); // Change image every 4 seconds
    }
    
    window.addEventListener('scroll', () => {
        // Sticky Nav
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Hero Parallax effect
        if(heroSlider && window.scrollY < window.innerHeight) {
            heroSlider.style.transform = `translateY(${window.scrollY * 0.4}px)`;
        }
    });

    // 2. Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if(mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            if (navLinks.style.display === 'flex') {
                navLinks.style.display = 'none';
            } else {
                navLinks.style.display = 'flex';
                navLinks.style.flexDirection = 'column';
                navLinks.style.position = 'absolute';
                navLinks.style.top = '100%';
                navLinks.style.left = '0';
                navLinks.style.width = '100%';
                navLinks.style.background = 'rgba(255, 255, 255, 0.98)';
                navLinks.style.backdropFilter = 'blur(20px)';
                navLinks.style.padding = '30px';
                navLinks.style.borderBottom = '1px solid rgba(0,0,0,0.05)';
            }
        });
    }

    // 3. Tour Card Clickable Details (Modal Mapping)
    const tourCards = document.querySelectorAll('.tour-card');
    const modal = document.getElementById('tour-modal');
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const closeModalBtn = document.querySelector('.modal-close');

    tourCards.forEach(card => {
        card.addEventListener('click', () => {
            // Get data from clicked card
            const title = card.getAttribute('data-title');
            const desc = card.getAttribute('data-desc');
            const img = card.getAttribute('data-img');

            // Set modal data
            modalTitle.textContent = title;
            modalDesc.textContent = desc;
            modalImg.src = img;

            // Show Modal with beautiful fade-in
            modal.style.display = 'flex';
            setTimeout(() => {
                modal.classList.add('active');
            }, 10);
            
            // Lock body scroll
            document.body.style.overflow = 'hidden';
        });
    });

    // Close Modal Function
    window.closeModal = function() {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300); // match transition duration
        
        // Unlock body scroll
        document.body.style.overflow = 'auto';
    };

    closeModalBtn.addEventListener('click', closeModal);

    // Close on clicking outside the modal content
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // ==========================================
    // SURPRISE ADDITIONS: Intersection Observer
    // ==========================================
    
    // Add reveal classes to elements dynamically
    document.querySelectorAll('.section-heading, .section-subtext, .tour-card, .contact-card, .attract-group, .features').forEach((el, index) => {
        el.classList.add('reveal');
        // Add a slight stagger to grids
        if(el.classList.contains('tour-card') || el.classList.contains('attract-group')) {
            el.style.transitionDelay = `${(index % 3) * 0.15}s`;
        }
    });

    document.querySelectorAll('.about-image').forEach(el => el.classList.add('reveal-right'));
    document.querySelectorAll('.about-text').forEach(el => el.classList.add('reveal-left'));

    // Intersection Observer to trigger animations on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: unobserve to only animate once
                // observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
        observer.observe(el);
    });

    // ==========================================
    // Back to Top Logic
    // ==========================================
    const backToTopBtn = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 600) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});
