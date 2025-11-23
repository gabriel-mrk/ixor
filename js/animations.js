/**
 * Animations Controller
 * Handles scroll animations, parallax effects, and flavor card interactions
 */

// Throttle function for performance
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Intersection Observer for fade-in animations
class ScrollAnimations {
    constructor() {
        this.observer = null;
        this.init();
    }

    init() {
        // Check for reduced motion preference
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        
        if (prefersReducedMotion) {
            // Skip animations if user prefers reduced motion
            this.enableAllSections();
            return;
        }

        // Create Intersection Observer
        const options = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    // Unobserve after animation to improve performance
                    this.observer.unobserve(entry.target);
                }
            });
        }, options);

        // Observe all sections
        const sections = document.querySelectorAll('.section');
        if (sections.length === 0) return;

        sections.forEach(section => {
            section.classList.add('fade-in-element');
            this.observer.observe(section);
        });
    }

    enableAllSections() {
        const sections = document.querySelectorAll('.section');
        sections.forEach(section => {
            section.classList.add('is-visible');
        });
    }

    destroy() {
        if (this.observer) {
            this.observer.disconnect();
            this.observer = null;
        }
    }
}

// Parallax effect controller
class ParallaxController {
    constructor() {
        this.elements = [];
        this.isActive = false;
        this.init();
    }

    init() {
        // Check for reduced motion
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (prefersReducedMotion) {
            return;
        }

        // Find parallax elements
        const parallaxElements = document.querySelectorAll('.parallax');
        if (parallaxElements.length === 0) return;

        this.elements = Array.from(parallaxElements).map(el => ({
            element: el,
            speed: parseFloat(el.dataset.speed) || 0.2
        }));

        if (this.elements.length > 0) {
            this.isActive = true;
            this.bindScroll();
        }
    }

    bindScroll() {
        const handleScroll = throttle(() => {
            if (!this.isActive) return;

            const scrollY = window.scrollY;
            
            this.elements.forEach(({ element, speed }) => {
                if (!element) return;
                
                const rect = element.getBoundingClientRect();
                const distance = scrollY - rect.top;
                element.style.transform = `translateY(${distance * speed}px)`;
            });
        }, 16); // ~60fps

        window.addEventListener('scroll', handleScroll, { passive: true });
    }

    destroy() {
        this.isActive = false;
        this.elements = [];
    }
}

// Flavor card interactions
class FlavorCardController {
    constructor() {
        this.cards = [];
        this.init();
    }

    init() {
        const flavorCards = document.querySelectorAll('.flavor-card');
        if (flavorCards.length === 0) return;

        this.cards = Array.from(flavorCards);

        this.cards.forEach(card => {
            if (!card) return;

            card.addEventListener('mouseenter', () => {
                const flavor = card.dataset.flavor;
                if (flavor) {
                    // Update CSS variable for active flavor
                    document.documentElement.style.setProperty(
                        '--active-flavor',
                        `var(--${flavor})`
                    );
                }
            });

            // Reset on mouse leave
            card.addEventListener('mouseleave', () => {
                document.documentElement.style.removeProperty('--active-flavor');
            });
        });
    }
}

// Initialize all animation controllers
let scrollAnimations = null;
let parallaxController = null;
let flavorCardController = null;

document.addEventListener('DOMContentLoaded', () => {
    scrollAnimations = new ScrollAnimations();
    parallaxController = new ParallaxController();
    flavorCardController = new FlavorCardController();
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (scrollAnimations) {
        scrollAnimations.destroy();
    }
    if (parallaxController) {
        parallaxController.destroy();
    }
});
