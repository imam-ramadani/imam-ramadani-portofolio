/**
 * Imam Ramadani Portfolio - Interactive JavaScript
 * Financial Systems Architecture & Fullstack Development
 */

// ===== DOM CONTENT LOADED =====
document.addEventListener('DOMContentLoaded', function() {
    initTheme();
    initMobileMenu();
    initProjectCarousel();
    initArchitectureDiagram();
    initSmoothScrolling();
    initScrollAnimations();
    initContactForm();
});

// ===== THEME MANAGEMENT =====
function initTheme() {
    const themeToggle = document.querySelector('.theme-toggle');
    const html = document.documentElement;

    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    html.setAttribute('data-theme', currentTheme);

    themeToggle.addEventListener('click', function() {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);

        // Add transition class for smooth theme change
        document.body.classList.add('theme-transition');
        setTimeout(() => {
            document.body.classList.remove('theme-transition');
        }, 300);
    });
}

// ===== MOBILE MENU =====
function initMobileMenu() {
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (!mobileToggle || !navMenu) return;

    mobileToggle.addEventListener('click', function() {
        const isExpanded = this.getAttribute('aria-expanded') === 'true';
        this.setAttribute('aria-expanded', !isExpanded);
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    navMenu.addEventListener('click', function(e) {
        if (e.target.classList.contains('nav-link')) {
            mobileToggle.setAttribute('aria-expanded', 'false');
            navMenu.classList.remove('active');
        }
    });
}

// ===== PROJECT CAROUSEL =====
function initProjectCarousel() {
    const carousel = document.querySelector('.projects-carousel');
    const cards = document.querySelectorAll('.project-card');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');

    if (!carousel || cards.length === 0) return;

    let currentIndex = 0;

    function showCard(index) {
        // Hide all cards
        cards.forEach(card => card.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));

        // Show current card
        cards[index].classList.add('active');
        indicators[index].classList.add('active');

        currentIndex = index;
    }

    function nextCard() {
        const nextIndex = (currentIndex + 1) % cards.length;
        showCard(nextIndex);
    }

    function prevCard() {
        const prevIndex = (currentIndex - 1 + cards.length) % cards.length;
        showCard(prevIndex);
    }

    // Event listeners
    if (nextBtn) nextBtn.addEventListener('click', nextCard);
    if (prevBtn) prevBtn.addEventListener('click', prevCard);

    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => showCard(index));
    });

    // Auto-play (optional)
    let autoplayInterval = setInterval(nextCard, 5000);

    // Pause autoplay on hover
    carousel.addEventListener('mouseenter', () => {
        clearInterval(autoplayInterval);
    });

    carousel.addEventListener('mouseleave', () => {
        autoplayInterval = setInterval(nextCard, 5000);
    });

    // Keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft') {
            prevCard();
        } else if (e.key === 'ArrowRight') {
            nextCard();
        }
    });
}

// ===== ARCHITECTURE DIAGRAM =====
function initArchitectureDiagram() {
    const diagramContainer = document.getElementById('architectureDiagram');
    if (!diagramContainer) return;

    // Clear container
    diagramContainer.innerHTML = '';

    // Architecture data structure with proper positioning
    const architectureData = {
        nodes: [
            { id: 'client', label: 'Client Apps', type: 'frontend', x: 15, y: 10 },
            { id: 'api-gateway', label: 'API Gateway', type: 'gateway', x: 50, y: 10 },
            { id: 'auth-service', label: 'Auth Service', type: 'microservice', x: 15, y: 30 },
            { id: 'receivable-service', label: 'Receivable Mgmt', type: 'microservice', x: 35, y: 30 },
            { id: 'reporting-service', label: 'Reporting', type: 'microservice', x: 65, y: 30 },
            { id: 'etl-engine', label: 'ETL Engine', type: 'etl', x: 50, y: 50 },
            { id: 'user-db', label: 'User DB', type: 'database', x: 15, y: 70 },
            { id: 'oracle-db', label: 'Oracle DB', type: 'database', x: 35, y: 70 },
            { id: 'postgres-db', label: 'PostgreSQL', type: 'database', x: 65, y: 70 },
            { id: 'data-warehouse', label: 'Data Warehouse', type: 'database', x: 85, y: 70 }
        ],
        connections: [
            { from: 'client', to: 'api-gateway' },
            { from: 'api-gateway', to: 'auth-service' },
            { from: 'api-gateway', to: 'receivable-service' },
            { from: 'api-gateway', to: 'reporting-service' },
            { from: 'auth-service', to: 'user-db' },
            { from: 'receivable-service', to: 'oracle-db' },
            { from: 'receivable-service', to: 'etl-engine' },
            { from: 'reporting-service', to: 'postgres-db' },
            { from: 'reporting-service', to: 'etl-engine' },
            { from: 'etl-engine', to: 'oracle-db' },
            { from: 'etl-engine', to: 'postgres-db' },
            { from: 'etl-engine', to: 'data-warehouse' }
        ],
        technologies: {
            'client': ['React.js', 'Mobile Apps', 'Web Apps'],
            'api-gateway': ['Spring Cloud Gateway', 'JWT', 'Rate Limiting'],
            'auth-service': ['Spring Security', 'OAuth2', 'JWT'],
            'receivable-service': ['Spring Boot', 'JPA', 'REST APIs'],
            'reporting-service': ['Spring Boot', 'Jasper Reports', 'REST APIs'],
            'etl-engine': ['SSIS', 'Pentaho', 'SQL Server'],
            'user-db': ['PostgreSQL', 'User Management'],
            'oracle-db': ['Oracle 19c', 'Financial Data'],
            'postgres-db': ['PostgreSQL', 'Reporting Data'],
            'data-warehouse': ['SQL Server', 'Analytics']
        }
    };

    // Create SVG
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 100 100");
    svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
    svg.setAttribute("class", "architecture-svg");
    svg.style.width = "100%";
    svg.style.height = "auto";
    svg.style.minHeight = "500px";
    svg.style.backgroundColor = "transparent";

    // Draw connections
    architectureData.connections.forEach(conn => {
        const fromNode = architectureData.nodes.find(n => n.id === conn.from);
        const toNode = architectureData.nodes.find(n => n.id === conn.to);
        
        if (fromNode && toNode) {
            const line = document.createElementNS(svgNS, "line");
            line.setAttribute("x1", fromNode.x);
            line.setAttribute("y1", fromNode.y);
            line.setAttribute("x2", toNode.x);
            line.setAttribute("y2", toNode.y);
            line.setAttribute("stroke", "var(--gold-accent)");
            line.setAttribute("stroke-width", "0.8");
            line.setAttribute("stroke-dasharray", "2");
            line.setAttribute("opacity", "0.6");
            svg.appendChild(line);
        }
    });

    // Draw nodes
    architectureData.nodes.forEach(node => {
        const group = document.createElementNS(svgNS, "g");
        group.setAttribute("class", `arch-node arch-node-${node.type}`);
        group.setAttribute("data-node", node.id);
        group.setAttribute("role", "button");
        group.setAttribute("tabindex", "0");
        group.style.cursor = "pointer";
        
        // Calculate circle radius based on label length
        const radius = Math.max(8, Math.min(12, node.label.length * 0.6));
        
        // Circle background
        const circle = document.createElementNS(svgNS, "circle");
        circle.setAttribute("cx", node.x);
        circle.setAttribute("cy", node.y);
        circle.setAttribute("r", radius);
        circle.setAttribute("fill", "rgba(212, 175, 55, 0.15)");
        circle.setAttribute("stroke", "var(--gold-accent)");
        circle.setAttribute("stroke-width", "1");
        group.appendChild(circle);
        
        // Inner circle for hover effect
        const innerCircle = document.createElementNS(svgNS, "circle");
        innerCircle.setAttribute("cx", node.x);
        innerCircle.setAttribute("cy", node.y);
        innerCircle.setAttribute("r", radius - 1);
        innerCircle.setAttribute("fill", "rgba(212, 175, 55, 0.05)");
        innerCircle.setAttribute("stroke", "none");
        group.appendChild(innerCircle);
        
        // Text label
        const text = document.createElementNS(svgNS, "text");
        text.setAttribute("x", node.x);
        text.setAttribute("y", node.y);
        text.setAttribute("text-anchor", "middle");
        text.setAttribute("dominant-baseline", "middle");
        text.setAttribute("fill", "var(--gold-accent)");
        text.setAttribute("font-size", Math.min(4, radius - 2));
        text.setAttribute("font-weight", "500");
        text.textContent = node.label;
        group.appendChild(text);
        
        // Tooltip on hover
        group.addEventListener("mouseenter", function(e) {
            circle.setAttribute("stroke-width", "2");
            circle.setAttribute("r", radius + 1);
            innerCircle.setAttribute("fill", "rgba(212, 175, 55, 0.2)");
            
            // Show tooltip
            showTooltip(node, e);
        });
        
        group.addEventListener("mouseleave", function() {
            circle.setAttribute("stroke-width", "1");
            circle.setAttribute("r", radius);
            innerCircle.setAttribute("fill", "rgba(212, 175, 55, 0.05)");
            hideTooltip();
        });
        
        group.addEventListener("click", function() {
            showNodeDetails(node);
        });
        
        svg.appendChild(group);
    });
    
    diagramContainer.appendChild(svg);
    
    // Tooltip element
    let tooltipElement = null;
    
    function showTooltip(node, event) {
        if (tooltipElement) {
            tooltipElement.remove();
        }
        
        tooltipElement = document.createElement("div");
        tooltipElement.className = "arch-tooltip";
        tooltipElement.innerHTML = `
            <strong>${node.label}</strong><br>
            <small>${architectureData.technologies[node.id]?.[0] || "Technology"}</small>
        `;
        tooltipElement.style.position = "fixed";
        tooltipElement.style.backgroundColor = "var(--navy-primary)";
        tooltipElement.style.color = "var(--gold-accent)";
        tooltipElement.style.padding = "8px 12px";
        tooltipElement.style.borderRadius = "8px";
        tooltipElement.style.fontSize = "12px";
        tooltipElement.style.border = "1px solid var(--gold-accent)";
        tooltipElement.style.zIndex = "1000";
        tooltipElement.style.pointerEvents = "none";
        tooltipElement.style.whiteSpace = "nowrap";
        
        document.body.appendChild(tooltipElement);
        
        const rect = event.target.getBoundingClientRect();
        tooltipElement.style.left = rect.left + rect.width / 2 - tooltipElement.offsetWidth / 2 + "px";
        tooltipElement.style.top = rect.top - tooltipElement.offsetHeight - 10 + "px";
    }
    
    function hideTooltip() {
        if (tooltipElement) {
            tooltipElement.remove();
            tooltipElement = null;
        }
    }
    
    function showNodeDetails(node) {
        const infoPanel = document.querySelector(".info-panel");
        if (!infoPanel) return;
        
        const techs = architectureData.technologies[node.id] || ["Technology"];
        const connections = architectureData.connections
            .filter(conn => conn.from === node.id || conn.to === node.id)
            .map(conn => {
                const connectedNode = architectureData.nodes.find(n => 
                    n.id === (conn.from === node.id ? conn.to : conn.from)
                );
                return connectedNode ? connectedNode.label : "";
            });
        
        infoPanel.innerHTML = `
            <h3 class="info-title">${node.label}</h3>
            <p class="info-description">
                Click on any component to explore the technologies and connections.
            </p>
            <div class="node-details">
                <h4>Technologies:</h4>
                <ul>
                    ${techs.map(tech => `<li>${tech}</li>`).join("")}
                </ul>
                <h4>Connections:</h4>
                <ul>
                    ${connections.length > 0 
                        ? connections.map(conn => `<li>${conn}</li>`).join("")
                        : "<li>No direct connections</li>"
                    }
                </ul>
            </div>
        `;
    }
}

// ===== SMOOTH SCROLLING =====
function initSmoothScrolling() {
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.offsetTop;
                const offsetPosition = elementPosition - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    // Observe all sections except hero
    document.querySelectorAll('section:not(.hero-section)').forEach(section => {
        observer.observe(section);
    });

    // Observe expertise cards with staggered animation
    document.querySelectorAll('.expertise-card').forEach((card, index) => {
        card.style.transitionDelay = `${index * 0.1}s`;
        observer.observe(card);
    });

    // Observe timeline items
    document.querySelectorAll('.timeline-item').forEach((item, index) => {
        item.style.transitionDelay = `${index * 0.2}s`;
        observer.observe(item);
    });
}

// ===== CONTACT FORM =====
function initContactForm() {
    // Since this is a portfolio without backend, we'll just show a success message
    const contactLinks = document.querySelectorAll('.contact-link');

    contactLinks.forEach(link => {
        if (link.href.startsWith('mailto:')) {
            link.addEventListener('click', function(e) {
                // Track contact click (could integrate with analytics)
                console.log('Contact link clicked:', this.href);

                // Show success message (optional)
                showNotification('Opening email client...', 'success');
            });
        }
    });
}

// ===== UTILITY FUNCTIONS =====
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Add to page
    document.body.appendChild(notification);

    // Show notification
    setTimeout(() => notification.classList.add('show'), 100);

    // Hide and remove notification
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => document.body.removeChild(notification), 300);
    }, 3000);
}

// ===== PERFORMANCE OPTIMIZATION =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// ===== PWA FEATURES =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Register service worker for PWA capabilities
        // Note: Would need actual service worker file for full PWA
        console.log('PWA capabilities ready');
    });
}

// ===== ACCESSIBILITY =====
function initAccessibility() {
    // Add skip link functionality
    const skipLink = document.querySelector('.skip-link');
    if (skipLink) {
        skipLink.addEventListener('click', function() {
            const mainContent = document.querySelector('main') || document.querySelector('.hero-section');
            if (mainContent) {
                mainContent.focus();
                mainContent.scrollIntoView();
            }
        });
    }

    // Add keyboard navigation for carousel
    document.addEventListener('keydown', function(e) {
        // ESC to close mobile menu
        if (e.key === 'Escape') {
            const mobileMenu = document.querySelector('.nav-menu.active');
            const mobileToggle = document.querySelector('.mobile-menu-toggle');
            if (mobileMenu && mobileToggle) {
                mobileMenu.classList.remove('active');
                mobileToggle.setAttribute('aria-expanded', 'false');
            }
        }
    });
}

// ===== ANALYTICS & TRACKING =====
function initAnalytics() {
    // Track page views and interactions
    const trackEvent = (eventName, eventData = {}) => {
        console.log('Analytics Event:', eventName, eventData);
        // Could integrate with Google Analytics, Mixpanel, etc.
    };

    // Track theme changes
    document.querySelector('.theme-toggle')?.addEventListener('click', () => {
        trackEvent('theme_toggle', { theme: document.documentElement.getAttribute('data-theme') });
    });

    // Track project views
    document.querySelectorAll('.project-card').forEach(card => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    trackEvent('project_view', { project: card.querySelector('.project-title').textContent });
                }
            });
        });
        observer.observe(card);
    });

    // Track contact clicks
    document.querySelectorAll('.contact-link').forEach(link => {
        link.addEventListener('click', () => {
            trackEvent('contact_click', { type: link.href.startsWith('mailto:') ? 'email' : 'social' });
        });
    });
}

// ===== ERROR HANDLING =====
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
    // Could send error reports to monitoring service
});

window.addEventListener('unhandledrejection', function(e) {
    console.error('Unhandled Promise Rejection:', e.reason);
    // Could send error reports to monitoring service
});

// ===== LAZY LOADING =====
function initLazyLoading() {
    // Intersection Observer for lazy loading images (if any)
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });

    // Observe all images with data-src attribute
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===== INITIALIZE ALL FEATURES =====
function init() {
    initAccessibility();
    initAnalytics();
    initLazyLoading();

    // Performance monitoring
    if ('performance' in window) {
        window.addEventListener('load', function() {
            setTimeout(() => {
                const perfData = performance.getEntriesByType('navigation')[0];
                console.log('Page Load Time:', perfData.loadEventEnd - perfData.fetchStart, 'ms');
            }, 0);
        });
    }
}

// Initialize everything when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}