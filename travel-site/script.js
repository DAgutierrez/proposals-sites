// Price Range Slider
const priceRange = document.getElementById('priceRange');
const priceValue = document.querySelector('.price-value');

if (priceRange && priceValue) {
    priceRange.addEventListener('input', function() {
        priceValue.textContent = this.value + ' $';
    });
}

// Language Selector
const languageSelector = document.getElementById('language');
if (languageSelector) {
    languageSelector.addEventListener('change', function() {
        console.log('Language changed to:', this.value);
        // Aquí puedes agregar lógica para cambiar el idioma de la página
    });
}

// Sort Buttons
const sortButtons = document.querySelectorAll('.sort-btn');
if (sortButtons) {
    sortButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons
            sortButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get sort type from text content
            const sortType = this.textContent.toLowerCase().trim();
            console.log('Sorting by:', sortType);
            
            // Sort packages based on type
            sortPackages(sortType);
        });
    });
}

// View Options
const viewOptions = document.querySelectorAll('.view-options i');
if (viewOptions) {
    viewOptions.forEach(option => {
        option.addEventListener('click', function() {
            viewOptions.forEach(o => o.classList.remove('active'));
            this.classList.add('active');
            
            const packagesGrid = document.querySelector('.packages-grid');
            if (this.classList.contains('fa-th')) {
                packagesGrid.style.display = 'grid';
            } else if (this.classList.contains('fa-list')) {
                packagesGrid.style.display = 'flex';
                packagesGrid.style.flexDirection = 'column';
            }
        });
    });
}

// Sort Packages Function
function sortPackages(type) {
    const packagesContainer = document.querySelector('.packages-grid');
    const packages = Array.from(document.querySelectorAll('.package-card'));
    
    if (type.includes('precio')) {
        packages.sort((a, b) => {
            const priceA = parseInt(a.querySelector('.price').textContent.replace(/[^0-9]/g, ''));
            const priceB = parseInt(b.querySelector('.price').textContent.replace(/[^0-9]/g, ''));
            return priceA - priceB;
        });
    } else if (type.includes('nombre')) {
        packages.sort((a, b) => {
            const nameA = a.querySelector('h3').textContent.trim();
            const nameB = b.querySelector('h3').textContent.trim();
            return nameA.localeCompare(nameB);
        });
    }
    
    packages.forEach(pkg => packagesContainer.appendChild(pkg));
}

// Book Now Button
const bookNowBtn = document.querySelector('.book-now-btn');
if (bookNowBtn) {
    bookNowBtn.addEventListener('click', function() {
        alert('Redirigiendo a página de reservas...');
        // Aquí puedes agregar lógica para redirigir a la página de reservas
    });
}

// Details Buttons
const detailsButtons = document.querySelectorAll('.details-btn');
if (detailsButtons) {
    detailsButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const packageName = this.closest('.package-card').querySelector('h3').textContent;
            alert(`Ver detalles del paquete: ${packageName}`);
            // Aquí puedes agregar lógica para mostrar detalles del paquete
        });
    });
}

// Newsletter Form
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        if (email) {
            alert(`¡Gracias por suscribirte con: ${email}`);
            this.querySelector('input[type="email"]').value = '';
        }
    });
}

// More Filters Button
const moreFiltersBtn = document.querySelector('.more-filters-btn');
if (moreFiltersBtn) {
    moreFiltersBtn.addEventListener('click', function() {
        alert('Mostrando más filtros...');
        // Aquí puedes agregar lógica para mostrar más opciones de filtrado
    });
}

// Smooth Scroll for Navigation Links
const navLinks = document.querySelectorAll('.nav-links a');
if (navLinks) {
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}

// Header Scroll Effect
window.addEventListener('scroll', function() {
    const mainNav = document.querySelector('.main-nav');
    if (window.scrollY > 100) {
        mainNav.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        mainNav.style.background = '#fff';
    } else {
        mainNav.style.boxShadow = '0 2px 5px rgba(0,0,0,0.1)';
    }
});

// Package Card Animation on Scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const packageObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

const packageCards = document.querySelectorAll('.package-card');
if (packageCards) {
    packageCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity 0.5s ease ${index * 0.1}s, transform 0.5s ease ${index * 0.1}s`;
        packageObserver.observe(card);
    });
}
