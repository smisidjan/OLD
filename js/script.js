// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM fully loaded and parsed');

    // Initialize the application
    init();
});

/**
 * Initialize the application
 */
function init() {
    setupEventListeners();
    setupScrollSpy();
    console.log('Application initialized');
}

/**
 * Set up event listeners
 */
function setupEventListeners() {
    // Hamburger menu toggle
    const hamburger = document.getElementById('hamburger');
    if (hamburger) {
        hamburger.addEventListener('click', toggleHamburgerMenu);
    }

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.page-nav a, .discover-btn');
    navLinks.forEach(link => {
        link.addEventListener('click', handleSmoothScroll);
    });

    // Update navigation on scroll
    window.addEventListener('scroll', throttle(updateActiveNavigation, 100));
}

/**
 * Toggle hamburger menu
 */
function toggleHamburgerMenu() {
    const hamburger = document.getElementById('hamburger');
    hamburger.classList.toggle('active');

    // You can add mobile menu functionality here
    console.log('Hamburger menu toggled');
}

/**
 * Handle smooth scrolling for anchor links
 * @param {Event} e - The click event
 */
function handleSmoothScroll(e) {
    e.preventDefault();

    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
        targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

/**
 * Set up scroll spy for navigation
 */
function setupScrollSpy() {
    const sections = document.querySelectorAll('section[id]');

    const observerOptions = {
        root: null,
        rootMargin: '-50% 0px -50% 0px',
        threshold: 0
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                updateActiveLink(id);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });
}

/**
 * Update active navigation link
 */
function updateActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.scrollY + window.innerHeight / 2;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            updateActiveLink(sectionId);
        }
    });
}

/**
 * Update active link in navigation
 * @param {string} id - The section ID
 */
function updateActiveLink(id) {
    const navLinks = document.querySelectorAll('.page-nav a');

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
        }
    });
}

/**
 * Throttle function to limit how often a function can fire
 * @param {Function} func - The function to throttle
 * @param {number} limit - The time limit in milliseconds
 * @returns {Function} - The throttled function
 */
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

/**
 * Utility function to make API calls
 * @param {string} url - The API endpoint
 * @param {Object} options - Fetch options
 * @returns {Promise} - The fetch promise
 */
async function apiCall(url, options = {}) {
    try {
        const response = await fetch(url, options);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return await response.json();
    } catch (error) {
        console.error('API call failed:', error);
        throw error;
    }
}

/**
 * Save data to local storage
 * @param {string} key - The storage key
 * @param {*} value - The value to store
 */
function saveToLocalStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
        console.error('Error saving to localStorage:', error);
    }
}

/**
 * Get data from local storage
 * @param {string} key - The storage key
 * @returns {*} - The stored value or null
 */
function getFromLocalStorage(key) {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    } catch (error) {
        console.error('Error reading from localStorage:', error);
        return null;
    }
}

// Export functions if using modules
// export { init, apiCall, saveToLocalStorage, getFromLocalStorage };
