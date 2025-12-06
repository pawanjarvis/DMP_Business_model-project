// main.js - DMP Business JavaScript

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize Application
function initializeApp() {
    setupNavigation();
    setupForms();
    setupAnimations();
    setupScrollEffects();
    setupInteractiveElements();
    setupDataHandling();
}

// Navigation Functions
function setupNavigation() {
    // Mobile menu toggle
    const mobileMenuBtn = document.createElement('button');
    mobileMenuBtn.innerHTML = '☰';
    mobileMenuBtn.className = 'mobile-menu-btn';
    mobileMenuBtn.style.display = 'none';
    
    document.querySelector('.nav-container').prepend(mobileMenuBtn);
    
    // Toggle mobile menu
    mobileMenuBtn.addEventListener('click', function() {
        document.querySelector('.nav-links').classList.toggle('show');
    });
    
    // Check screen size for mobile menu
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
}

function checkScreenSize() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if (window.innerWidth <= 768) {
        mobileMenuBtn.style.display = 'block';
        navLinks.classList.remove('show');
    } else {
        mobileMenuBtn.style.display = 'none';
        navLinks.classList.remove('show');
    }


// Form Handling
function setupForms() {
    // Form validation
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            if (!validateForm(this)) {
                e.preventDefault();
            }
        });
    });
    
    // Real-time validation
    const inputs = document.querySelectorAll('input[required], textarea[required]');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            clearFieldError(this);
        });
    });
}

function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    if (!isValid) {
        showNotification('Please fill all required fields correctly', 'error');
    }
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let message = '';
    
    // Clear previous errors
    clearFieldError(field);
    
    // Required validation
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        message = 'This field is required';
    }
    
    // Email validation
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            message = 'Please enter a valid email address';
        }
    }
    
    // Mobile validation
    if (field.name === 'mobile' && value) {
        const mobileRegex = /^[6-9]\d{9}$/;
        if (!mobileRegex.test(value)) {
            isValid = false;
            message = 'Please enter a valid 10-digit mobile number';
        }
    }
    
    // Password validation
    if (field.type === 'password' && value) {
        if (value.length < 6) {
            isValid = false;
            message = 'Password must be at least 6 characters long';
        }
    }
    
    if (!isValid) {
        showFieldError(field, message);
    }
    
    return isValid;
}

function showFieldError(field, message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.style.color = '#dc3545';
    errorDiv.style.fontSize = '0.9rem';
    errorDiv.style.marginTop = '0.5rem';
    errorDiv.textContent = message;
    
    field.style.borderColor = '#dc3545';
    field.parentNode.appendChild(errorDiv);
}

function clearFieldError(field) {
    field.style.borderColor = '#e9ecef';
    const errorDiv = field.parentNode.querySelector('.field-error');
    if (errorDiv) {
        errorDiv.remove();
    }
}

// Animations
function setupAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements with animate class
    document.querySelectorAll('.card, .feature-card, .stat-card').forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });
}

// Scroll Effects
function setupScrollEffects() {
    // Navigation background on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 2px 15px rgba(0,0,0,0.1)';
        }
        
        // Back to top button
        const backToTop = document.querySelector('.back-to-top');
        if (backToTop && window.scrollY > 300) {
            backToTop.style.display = 'flex';
        } else if (backToTop) {
            backToTop.style.display = 'none';
        }
    });
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offset = 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - offset;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Interactive Elements
function setupInteractiveElements() {
    // Back to top button
    const backToTop = document.querySelector('.back-to-top');
    if (backToTop) {
        backToTop.addEventListener('click', function(e) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Interactive bill calculator
    setupBillCalculator();
    
    // Theme switcher (optional)
    setupThemeSwitcher();
}

function setupBillCalculator() {
    const quantityInput = document.getElementById('quantity');
    const priceInput = document.getElementById('price');
    
    if (quantityInput && priceInput) {
        [quantityInput, priceInput].forEach(input => {
            input.addEventListener('input', calculateBill);
        });
    }
}

function calculateBill() {
    const quantity = parseFloat(document.getElementById('quantity').value) || 0;
    const price = parseFloat(document.getElementById('price').value) || 0;
    
    const totalAmount = quantity * price;
    const gst = totalAmount * 0.18;
    const finalAmount = totalAmount + gst;
    
    // Update preview if exists
    const previewElements = {
        '.bill-value:nth-child(1)': `₹${price.toFixed(2)}`,
        '.bill-value:nth-child(2)': quantity.toString(),
        '.bill-value:nth-child(3)': `₹${totalAmount.toFixed(2)}`,
        '.bill-value:nth-child(4)': `₹${gst.toFixed(2)}`,
        '.bill-value:nth-child(5)': `₹${finalAmount.toFixed(2)}`
    };
    
    for (const selector in previewElements) {
        const element = document.querySelector(selector);
        if (element) {
            element.textContent = previewElements[selector];
        }
    }
}

function setupThemeSwitcher() {
    // Create theme switcher button
    const themeBtn = document.createElement('button');
    themeBtn.innerHTML = '🌙';
    themeBtn.className = 'theme-switcher';
    themeBtn.style.position = 'fixed';
    themeBtn.style.bottom = '2rem';
    themeBtn.style.right = '2rem';
    themeBtn.style.zIndex = '1000';
    themeBtn.style.background = '#007bff';
    themeBtn.style.color = 'white';
    themeBtn.style.border = 'none';
    themeBtn.style.borderRadius = '50%';
    themeBtn.style.width = '50px';
    themeBtn.style.height = '50px';
    themeBtn.style.cursor = 'pointer';
    themeBtn.style.fontSize = '1.2rem';
    
    document.body.appendChild(themeBtn);
    
    // Theme switching logic
    themeBtn.addEventListener('click', function() {
        document.body.classList.toggle('dark-theme');
        themeBtn.innerHTML = document.body.classList.contains('dark-theme') ? '☀️' : '🌙';
    });
}

// Data Handling
function setupDataHandling() {
    // Local storage for user preferences
    loadUserPreferences();
    
    // Form data persistence
    setupFormPersistence();
}

function loadUserPreferences() {
    const theme = localStorage.getItem('theme');
    if (theme === 'dark') {
        document.body.classList.add('dark-theme');
        document.querySelector('.theme-switcher').innerHTML = '☀️';
    }
}

function setupFormPersistence() {
    // Save form data to local storage
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        const formId = form.id || 'form-' + Math.random().toString(36).substr(2, 9);
        form.addEventListener('input', function() {
            const formData = new FormData(form);
            const data = Object.fromEntries(formData);
            localStorage.setItem(formId, JSON.stringify(data));
        });
        
        // Load saved data
        const savedData = localStorage.getItem(formId);
        if (savedData) {
            const data = JSON.parse(savedData);
            Object.keys(data).forEach(key => {
                const input = form.querySelector(`[name="${key}"]`);
                if (input) {
                    input.value = data[key];
                }
            });
        }
    });
}

// Notification System
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notif => notif.remove());
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">×</button>
    `;
    
    // Add styles
    notification.style.position = 'fixed';
    notification.style.top = '2rem';
    notification.style.right = '2rem';
    notification.style.padding = '1rem 1.5rem';
    notification.style.borderRadius = '8px';
    notification.style.color = 'white';
    notification.style.zIndex = '2000';
    notification.style.display = 'flex';
    notification.style.alignItems = 'center';
    notification.style.gap = '1rem';
    notification.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
    
    // Type-based styling
    const styles = {
        success: { background: '#28a745' },
        error: { background: '#dc3545' },
        warning: { background: '#ffc107', color: '#333' },
        info: { background: '#17a2b8' }
    };
    
    Object.assign(notification.style, styles[type]);
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Utility Functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR'
    }).format(amount);
}

function formatDate(date) {
    return new Intl.DateTimeFormat('en-IN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    }).format(new Date(date));
}

// Export functions for global access
window.validateForm = validateForm;
window.showNotification = showNotification;
window.formatCurrency = formatCurrency;
window.formatDate = formatDate;