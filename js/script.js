/**
 * Main Script
 * Handles navigation, smooth scrolling, form submission, and gallery
 */

// Smooth scrolling for navigation links
class SmoothScroll {
    constructor() {
        this.init();
    }

    init() {
        const links = document.querySelectorAll('a[href^="#"]');
        if (links.length === 0) return;

        links.forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                const href = anchor.getAttribute('href');
                if (!href || href === '#') return;

                const target = document.querySelector(href);
                if (!target) return;

                e.preventDefault();

                // Calculate offset for fixed header
                const headerHeight = document.querySelector('header')?.offsetHeight || 0;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Update active nav link (optional)
                this.updateActiveLink(anchor);
            });
        });
    }

    updateActiveLink(activeLink) {
        const navLinks = document.querySelectorAll('nav a[href^="#"]');
        navLinks.forEach(link => {
            link.classList.remove('active');
        });
        activeLink.classList.add('active');
    }
}

// Navigation scroll effect
class NavigationController {
    constructor() {
        this.nav = null;
        this.init();
    }

    init() {
        this.nav = document.querySelector('nav');
        if (!this.nav) return;

        const handleScroll = () => {
            if (window.scrollY > 50) {
                this.nav.classList.add('scrolled');
            } else {
                this.nav.classList.remove('scrolled');
            }
        };

        // Throttle scroll event for performance
        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });
    }
}

// Contact form handler
class ContactForm {
    constructor() {
        this.form = null;
        this.init();
    }

    init() {
        this.form = document.querySelector('.contact-form');
        if (!this.form) return;

        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });
    }

    handleSubmit() {
        if (!this.form) return;

        // Get form data
        const formData = new FormData(this.form);
        const data = {
            name: formData.get('name') || this.form.querySelector('input[type="text"]')?.value,
            email: formData.get('email') || this.form.querySelector('input[type="email"]')?.value,
            message: formData.get('message') || this.form.querySelector('textarea')?.value
        };

        // Validate form
        if (!this.validateForm(data)) {
            return;
        }

        // Show success message
        this.showMessage('Thank you for your message! We will get back to you soon.', 'success');
        
        // Reset form
        this.form.reset();

        // Here you would typically send the data to a server
        // Example: this.sendToServer(data);
    }

    validateForm(data) {
        if (!data.name || data.name.trim() === '') {
            this.showMessage('Please enter your name.', 'error');
            return false;
        }

        if (!data.email || !this.isValidEmail(data.email)) {
            this.showMessage('Please enter a valid email address.', 'error');
            return false;
        }

        if (!data.message || data.message.trim() === '') {
            this.showMessage('Please enter a message.', 'error');
            return false;
        }

        return true;
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    showMessage(message, type = 'success') {
        // Remove existing message if any
        const existingMessage = document.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Create message element
        const messageEl = document.createElement('div');
        messageEl.className = `form-message form-message-${type}`;
        messageEl.textContent = message;
        messageEl.style.cssText = `
            padding: 1rem;
            margin-top: 1rem;
            border-radius: 8px;
            text-align: center;
            background: ${type === 'success' ? '#4CAF50' : '#FF4D6D'};
            color: white;
            font-weight: 500;
        `;

        // Insert message
        if (this.form) {
            this.form.appendChild(messageEl);

            // Remove message after 5 seconds
            setTimeout(() => {
                messageEl.remove();
            }, 5000);
        }
    }

    // Placeholder for server submission
    async sendToServer(data) {
        try {
            // const response = await fetch('/api/contact', {
            //     method: 'POST',
            //     headers: { 'Content-Type': 'application/json' },
            //     body: JSON.stringify(data)
            // });
            // if (!response.ok) throw new Error('Submission failed');
        } catch (error) {
            console.error('Form submission error:', error);
            this.showMessage('Sorry, there was an error submitting your message. Please try again.', 'error');
        }
    }
}

// Gallery loader
class GalleryLoader {
    constructor() {
        this.gallery = null;
        this.init();
    }

    init() {
        this.gallery = document.querySelector('.gallery-grid');
        if (!this.gallery) return;

        // Load gallery images
        this.loadImages();
    }

    loadImages() {
        // Placeholder for gallery images
        // In a real implementation, you would load images from a data source
        const imageCount = 6;
        
        for (let i = 0; i < imageCount; i++) {
            const item = document.createElement('div');
            item.className = 'gallery-item glassmorphic';
            item.style.aspectRatio = '1';
            item.style.background = 'linear-gradient(135deg, rgba(74, 18, 89, 0.1), rgba(76, 175, 80, 0.1))';
            item.setAttribute('aria-label', `Gallery image ${i + 1}`);
            this.gallery.appendChild(item);
        }
    }
}

// Initialize all controllers
let smoothScroll = null;
let navigationController = null;
let contactForm = null;
let galleryLoader = null;

document.addEventListener('DOMContentLoaded', () => {
    smoothScroll = new SmoothScroll();
    navigationController = new NavigationController();
    contactForm = new ContactForm();
    galleryLoader = new GalleryLoader();
});
