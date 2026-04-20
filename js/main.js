document.addEventListener('DOMContentLoaded', () => {
  
  // 1. Sticky Navbar
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // 2. Mobile Menu Drawer
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const closeDrawerBtn = document.querySelector('.close-btn');
  const drawer = document.querySelector('.mobile-drawer');
  const overlay = document.querySelector('.drawer-overlay');

  if(mobileMenuBtn && drawer) {
    const toggleDrawer = () => {
      drawer.classList.toggle('open');
      overlay.classList.toggle('open');
    };
    mobileMenuBtn.addEventListener('click', toggleDrawer);
    closeDrawerBtn.addEventListener('click', toggleDrawer);
    overlay.addEventListener('click', toggleDrawer);
  }

  // 14. Active Nav Link Detection
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath) {
      link.classList.add('active');
    }
  });

  // 4. Scroll-Triggered Fade-in Animations (IntersectionObserver API)
  const fadeUpElements = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right, .zoom-in, .course-anim-item');
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const animObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Add stagger effect if multiple items appear
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 100);
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeUpElements.forEach(el => animObserver.observe(el));

  // 3. Hero Background Parallax Effect
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) {
    window.addEventListener('scroll', () => {
      const scrollPos = window.scrollY;
      heroBg.style.transform = `translateY(${scrollPos * 0.4}px)`;
    });
  }

  // 5. Counter Animation (Count-up on scroll)
  const counters = document.querySelectorAll('.counter-val');
  if (counters.length > 0) {
    let triggered = false;
    const counterObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !triggered) {
        triggered = true;
        counters.forEach(counter => {
          const target = +counter.getAttribute('data-target');
          const duration = 2000;
          const increment = target / (duration / 16); 
          let current = 0;
          
          const updateCounter = () => {
            current += increment;
            if (current < target) {
              counter.innerText = Math.ceil(current);
              requestAnimationFrame(updateCounter);
            } else {
              counter.innerText = target + (counter.getAttribute('data-plus') ? '+' : '');
            }
          };
          updateCounter();
        });
      }
    }, { threshold: 0.5 });
    
    counterObserver.observe(document.querySelector('.counter-grid'));
  }

  // 6. Testimonial Carousel
  const slider = document.querySelector('.testimonial-slider');
  if (slider) {
    const slides = document.querySelectorAll('.testimonial-slide');
    const dots = document.querySelectorAll('.slider-dots .dot');
    let currentIndex = 0;
    let interval;

    const goToSlide = (index) => {
      currentIndex = index;
      slider.style.transform = `translateX(-${currentIndex * 100}%)`;
      dots.forEach(d => d.classList.remove('active'));
      dots[currentIndex].classList.add('active');
    };

    const nextSlide = () => {
      currentIndex = (currentIndex + 1) % slides.length;
      goToSlide(currentIndex);
    };

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        goToSlide(index);
        resetInterval();
      });
    });

    const startInterval = () => {
      interval = setInterval(nextSlide, 4000);
    };
    const resetInterval = () => {
      clearInterval(interval);
      startInterval();
    };

    slider.addEventListener('mouseenter', () => clearInterval(interval));
    slider.addEventListener('mouseleave', startInterval);
    
    startInterval();
  }

  // 7. Pricing Toggle
  const toggleSwitch = document.querySelector('.toggle-switch');
  if (toggleSwitch) {
    const monthlyPrices = document.querySelectorAll('.price-monthly');
    const yearlyPrices = document.querySelectorAll('.price-yearly');
    
    toggleSwitch.addEventListener('click', () => {
      toggleSwitch.classList.toggle('yearly');
      const isYearly = toggleSwitch.classList.contains('yearly');
      
      monthlyPrices.forEach(p => p.style.display = isYearly ? 'none' : 'inline');
      yearlyPrices.forEach(p => p.style.display = isYearly ? 'inline' : 'none');
    });
  }

  // 8. Tab Navigation for Amenities
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');
  if (tabBtns.length > 0) {
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-target');
        
        tabBtns.forEach(b => b.classList.remove('active'));
        tabPanels.forEach(p => p.classList.remove('active'));
        
        btn.classList.add('active');
        document.getElementById(targetId).classList.add('active');
      });
    });
  }

  // 9 & 12. Accordion functionality (Courses & FAQ)
  const accordions = document.querySelectorAll('.accordion-header');
  accordions.forEach(acc => {
    acc.addEventListener('click', () => {
      const parent = acc.parentElement;
      const content = acc.nextElementSibling;
      const isOpen = content.style.maxHeight;

      // Close all others
      const siblings = parent.parentElement.querySelectorAll('.accordion-content');
      siblings.forEach(sib => {
        sib.style.maxHeight = null;
        sib.previousElementSibling.querySelector('i').className = 'fas fa-plus';
      });

      if (!isOpen) {
        content.style.maxHeight = content.scrollHeight + "px";
        acc.querySelector('i').className = 'fas fa-minus';
      }
    });
  });

  // 10. Gallery Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');

        galleryItems.forEach(item => {
          item.style.transition = "opacity 0.4s ease";
          item.style.opacity = '0';
          
          setTimeout(() => {
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
              item.style.display = 'block';
              setTimeout(() => item.style.opacity = '1', 50);
            } else {
              item.style.display = 'none';
            }
          }, 400);
        });
      });
    });
  }

  // 11. Lightbox
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    const lbImg = document.getElementById('lb-img');
    const lbClose = document.querySelector('.lb-close');
    const lbPrev = document.querySelector('.lb-prev');
    const lbNext = document.querySelector('.lb-next');
    let currentLbIndex = 0;
    
    // Create array of visible items for navigation
    const getVisibleItems = () => Array.from(galleryItems).filter(item => item.style.display !== 'none');

    galleryItems.forEach((item, index) => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img').src;
        lbImg.src = img;
        lightbox.classList.add('active');
        const visible = getVisibleItems();
        currentLbIndex = visible.indexOf(item);
      });
    });

    const closeLb = () => lightbox.classList.remove('active');
    lbClose.addEventListener('click', closeLb);
    lightbox.addEventListener('click', (e) => {
      if(e.target === lightbox) closeLb();
    });

    lbNext.addEventListener('click', () => {
      const visible = getVisibleItems();
      currentLbIndex = (currentLbIndex + 1) % visible.length;
      lbImg.src = visible[currentLbIndex].querySelector('img').src;
    });

    lbPrev.addEventListener('click', () => {
      const visible = getVisibleItems();
      currentLbIndex = (currentLbIndex - 1 + visible.length) % visible.length;
      lbImg.src = visible[currentLbIndex].querySelector('img').src;
    });

    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowRight') lbNext.click();
      if (e.key === 'ArrowLeft') lbPrev.click();
    });
  }

  // 13. Smooth Scroll for Anchor Links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth'
        });
        
        // close mobile menu if open
        if (drawer && drawer.classList.contains('open')) {
          drawer.classList.remove('open');
          overlay.classList.remove('open');
        }
      }
    });
  });

  // 15. Form validation
  const forms = document.querySelectorAll('form');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;
      const requiredInputs = form.querySelectorAll('[required]');
      
      requiredInputs.forEach(input => {
        const errorMsg = input.nextElementSibling;
        
        if (!input.value.trim()) {
          isValid = false;
          input.style.borderColor = 'var(--accent)';
          if (errorMsg && errorMsg.classList.contains('error-msg')) {
            errorMsg.style.display = 'block';
          } else {
             // Create error msg if not exists
             const err = document.createElement('div');
             err.className = 'error-msg';
             err.innerText = 'This field is required';
             err.style.display = 'block';
             input.parentNode.insertBefore(err, input.nextSibling);
          }
        } else {
          input.style.borderColor = '#CBD5E1';
          if (errorMsg && errorMsg.classList.contains('error-msg')) {
            errorMsg.style.display = 'none';
          }
        }

        // Email validation
        if (input.type === 'email' && input.value.trim()) {
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailRegex.test(input.value)) {
            isValid = false;
            input.style.borderColor = 'var(--accent)';
            if (errorMsg && errorMsg.classList.contains('error-msg')) {
              errorMsg.innerText = 'Please enter a valid email';
              errorMsg.style.display = 'block';
            }
          }
        }
      });
      
      // Clear errors on input
      requiredInputs.forEach(input => {
        input.addEventListener('input', () => {
          input.style.borderColor = '#CBD5E1';
          const errorMsg = input.nextElementSibling;
          if (errorMsg && errorMsg.classList.contains('error-msg')) {
            errorMsg.style.display = 'none';
          }
        });
      });

      if (isValid) {
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerText;
        btn.innerText = 'Sending...';
        btn.style.opacity = '0.7';
        
        // Simulate API call
        setTimeout(() => {
          form.reset();
          btn.innerText = 'Message Sent Successfully!';
          btn.style.backgroundColor = '#25D366';
          
          setTimeout(() => {
            btn.innerText = originalText;
            btn.style.backgroundColor = '';
            btn.style.opacity = '1';
          }, 3000);
        }, 1500);
      }
    });
  });

});
