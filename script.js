document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.header');
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-menu__link, .mobile-menu__cta');
    const skipLink = document.querySelector('.skip-link');

    // 1. Sticky Header Functionality
    const handleScroll = () => {
        if (window.scrollY > 50) {
            header.classList.add('header--scrolled');
        } else {
            header.classList.remove('header--scrolled');
        }
    };

    window.addEventListener('scroll', handleScroll);

    // 2. Mobile Menu Toggle
    const toggleMenu = (open) => {
        const isExpanded = open !== undefined ? open : menuToggle.getAttribute('aria-expanded') === 'false';
        
        menuToggle.setAttribute('aria-expanded', isExpanded);
        mobileMenu.setAttribute('aria-modal', isExpanded);
        mobileMenu.hidden = !isExpanded;
        document.body.style.overflow = isExpanded ? 'hidden' : '';

        // Focus management for accessibility
        if (isExpanded) {
            mobileMenu.querySelector('a').focus();
        } else {
            menuToggle.focus();
        }
    };

    menuToggle.addEventListener('click', () => toggleMenu());

    // Close menu when a link is clicked
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            toggleMenu(false);
        });
    });

    // Close menu on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
            toggleMenu(false);
        }
    });

    // 3. Smooth Scrolling for internal links (for browsers that don't support scroll-behavior: smooth)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            
            const targetElement = document.querySelector(href);
            if (targetElement) {
                // Calculate offset considering sticky header height (80px desktop, 64px mobile)
                const headerHeight = window.innerWidth >= 768 ? 80 : 64;
                const offsetTop = targetElement.offsetTop - headerHeight;

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. Form Submission Handling (Prevent default and display success message)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const submitBtn = this.querySelector('.btn--submit');
            
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            // Simulate API call delay
            setTimeout(() => {
                submitBtn.textContent = 'Request Sent! Thank You.';
                submitBtn.style.backgroundColor = 'var(--color-success)';
                submitBtn.style.borderColor = 'var(--color-success)';
                // Clear form fields (optional)
                contactForm.reset();
            }, 1500);
        });
    }

});