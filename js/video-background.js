/**
 * Video Background Controller
 * Handles chameleon video background with color overlay transitions
 */
class IxorVideoController {
    constructor() {
        this.currentSequence = 0;
        this.sequences = [
            {
                color: '#4A1259', // Blackberry
                duration: 5000,
                easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
            },
            {
                color: '#4CAF50', // Apple
                duration: 5000,
                easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
            },
            {
                color: '#FFA726', // Mango
                duration: 5000,
                easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
            },
            {
                color: '#FF4D6D', // Strawberry
                duration: 5000,
                easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
            }
        ];
        
        this.overlay = null;
        this.video = null;
        this.intervalId = null;
        this.init();
    }

    init() {
        // Check if we're on mobile - skip video on mobile for performance
        if (window.innerWidth <= 768) {
            this.initMobileFallback();
            return;
        }

        this.overlay = document.getElementById('video-overlay');
        this.video = document.getElementById('chameleon-video');
        
        if (!this.overlay) {
            console.warn('Video overlay element not found');
            return;
        }

        // Initialize video if available
        if (this.video) {
            this.initVideo();
        }

        // Start color sequence
        this.startSequence();
    }

    initVideo() {
        if (!this.video) return;

        // Add error handling for video
        this.video.addEventListener('error', () => {
            console.warn('Video failed to load, using fallback');
            this.initMobileFallback();
        });

        // Try to play video
        this.video.play().catch((error) => {
            console.warn('Video autoplay failed:', error);
            this.initMobileFallback();
        });

        // Handle video loading
        this.video.addEventListener('loadeddata', () => {
            if (this.video.readyState >= 2) {
                this.video.style.opacity = '1';
            }
        });
    }

    initMobileFallback() {
        if (!this.overlay) return;
        
        // Use static gradient on mobile
        this.overlay.style.background = 'linear-gradient(45deg, rgba(74, 18, 89, 0.2), rgba(76, 175, 80, 0.2))';
        
        // Hide video on mobile
        if (this.video) {
            this.video.style.display = 'none';
        }
    }

    startSequence() {
        if (!this.overlay) return;

        // Clear any existing interval
        if (this.intervalId) {
            clearInterval(this.intervalId);
        }

        // Start color transition sequence
        this.intervalId = setInterval(() => {
            const currentColor = this.sequences[this.currentSequence].color;
            const nextColor = this.sequences[(this.currentSequence + 1) % this.sequences.length].color;
            
            this.overlay.style.background = `
                linear-gradient(
                    45deg,
                    ${currentColor}20,
                    ${nextColor}20
                )
            `;
            
            this.currentSequence = (this.currentSequence + 1) % this.sequences.length;
        }, 5000);
    }

    destroy() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }
}

// Initialize controller when document is ready
let videoController = null;

document.addEventListener('DOMContentLoaded', () => {
    videoController = new IxorVideoController();
});

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (videoController) {
        videoController.destroy();
    }
});
