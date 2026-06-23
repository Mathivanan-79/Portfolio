// Portfolio Scripts & Interactions

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollReveal();
  initProjectFilters();
  initContactForm();
  initMobileMenu();
});

// 1. Sticky Navigation Scroll Effect
function initNavbar() {
  const header = document.querySelector('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

// 3. Scroll Reveal Animation
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  
  const revealOnScroll = () => {
    for (let i = 0; i < reveals.length; i++) {
      const windowHeight = window.innerHeight;
      const elementTop = reveals[i].getBoundingClientRect().top;
      const elementVisible = 120; // threshold in pixels
      
      if (elementTop < windowHeight - elementVisible) {
        reveals[i].classList.add('active');
      }
    }
  };
  
  window.addEventListener('scroll', revealOnScroll);
  // Initial check on load
  revealOnScroll();
}

// 5. Projects Categorization Filter
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active class on buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filterValue = btn.getAttribute('data-filter');
      
      projectCards.forEach(card => {
        if (filterValue === 'all') {
          card.style.display = 'flex';
          // Small animation delay trigger
          setTimeout(() => card.style.opacity = '1', 50);
        } else {
          const cardCategories = card.getAttribute('data-category').split(' ');
          if (cardCategories.includes(filterValue)) {
            card.style.display = 'flex';
            setTimeout(() => card.style.opacity = '1', 50);
          } else {
            card.style.opacity = '0';
            setTimeout(() => card.style.display = 'none', 250);
          }
        }
      });
    });
  });
}

// 6. Contact Form Mock Submission with Toast
function initContactForm() {
  const form = document.getElementById('contactForm');
  const toast = document.getElementById('toast');
  
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Get input values
      const name = document.getElementById('formName').value;
      const email = document.getElementById('formEmail').value;
      const message = document.getElementById('formMessage').value;
      
      if (!name || !email || !message) return;
      
      // Simulate form saving (optional local storage log)
      const messageData = {
        name,
        email,
        message,
        timestamp: new Date().toISOString()
      };
      
      const savedMessages = JSON.parse(localStorage.getItem('contact_messages') || '[]');
      savedMessages.push(messageData);
      localStorage.setItem('contact_messages', JSON.stringify(savedMessages));
      
      // Reset form fields
      form.reset();
      
      // Show success toast
      toast.classList.add('show');
      
      // Hide toast after 4 seconds
      setTimeout(() => {
        toast.classList.remove('show');
      }, 4000);
    });
  }
}

// 7. Mobile Navigation Menu Toggle
function initMobileMenu() {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      if (navLinks.style.display === 'flex') {
        navLinks.style.display = 'none';
      } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '100%';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.backgroundColor = 'rgba(10, 13, 22, 0.95)';
        navLinks.style.borderBottom = '1px solid rgba(255, 255, 255, 0.08)';
        navLinks.style.padding = '1.5rem 2rem';
        navLinks.style.gap = '1.5rem';
      }
    });
    
    // Close menu when navigation link is clicked on mobile
    const links = navLinks.querySelectorAll('a');
    links.forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
          navLinks.style.display = 'none';
        }
      });
    });
    
    // Reset layout on resize
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'row';
        navLinks.style.position = 'static';
        navLinks.style.backgroundColor = 'transparent';
        navLinks.style.border = 'none';
        navLinks.style.padding = '0';
        navLinks.style.gap = '2rem';
      } else {
        navLinks.style.display = 'none';
      }
    });
  }
}
