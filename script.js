/**
 * ==========================================
 * PORTFOLIO WEBSITE INTERACTIVE SCRIPT
 * ==========================================
 * This file handles all animations, active states, filtering, and form handling.
 * It is structured simply to allow you to easily edit features at any time.
 */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. MOBILE NAVIGATION MENU
  // ==========================================
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && navMenu) {
    // Open/Close menu on click
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      
      // Update hamburger accessibility state
      const isOpen = navMenu.classList.contains('open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ==========================================
  // 2. NAVBAR SCROLL EFFECT (Shrink & Shadow)
  // ==========================================
  const navbar = document.querySelector('.navbar');
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    // Shrink navbar height when scrolling down
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Toggle back-to-top button visibility
    if (backToTop) {
      if (window.scrollY > 500) {
        backToTop.style.opacity = '1';
        backToTop.style.pointerEvents = 'all';
        backToTop.style.transform = 'translateY(0)';
      } else {
        backToTop.style.opacity = '0';
        backToTop.style.pointerEvents = 'none';
        backToTop.style.transform = 'translateY(10px)';
      }
    }
  });

  // Initial call to set state if starting down the page
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  }

  // ==========================================
  // 3. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
  // ==========================================
  const revealElements = document.querySelectorAll('.scroll-reveal');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        // Unobserve once revealed to keep scrolling performant
        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null, // viewport
    threshold: 0.15, // trigger when 15% of element is visible
    rootMargin: '0px 0px -50px 0px' // adjust bottom margin to trigger earlier
  });

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  // ==========================================
  // 4. ACTIVE SECTION LINK TRACKING (IntersectionObserver)
  // ==========================================
  const sections = document.querySelectorAll('section[id]');
  
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        // Remove active class from all links
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, {
    root: null,
    threshold: 0.35, // Trigger when 35% of the section is visible
    rootMargin: '-10% 0px -40% 0px'
  });

  sections.forEach(section => {
    sectionObserver.observe(section);
  });

  // ==========================================
  // 5. PORTFOLIO FILTERING
  // ==========================================
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      // 1. Remove active class from other buttons and add to this one
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      // 2. Filter target cards
      const filterValue = button.getAttribute('data-filter');

      portfolioCards.forEach(card => {
        const category = card.getAttribute('data-category');
        
        if (filterValue === 'all' || category === filterValue) {
          // Temporarily scale down and fade out, then display
          card.classList.remove('hide');
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
          }, 50);
        } else {
          card.classList.add('hide');
        }
      });
    });
  });

  // ==========================================
  // 6. CONTACT FORM SUBMISSION & SPINNER
  // ==========================================
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault(); // Prevent default reload browser action

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const submitText = submitBtn.querySelector('span');
      const spinner = submitBtn.querySelector('.spinner');

      // Setup loading states
      submitBtn.disabled = true;
      submitText.textContent = 'Sending Message...';
      spinner.classList.remove('hidden');
      formStatus.className = 'form-status hidden';

      // Gather form values
      const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        message: document.getElementById('message').value
      };

      console.log('Sending message:', formData);

      // Simulate API delay (e.g. 1.8 seconds)
      setTimeout(() => {
        // Reset loading states
        submitBtn.disabled = false;
        submitText.textContent = 'Send Message';
        spinner.classList.add('hidden');

        // Show Success Message (We can simulate failure if inputs are empty)
        if (formData.name && formData.email && formData.message) {
          formStatus.textContent = `Thanks, ${formData.name}! Your message has been sent successfully.`;
          formStatus.className = 'form-status success';
          
          // Clear inputs
          contactForm.reset();
        } else {
          formStatus.textContent = 'Oops! Please fill in all fields correctly.';
          formStatus.className = 'form-status error';
        }
      }, 1800);
    });
  }

  // Resume Download simulated alert
  const downloadResume = document.getElementById('downloadResume');
  if (downloadResume) {
    downloadResume.addEventListener('click', (e) => {
      // In a real project, this points to a PDF. We simulate it here.
      e.preventDefault();
      alert('Resume download starting (simulated). Replace the link in index.html to your actual resume file.');
    });
  }
});
