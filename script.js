const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const sections = document.querySelectorAll('section[id], header[id]');
const navLi = document.querySelectorAll('.nav-links li a');

// 1. Toggle Mobile Menu
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// 2. Handle Clicks on Nav Links (Close menu & Set Active manually)
navLi.forEach(link => {
    link.addEventListener('click', function() {
        // Close mobile menu
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        
        // Optional: Immediately set active class on click
        // Note: The scroll function below will also update this automatically
        navLi.forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

// 3. Auto-highlight Nav on Scroll
window.addEventListener('scroll', () => {
    let current = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        // Check if we have scrolled past the top of the section
        // The '150' offset accounts for the fixed navbar height
        if (scrollY >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });

    // Loop through links to add/remove active class
    navLi.forEach(a => {
        a.classList.remove('active');
        // Check if the link's href matches the current section ID
        if (a.getAttribute('href') === `#${current}`) {
            a.classList.add('active');
        }
    });
});

function toggle(questionEl) {
      const item = questionEl.closest('.faq-item');
      const isOpen = item.classList.contains('open');

      // close all
      document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('open'));

      // open clicked one if it was closed
      if (!isOpen) item.classList.add('open');
    }

      // Contact form handling
        const contactForm = document.getElementById('contactForm');
        
        if (contactForm) {
            contactForm.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const submitBtn = this.querySelector('.btn-submit');
                const originalText = submitBtn.innerHTML;
                
                // Button loading state
                submitBtn.innerHTML = '<span>Sending...</span>';
                submitBtn.disabled = true;
                
                // Simulate form submission
                setTimeout(function() {
                    submitBtn.innerHTML = '<span>Message Sent!</span>';
                    submitBtn.style.background = '#22c55e';
                    
                    // Reset form
                    setTimeout(function() {
                        contactForm.reset();
                        submitBtn.innerHTML = originalText;
                        submitBtn.style.background = '';
                        submitBtn.disabled = false;
                    }, 2000);
                }, 1500);
            });
        }

        // Scroll reveal animation
        function revealOnScroll() {
            const reveals = document.querySelectorAll('.reveal');
            const windowHeight = window.innerHeight;
            
            reveals.forEach(function(element) {
                const elementTop = element.getBoundingClientRect().top;
                const revealPoint = 150;
                
                if (elementTop < windowHeight - revealPoint) {
                    element.classList.add('active');
                }
            });
        }

        window.addEventListener('scroll', revealOnScroll);
        window.addEventListener('load', revealOnScroll);

        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const target = document.querySelector(targetId);
                
                if (target) {
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });