// Cinema-first website functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all cinema features
    initCinematicAnimations();
    initStoryReveal();
    initFilmReel();
    initBookingExperience();
    initMobileGestures();
    initVideoPlayback();
    
    // Keep existing functionality
    initParticles();
    initNavigation();
});

// Cinematic title animations
function initCinematicAnimations() {
    const titleWords = document.querySelectorAll('.title-word');
    
    titleWords.forEach((word, index) => {
        const delay = parseFloat(word.getAttribute('data-delay')) || 0;
        word.style.animationDelay = `${delay * 0.4}s`;
    });
}

// Story section scroll-triggered reveals
function initStoryReveal() {
    const storyLines = document.querySelectorAll('.story-line');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = parseInt(entry.target.getAttribute('data-reveal')) * 200;
                setTimeout(() => {
                    entry.target.classList.add('reveal');
                }, delay);
            }
        });
    }, {
        threshold: 0.3,
        rootMargin: '-50px 0px'
    });
    
    storyLines.forEach(line => {
        revealObserver.observe(line);
    });
    
    // Auto-play behind-the-scenes video when in view
    const btsVideo = document.querySelector('.bts-video');
    if (btsVideo) {
        const videoObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    btsVideo.play();
                } else {
                    btsVideo.pause();
                }
            });
        }, { threshold: 0.5 });
        
        videoObserver.observe(btsVideo);
    }
}

// Interactive film reel navigation
function initFilmReel() {
    const filmStrip = document.getElementById('filmStrip');
    const prevBtn = document.getElementById('reelPrev');
    const nextBtn = document.getElementById('reelNext');
    const categoryBtns = document.querySelectorAll('.category-btn');
    const filmFrames = document.querySelectorAll('.film-frame');
    
    let currentScroll = 0;
    const scrollAmount = 420; // Frame width + gap
    
    // Navigation buttons
    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            currentScroll = Math.max(0, currentScroll - scrollAmount);
            filmStrip.scrollTo({ left: currentScroll, behavior: 'smooth' });
        });
        
        nextBtn.addEventListener('click', () => {
            const maxScroll = filmStrip.scrollWidth - filmStrip.clientWidth;
            currentScroll = Math.min(maxScroll, currentScroll + scrollAmount);
            filmStrip.scrollTo({ left: currentScroll, behavior: 'smooth' });
        });
    }
    
    // Category filtering
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.getAttribute('data-category');
            
            // Update active button
            categoryBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filter frames
            filmFrames.forEach(frame => {
                const frameCategory = frame.getAttribute('data-category');
                const shouldShow = category === 'all' || frameCategory === category;
                
                frame.style.display = shouldShow ? 'block' : 'none';
                frame.style.opacity = shouldShow ? '1' : '0';
                frame.style.transform = shouldShow ? 'scale(1)' : 'scale(0.8)';
            });
            
            // Reset scroll position
            currentScroll = 0;
            filmStrip.scrollTo({ left: 0, behavior: 'smooth' });
        });
    });
    
    // Play button functionality
    filmFrames.forEach(frame => {
        const video = frame.querySelector('video');
        const playBtn = frame.querySelector('.play-btn');
        
        // Auto-play on hover
        frame.addEventListener('mouseenter', () => {
            if (video) video.play();
        });
        
        frame.addEventListener('mouseleave', () => {
            if (video) {
                video.pause();
                video.currentTime = 0;
            }
        });
        
        // Play button click
        if (playBtn) {
            playBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                openVideoModal(video.querySelector('source').src, frame.querySelector('h3').textContent);
            });
        }
    });
}

// Luxury booking experience
function initBookingExperience() {
    const modal = document.getElementById('bookingModal');
    const closeBtn = document.querySelector('.booking-close');
    const steps = document.querySelectorAll('.step');
    const nextBtns = document.querySelectorAll('.step-next');
    const backBtns = document.querySelectorAll('.step-back');
    
    let currentStep = 1;
    const formData = {};
    
    // Close modal
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('active');
            modal.style.display = 'none';
            currentStep = 1;
            showStep(currentStep);
        });
    }
    
    // Next buttons
    nextBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            if (validateStep(currentStep)) {
                collectStepData(currentStep);
                currentStep++;
                showStep(currentStep);
                
                if (currentStep === 4) {
                    populateConfirmation();
                }
            }
        });
    });
    
    // Back buttons
    backBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentStep--;
            showStep(currentStep);
        });
    });
    
    function showStep(stepNumber) {
        steps.forEach((step, index) => {
            step.classList.toggle('active', index + 1 === stepNumber);
        });
    }
    
    function validateStep(step) {
        const currentStepElement = document.getElementById(`step${step}`);
        const requiredFields = currentStepElement.querySelectorAll('[required]');
        let isValid = true;
        
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                field.style.borderColor = '#ff6b6b';
                isValid = false;
            } else {
                field.style.borderColor = 'rgba(212, 175, 55, 0.2)';
            }
        });
        
        return isValid;
    }
    
    function collectStepData(step) {
        const stepElement = document.getElementById(`step${step}`);
        const inputs = stepElement.querySelectorAll('input, select, textarea');
        
        inputs.forEach(input => {
            formData[input.name] = input.value;
        });
    }
    
    function populateConfirmation() {
        // Update confirmation details
        const confirmStoryType = document.getElementById('confirmStoryType');
        const confirmDate = document.getElementById('confirmDate');
        
        if (confirmStoryType && formData['story-type']) {
            confirmStoryType.textContent = formData['story-type'];
        }
        
        if (confirmDate && formData['event-date']) {
            const date = new Date(formData['event-date']);
            confirmDate.textContent = date.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
        }
        
        // Generate unique ticket number
        const ticketNumber = document.querySelector('.ticket-number');
        if (ticketNumber) {
            const randomNum = Math.floor(Math.random() * 1000) + 1;
            ticketNumber.textContent = `#SP2026${randomNum.toString().padStart(3, '0')}`;
        }
        
        // Simulate sending data (replace with actual API call)
        console.log('Booking data:', formData);
    }
}

// Mobile gestures for film reel
function initMobileGestures() {
    const filmStrip = document.getElementById('filmStrip');
    if (!filmStrip) return;
    
    let startX = 0;
    let scrollLeft = 0;
    let isDown = false;
    
    // Touch events for mobile
    filmStrip.addEventListener('touchstart', (e) => {
        startX = e.touches[0].pageX - filmStrip.offsetLeft;
        scrollLeft = filmStrip.scrollLeft;
        isDown = true;
    });
    
    filmStrip.addEventListener('touchmove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.touches[0].pageX - filmStrip.offsetLeft;
        const walk = (x - startX) * 2;
        filmStrip.scrollLeft = scrollLeft - walk;
    });
    
    filmStrip.addEventListener('touchend', () => {
        isDown = false;
    });
}

// Video playback functionality
function initVideoPlayback() {
    const heroVideo = document.querySelector('.hero-video video');
    
    // Hero video auto-play with user interaction
    if (heroVideo) {
        const playPromise = heroVideo.play();
        
        if (playPromise !== undefined) {
            playPromise.catch(() => {
                // Auto-play was prevented, show play button
                const playButton = document.createElement('button');
                playButton.className = 'video-play-btn';
                playButton.innerHTML = '<i class="fas fa-play"></i>';
                playButton.style.cssText = `
                    position: absolute;
                    top: 50%;
                    left: 50%;
                    transform: translate(-50%, -50%);
                    width: 80px;
                    height: 80px;
                    background: rgba(212, 175, 55, 0.9);
                    border: none;
                    border-radius: 50%;
                    color: #000;
                    font-size: 1.5rem;
                    cursor: pointer;
                    z-index: 10;
                    transition: all 0.3s ease;
                `;
                
                document.querySelector('.hero-video').appendChild(playButton);
                
                playButton.addEventListener('click', () => {
                    heroVideo.play();
                    playButton.remove();
                });
            });
        }
    }
}

// Global functions for button clicks
function scrollToFilmReel() {
    document.getElementById('portfolio').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

function openBookingExperience() {
    const modal = document.getElementById('bookingModal');
    modal.style.display = 'flex';
    setTimeout(() => {
        modal.classList.add('active');
    }, 10);
}

// Video modal for full-screen playback
function openVideoModal(videoSrc, title) {
    const modal = document.createElement('div');
    modal.className = 'video-modal';
    modal.innerHTML = `
        <div class="video-modal-content">
            <button class="video-modal-close">&times;</button>
            <h3>${title}</h3>
            <video controls autoplay>
                <source src="${videoSrc}" type="video/mp4">
            </video>
        </div>
    `;
    
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.95);
        z-index: 10001;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 2rem;
    `;
    
    const content = modal.querySelector('.video-modal-content');
    content.style.cssText = `
        background: var(--gradient-dark);
        border-radius: 15px;
        padding: 2rem;
        max-width: 90vw;
        max-height: 90vh;
        position: relative;
    `;
    
    const video = modal.querySelector('video');
    video.style.cssText = `
        width: 100%;
        max-width: 800px;
        border-radius: 10px;
    `;
    
    document.body.appendChild(modal);
    
    // Close functionality
    const closeBtn = modal.querySelector('.video-modal-close');
    closeBtn.addEventListener('click', () => {
        document.body.removeChild(modal);
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
}

// Particles.js configuration
function initParticles() {
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', {
            particles: {
                number: {
                    value: 80,
                    density: {
                        enable: true,
                        value_area: 800
                    }
                },
                color: {
                    value: '#d4af37'
                },
                shape: {
                    type: 'circle',
                    stroke: {
                        width: 0,
                        color: '#000000'
                    }
                },
                opacity: {
                    value: 0.1,
                    random: false,
                    anim: {
                        enable: false,
                        speed: 1,
                        opacity_min: 0.1,
                        sync: false
                    }
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: false,
                        speed: 40,
                        size_min: 0.1,
                        sync: false
                    }
                },
                line_linked: {
                    enable: true,
                    distance: 150,
                    color: '#d4af37',
                    opacity: 0.1,
                    width: 1
                },
                move: {
                    enable: true,
                    speed: 1,
                    direction: 'none',
                    random: false,
                    straight: false,
                    out_mode: 'out',
                    bounce: false,
                    attract: {
                        enable: false,
                        rotateX: 600,
                        rotateY: 1200
                    }
                }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: {
                        enable: true,
                        mode: 'repulse'
                    },
                    onclick: {
                        enable: true,
                        mode: 'push'
                    },
                    resize: true
                },
                modes: {
                    grab: {
                        distance: 400,
                        line_linked: {
                            opacity: 1
                        }
                    },
                    bubble: {
                        distance: 400,
                        size: 40,
                        duration: 2,
                        opacity: 8,
                        speed: 3
                    },
                    repulse: {
                        distance: 200,
                        duration: 0.4
                    },
                    push: {
                        particles_nb: 4
                    },
                    remove: {
                        particles_nb: 2
                    }
                }
            },
            retina_detect: true
        });
    }
}

// Navigation functionality
function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Toggle mobile menu
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
    
    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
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
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(10, 10, 10, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.5)';
        } else {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
    
    // Active navigation highlight
    const sections = document.querySelectorAll('section');
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '-100px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const activeLink = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
                navLinks.forEach(link => link.classList.remove('active'));
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, observerOptions);
    
    sections.forEach(section => {
        observer.observe(section);
    });
}

// Scroll animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.service-card, .portfolio-item, .contact-item, .stat');
    animateElements.forEach(element => {
        element.classList.add('loading');
        observer.observe(element);
    });
    
    // Scroll indicator functionality
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            document.querySelector('#about').scrollIntoView({
                behavior: 'smooth'
            });
        });
    }
    
    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const rate = scrolled * -0.5;
        hero.style.transform = `translateY(${rate}px)`;
    });
}

// Portfolio filter functionality
function initPortfolioFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter portfolio items
            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 100);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

// Contact form handling
function initContactForm() {
    const contactForm = document.querySelector('.contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const formFields = this.querySelectorAll('input, textarea');
            const submitButton = this.querySelector('.btn-primary');
            
            // Disable form during submission
            formFields.forEach(field => field.disabled = true);
            submitButton.disabled = true;
            submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            
            // Simulate form submission (replace with actual form handling)
            setTimeout(() => {
                // Show success message
                showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
                
                // Reset form
                this.reset();
                
                // Re-enable form
                formFields.forEach(field => field.disabled = false);
                submitButton.disabled = false;
                submitButton.innerHTML = 'Send Message';
            }, 2000);
        });
    }
}

// Loading animations
function initLoadingAnimations() {
    const loadingElements = document.querySelectorAll('.loading');
    
    loadingElements.forEach((element, index) => {
        setTimeout(() => {
            element.classList.remove('loading');
            element.classList.add('loaded');
        }, index * 100);
    });
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : '#2196F3'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 1rem;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 400px;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Close functionality
    const closeButton = notification.querySelector('.notification-close');
    closeButton.style.cssText = `
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 0;
        margin-left: auto;
    `;
    
    closeButton.addEventListener('click', () => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    });
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (document.body.contains(notification)) {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }
    }, 5000);
}

// Button hover effects
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});

// Counter animation for stats
function animateCounters() {
    const counters = document.querySelectorAll('.stat h3');
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent);
        const increment = target / 200;
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                counter.textContent = Math.ceil(current) + '+';
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target + '+';
            }
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(counter);
    });
}

// Initialize counter animation
document.addEventListener('DOMContentLoaded', animateCounters);

// Typing effect for hero subtitle
function initTypingEffect() {
    const subtitle = document.querySelector('.hero-subtitle');
    const text = subtitle.textContent;
    subtitle.textContent = '';
    
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            subtitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    };
    
    setTimeout(typeWriter, 1500);
}

// Initialize typing effect
document.addEventListener('DOMContentLoaded', initTypingEffect);

// Service card tilt effect
function initTiltEffect() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });
}

// Initialize tilt effect
document.addEventListener('DOMContentLoaded', initTiltEffect);

// Smooth reveal animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', function() {
    const revealElements = document.querySelectorAll('.section-header, .about-text, .service-card, .portfolio-item, .contact-item');
    
    revealElements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        
        revealObserver.observe(element);
    });
});

// Enhanced scroll to top functionality
function addScrollToTop() {
    const scrollButton = document.createElement('button');
    scrollButton.innerHTML = '<i class="fas fa-chevron-up"></i>';
    scrollButton.className = 'scroll-to-top';
    scrollButton.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: var(--gradient-primary);
        border: none;
        border-radius: 50%;
        color: var(--background-dark);
        font-size: 1.2rem;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transform: translateY(20px);
        transition: all 0.3s ease;
        z-index: 1000;
        box-shadow: 0 5px 20px rgba(212, 175, 55, 0.3);
    `;
    
    document.body.appendChild(scrollButton);
    
    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            scrollButton.style.opacity = '1';
            scrollButton.style.visibility = 'visible';
            scrollButton.style.transform = 'translateY(0)';
        } else {
            scrollButton.style.opacity = '0';
            scrollButton.style.visibility = 'hidden';
            scrollButton.style.transform = 'translateY(20px)';
        }
    });
    
    scrollButton.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    scrollButton.addEventListener('mouseenter', () => {
        scrollButton.style.transform = 'translateY(-5px) scale(1.1)';
    });
    
    scrollButton.addEventListener('mouseleave', () => {
        scrollButton.style.transform = 'translateY(0) scale(1)';
    });
}

// Initialize scroll to top
document.addEventListener('DOMContentLoaded', addScrollToTop);