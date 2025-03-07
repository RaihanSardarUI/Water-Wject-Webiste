document.addEventListener('DOMContentLoaded', function() {
  // Initialize cursor trail
  initCursorTrail();
  
  // Smooth scrolling for anchor links
  initSmoothScrolling();
  
  // Active navigation highlighting
  initActiveNavHighlighting();
  
  // Generate particles
  generateParticles();
  
  // Animate elements on initial load
  setTimeout(animateOnScroll, 300);
  
  // Set first FAQ item as active by default
  const firstFaqItem = document.querySelector('.faq-item');
  if (firstFaqItem) {
    firstFaqItem.classList.add('active');
  }
  
  // Initialize FAQ accordion
  initFaqAccordion();
  
  // Initialize button hover effects
  initButtonHoverEffects();
  
  // Initialize scroll animations
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Trigger once on load
  
  // Add header scroll effect
  initHeaderScroll();
  
  // Initialize mobile menu scrolling
  initMobileMenuScroll();
  
  // Add a small delay to ensure everything is loaded
  setTimeout(() => {
    // Force a resize event to ensure proper layout
    window.dispatchEvent(new Event('resize'));
  }, 500);
});

// Function to initialize cursor trail
function initCursorTrail() {
  // Create cursor trail element
  const cursorTrail = document.createElement('div');
  cursorTrail.classList.add('cursor-trail');
  document.body.appendChild(cursorTrail);

  // Cursor trail effect
  document.addEventListener('mousemove', function(e) {
    cursorTrail.style.left = e.clientX + 'px';
    cursorTrail.style.top = e.clientY + 'px';
    
    // Make trail larger on links and buttons
    const target = e.target;
    if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.classList.contains('button')) {
      cursorTrail.style.width = '40px';
      cursorTrail.style.height = '40px';
      cursorTrail.style.opacity = '0.7';
    } else {
      cursorTrail.style.width = '20px';
      cursorTrail.style.height = '20px';
      cursorTrail.style.opacity = '0.5';
    }
  });
}

// Function to initialize smooth scrolling
function initSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });
}

// Function to initialize active nav highlighting
function initActiveNavHighlighting() {
  // Set up the initial highlighting
  highlightNavOnScroll();
}

// Function to highlight active navigation link based on scroll position
function highlightNavOnScroll() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  
  let currentSection = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    
    if (window.pageYOffset >= sectionTop - 150) {
      currentSection = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
}

// Function to handle scroll events
function handleScroll() {
  const header = document.querySelector('header');
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
  
  highlightNavOnScroll();
  animateOnScroll();
  
  // Back to top button visibility
  const backToTopButton = document.querySelector('.back-to-top');
  if (backToTopButton) {
    if (window.pageYOffset > 500) {
      backToTopButton.classList.add('visible');
    } else {
      backToTopButton.classList.remove('visible');
    }
  }
}

// Function to animate elements when they come into view
function animateOnScroll() {
  const elements = document.querySelectorAll('.step, .screenshot, .faq-item');
  
  elements.forEach(element => {
    const elementPosition = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    
    if (elementPosition < windowHeight - 100) {
      element.classList.add('active');
    }
  });
  
  // Activate all feature cards with staggered animation
  const featureCards = document.querySelectorAll('.feature-card');
  featureCards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add('active');
    }, 100 + (index * 100)); // Staggered animation with shorter delay
  });
}

// Function to initialize FAQ accordion
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  
  // First make all FAQ items visible with animation
  faqItems.forEach((item, index) => {
    setTimeout(() => {
      item.classList.add('active');
    }, 100 + (index * 100)); // Faster staggered animation
  });
  
  // Set the first FAQ item to be expanded by default after a delay
  const firstFaqItem = document.querySelector('.faq-item');
  if (firstFaqItem) {
    setTimeout(() => {
      expandFaqItem(firstFaqItem);
    }, 800); // Delay to allow for the fade-in animation
  }
  
  faqItems.forEach(item => {
    const question = item.querySelector('h3');
    
    if (question) {
      question.addEventListener('click', () => {
        // Check if this item is already expanded
        const isExpanded = item.classList.contains('expanded');
        
        // Close all FAQ items first
        faqItems.forEach(faqItem => {
          collapseFaqItem(faqItem);
        });
        
        // If the clicked item wasn't expanded, expand it
        if (!isExpanded) {
          expandFaqItem(item);
        }
      });
    }
  });
  
  // Helper function to expand FAQ item
  function expandFaqItem(item) {
    item.classList.add('expanded');
    const answer = item.querySelector('p');
    if (answer) {
      // Force a reflow to ensure the transition works
      answer.style.display = 'block';
      answer.offsetHeight; // This line forces a reflow
    }
  }
  
  // Helper function to collapse FAQ item
  function collapseFaqItem(item) {
    item.classList.remove('expanded');
    const answer = item.querySelector('p');
    if (answer) {
      answer.style.display = 'none';
      setTimeout(() => {
        if (!item.classList.contains('expanded')) {
          answer.style.display = '';
        }
      }, 500);
    }
  }
  
  // Recalculate heights on window resize for responsive design
  window.addEventListener('resize', () => {
    const expandedItem = document.querySelector('.faq-item.expanded');
    if (expandedItem) {
      const expandedAnswer = expandedItem.querySelector('p');
      if (expandedAnswer) {
        expandedAnswer.style.maxHeight = expandedAnswer.scrollHeight + 'px';
      }
    }
  });
}

// Function to initialize button hover effects
function initButtonHoverEffects() {
  const buttons = document.querySelectorAll('.button');
  
  buttons.forEach(button => {
    button.addEventListener('mousemove', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      this.style.background = `radial-gradient(circle at ${x}px ${y}px, var(--secondary-color), var(--primary-color))`;
    });
    
    button.addEventListener('mouseleave', function() {
      this.style.background = `var(--primary-color)`;
    });
  });
}

// Generate particles for hero section
function generateParticles() {
  const heroSection = document.querySelector('.hero');
  const ctaSection = document.querySelector('.cta');
  
  if (heroSection) {
    const particleCount = 50; // Increased particle count
    const heroParticles = document.createElement('div');
    heroParticles.classList.add('particles');
    
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');
      
      // Random position
      const posX = Math.random() * 100;
      const posY = Math.random() * 100;
      
      // Random size between 2px and 6px
      const size = Math.random() * 4 + 2;
      
      // Random opacity between 0.1 and 0.6
      const opacity = Math.random() * 0.5 + 0.1;
      
      // Random animation delay
      const delay = Math.random() * 5;
      
      // Random animation duration between 15s and 30s
      const duration = Math.random() * 15 + 15;
      
      particle.style.cssText = `
        left: ${posX}%;
        top: ${posY}%;
        width: ${size}px;
        height: ${size}px;
        opacity: ${opacity};
        animation-delay: ${delay}s;
        animation-duration: ${duration}s;
      `;
      
      heroParticles.appendChild(particle);
    }
    
    heroSection.appendChild(heroParticles);
  }
  
  if (ctaSection) {
    const particleCount = 30;
    const ctaParticles = document.createElement('div');
    ctaParticles.classList.add('particles');
    
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');
      
      // Random position
      const posX = Math.random() * 100;
      const posY = Math.random() * 100;
      
      // Random size between 2px and 5px
      const size = Math.random() * 3 + 2;
      
      // Random opacity between 0.1 and 0.5
      const opacity = Math.random() * 0.4 + 0.1;
      
      // Random animation delay
      const delay = Math.random() * 5;
      
      // Random animation duration between 15s and 25s
      const duration = Math.random() * 10 + 15;
      
      particle.style.cssText = `
        left: ${posX}%;
        top: ${posY}%;
        width: ${size}px;
        height: ${size}px;
        opacity: ${opacity};
        animation-delay: ${delay}s;
        animation-duration: ${duration}s;
      `;
      
      ctaParticles.appendChild(particle);
    }
    
    ctaSection.appendChild(ctaParticles);
  }
}

// Parallax effect for hero section
const heroContent = document.querySelector('.hero-content');

window.addEventListener('scroll', function() {
  const scrollPosition = window.pageYOffset;
  
  if (heroContent) {
    heroContent.style.transform = `translateY(${scrollPosition * 0.1}px)`;
  }
});

// Initialize smooth horizontal scrolling for features grid
function initFeaturesScroll() {
  const featuresGrid = document.querySelector('.features-grid');
  
  if (!featuresGrid) return;
  
  let isDown = false;
  let startX;
  let scrollLeft;
  
  featuresGrid.addEventListener('mousedown', (e) => {
    isDown = true;
    featuresGrid.style.cursor = 'grabbing';
    startX = e.pageX - featuresGrid.offsetLeft;
    scrollLeft = featuresGrid.scrollLeft;
  });
  
  featuresGrid.addEventListener('mouseleave', () => {
    isDown = false;
    featuresGrid.style.cursor = 'grab';
  });
  
  featuresGrid.addEventListener('mouseup', () => {
    isDown = false;
    featuresGrid.style.cursor = 'grab';
  });
  
  featuresGrid.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - featuresGrid.offsetLeft;
    const walk = (x - startX) * 2; // Scroll speed multiplier
    featuresGrid.scrollLeft = scrollLeft - walk;
  });
  
  // Set initial cursor style
  featuresGrid.style.cursor = 'grab';
  
  // Auto-scroll animation on load
  setTimeout(() => {
    featuresGrid.scrollLeft = 50;
    setTimeout(() => {
      featuresGrid.style.scrollBehavior = 'smooth';
      featuresGrid.scrollLeft = 0;
    }, 800);
  }, 1000);
}

// Function to initialize header scroll effect
function initHeaderScroll() {
  const header = document.querySelector('header');
  let lastScrollTop = 0;
  
  window.addEventListener('scroll', function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    // Add scrolled class when scrolled down
    if (scrollTop > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    // Hide header when scrolling down, show when scrolling up
    if (scrollTop > lastScrollTop && scrollTop > 150) {
      // Scrolling down
      header.classList.add('scroll-down');
      header.classList.remove('scroll-up');
    } else {
      // Scrolling up
      header.classList.remove('scroll-down');
      header.classList.add('scroll-up');
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // For Mobile or negative scrolling
  });
}

// Function to initialize mobile menu scrolling
function initMobileMenuScroll() {
  const navLinks = document.querySelector('.nav-links');
  
  if (navLinks && window.innerWidth <= 768) {
    // Add active class to current section link
    const currentHash = window.location.hash || '#home';
    const activeLink = navLinks.querySelector(`a[href="${currentHash}"]`);
    
    if (activeLink) {
      activeLink.classList.add('active');
      
      // Scroll active link into view with a slight delay to ensure DOM is ready
      setTimeout(() => {
        activeLink.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center'
        });
      }, 300);
    }
    
    // Add click handler to scroll the clicked link into view
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', function(e) {
        // Remove active class from all links
        navLinks.querySelectorAll('a').forEach(l => l.classList.remove('active'));
        
        // Add active class to clicked link
        this.classList.add('active');
        
        // Scroll the link into center view
        this.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center'
        });
      });
    });
  }
} 