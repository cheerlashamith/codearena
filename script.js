// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Loading screen animation
    const loadingScreen = document.querySelector('.loading-screen');
    
    setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => {
            loadingScreen.style.display = 'none';
        }, 500);
    }, 1500);
    
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    // Only set up event listener if mobile menu exists in the HTML
    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        });
    }
    
    // Testimonial slider
    const testimonials = document.querySelectorAll('.testimonial-card');
    const indicators = document.querySelectorAll('.indicator');
    const prevBtn = document.querySelector('.testimonial-control.prev');
    const nextBtn = document.querySelector('.testimonial-control.next');
    let currentIndex = 0;
    
    function showTestimonial(index) {
        testimonials.forEach(testimonial => {
            testimonial.classList.remove('active');
        });
        
        indicators.forEach(indicator => {
            indicator.classList.remove('active');
        });
        
        testimonials[index].classList.add('active');
        indicators[index].classList.add('active');
    }
    
    // Initialize testimonials
    showTestimonial(currentIndex);
    
    // Previous button
    prevBtn.addEventListener('click', function() {
        currentIndex = (currentIndex === 0) ? testimonials.length - 1 : currentIndex - 1;
        showTestimonial(currentIndex);
    });
    
    // Next button
    nextBtn.addEventListener('click', function() {
        currentIndex = (currentIndex === testimonials.length - 1) ? 0 : currentIndex + 1;
        showTestimonial(currentIndex);
    });
    
    // Indicator click
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', function() {
            currentIndex = index;
            showTestimonial(currentIndex);
        });
    });
    
    // Auto advance testimonials
    setInterval(() => {
        currentIndex = (currentIndex === testimonials.length - 1) ? 0 : currentIndex + 1;
        showTestimonial(currentIndex);
    }, 5000);
    
    // Code typing animation
    const codeElement = document.querySelector('.code-animation code');
    
    if (codeElement) {
        // Highlight syntax with simple color styling
        const codeText = codeElement.innerHTML;
        const keywords = ['function', 'let', 'const', 'if', 'while', 'return'];
        
        let highlightedCode = codeText;
        
        // Highlight keywords
        keywords.forEach(keyword => {
            const regex = new RegExp(`\\b${keyword}\\b`, 'g');
            highlightedCode = highlightedCode.replace(regex, `<span style="color: #ff7d3c;">${keyword}</span>`);
        });
        
        // Highlight strings
        highlightedCode = highlightedCode.replace(/"([^"]*)"/g, '<span style="color: #2ecc71;">"$1"</span>');
        
        // Highlight comments
        highlightedCode = highlightedCode.replace(/\/\/(.*)/g, '<span style="color: #7f8c8d;">// $1</span>');
        
        // Highlight numbers
        highlightedCode = highlightedCode.replace(/\b(\d+)\b/g, '<span style="color: #e74c3c;">$1</span>');
        
        codeElement.innerHTML = highlightedCode;
    }
    
    // Form submissions
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            if (email === '') {
                // Show error
                alert('Please enter your email address');
                return;
            }
            
            // Simulate API call
            console.log(`Newsletter subscription for: ${email}`);
            
            // Success message
            emailInput.value = '';
            alert('Thank you for subscribing to our newsletter!');
        });
    }
    
    // Feature card animation on scroll
    const featureCards = document.querySelectorAll('.feature-card');
    const challengeCards = document.querySelectorAll('.challenge-card');
    
    // Intersection Observer for animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.2 });
    
    // Observe feature cards
    featureCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
    
    // Observe challenge cards
    challengeCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
    
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            e.preventDefault();
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (mobileMenu && mobileMenu.classList.contains('active')) {
                    hamburger.classList.remove('active');
                    mobileMenu.classList.remove('active');
                }
            }
        });
    });
    
    // Active section highlighting
    const sections = document.querySelectorAll('section');
    
    function highlightNavLink() {
        const scrollPosition = window.scrollY;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionBottom = sectionTop + section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                document.querySelectorAll('.nav-links a').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    // Call on scroll
    window.addEventListener('scroll', highlightNavLink);
    
    // Floating elements animation in CTA section
    const elements = document.querySelectorAll('.code-element');
    
    elements.forEach(element => {
        // Random starting position within constraints
        const randomX = Math.floor(Math.random() * 30) - 15;
        const randomY = Math.floor(Math.random() * 30) - 15;
        
        element.style.transform = `translate(${randomX}px, ${randomY}px)`;
    });
    
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
            navbar.style.background = 'rgba(249, 249, 249, 0.98)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
            navbar.style.background = 'var(--background-light)';
        }
    });
});