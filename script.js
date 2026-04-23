// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger) {
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when link is clicked
    const navLinks = navMenu.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Update active nav link on page load
function updateActiveNav() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentPage || 
            (currentPage === '' && link.getAttribute('href') === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// Menu Filter Function
function filterMenu(category) {
    const menuItems = document.querySelectorAll('.menu-item');
    const filterButtons = document.querySelectorAll('.filter-btn');

    // Update active button
    filterButtons.forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('onclick').includes(category)) {
            btn.classList.add('active');
        }
    });

    // Filter items
    menuItems.forEach(item => {
        item.classList.remove('show');
        if (category === 'all' || item.getAttribute('data-category') === category) {
            item.classList.add('show');
        }
    });
}

// Show all items by default
document.addEventListener('DOMContentLoaded', function() {
    updateActiveNav();
    
    // Show all menu items by default
    const menuItems = document.querySelectorAll('.menu-item');
    menuItems.forEach(item => {
        item.classList.add('show');
    });

    // Handle form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            if (name && email && message) {
                alert('Thank you for your message! We will get back to you soon.');
                this.reset();
            } else {
                alert('Please fill in all required fields.');
            }
        });
    }

    // Newsletter subscription
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        const subscribeBtn = newsletterForm.querySelector('.btn-subscribe');
        subscribeBtn.addEventListener('click', function(e) {
            e.preventDefault();
            const email = newsletterForm.querySelector('input[type="email"]').value;
            if (email) {
                alert('Thank you for subscribing to our newsletter!');
                newsletterForm.querySelector('input[type="email"]').value = '';
            } else {
                alert('Please enter a valid email address.');
            }
        });
    }

    // Add to cart buttons
    const addToCartButtons = document.querySelectorAll('.btn-add');
    addToCartButtons.forEach((btn, index) => {
        btn.addEventListener('click', function(e) {
            // Find parent menu-item
            const menuItem = this.closest('.menu-item');
            if (!menuItem) {
                console.error('Menu item not found');
                return;
            }
            
            const itemName = menuItem.querySelector('h3');
            const price = menuItem.querySelector('.price');
            
            if (itemName && price) {
                const message = `${itemName.textContent.trim()} (${price.textContent.trim()}) added to cart!`;
                showNotification(message);
            } else {
                showNotification('Item added to cart!');
            }
        });
    });

    // Generic order buttons
    const orderButtons = document.querySelectorAll('.btn-primary, .btn-large');
    orderButtons.forEach(btn => {
        if (btn.textContent.includes('Order') || btn.textContent.includes('Explore')) {
            btn.addEventListener('click', function() {
                showNotification('Redirecting to menu...');
                setTimeout(() => {
                    window.location.href = 'menu.html';
                }, 500);
            });
        }
    });

    // View Details buttons
    const viewDetailsButtons = document.querySelectorAll('.btn-secondary');
    viewDetailsButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            showNotification('Navigating to menu...');
            setTimeout(() => {
                window.location.href = 'menu.html';
            }, 300);
        });
    });
});

// Notification function
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.textContent = message;
    
    // Apply styles directly
    Object.assign(notification.style, {
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        background: 'linear-gradient(135deg, #FF6B35 0%, #F7931E 100%)',
        color: 'white',
        padding: '15px 25px',
        borderRadius: '8px',
        boxShadow: '0 5px 20px rgba(0, 0, 0, 0.3)',
        zIndex: '9999',
        fontWeight: '600',
        fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
        fontSize: '14px',
        transition: 'all 0.3s ease'
    });

    document.body.appendChild(notification);

    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
        notification.style.opacity = '1';
    }, 10);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        notification.style.opacity = '0';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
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

// Scroll animation for elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all featured cards and other animated elements
document.querySelectorAll('.featured-card, .value-card, .team-member, .award-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Page transition effect
window.addEventListener('beforeunload', function() {
    document.body.style.opacity = '0.5';
});

// Sound feedback for buttons (optional)
document.querySelectorAll('.glowing-btn').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        // Optional: Add visual feedback
        this.style.transform = 'scale(1.05)';
    });
    btn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Responsive menu on resize
window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
        if (hamburger && navMenu) {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        }
    }
});

// Add loading animation when page loads
window.addEventListener('load', function() {
    document.body.style.opacity = '1';
});

// Scroll to top button functionality
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Show scroll to top button on scroll
window.addEventListener('scroll', function() {
    const btn = document.querySelector('.scroll-to-top');
    if (btn) {
        if (window.pageYOffset > 300) {
            btn.style.display = 'block';
        } else {
            btn.style.display = 'none';
        }
    }
});

// Add some Polish: Parallax effect on hero
window.addEventListener('scroll', function() {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrollPosition = window.pageYOffset;
        hero.style.backgroundPosition = `center ${scrollPosition * 0.5}px`;
    }
});

console.log('FlavourHub - Delicious Fast Food Website Loaded Successfully!');
