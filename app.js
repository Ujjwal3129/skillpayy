// SkillPay Application JavaScript

class SkillPayApp {
  constructor() {
    this.currentStep = 1;
    this.totalSteps = 6;
    this.currentTestimonial = 0;
    this.userOnboardingData = {};
    
    // Data from JSON
    this.categories = [
      { id: 1, name: "Video Editing", icon: "🎬", description: "Professional video editing and animation services", popular: true },
      { id: 2, name: "Graphic Design", icon: "🎨", description: "Logo design, branding, and visual content creation", popular: true },
      { id: 3, name: "Content Writing", icon: "✍️", description: "Blog posts, copywriting, and content strategy", popular: true },
      { id: 4, name: "Programming", icon: "💻", description: "Web development, mobile apps, and software solutions", popular: true },
      { id: 5, name: "Digital Marketing", icon: "📈", description: "SEO, social media marketing, and ad campaigns", popular: true },
      { id: 6, name: "Tutoring", icon: "📚", description: "Online teaching and educational services", popular: true },
      { id: 7, name: "Photography", icon: "📸", description: "Event photography, product shoots, and editing", popular: false },
      { id: 8, name: "Music & Audio", icon: "🎵", description: "Music production, voice-overs, and audio editing", popular: false }
    ];

    this.testimonials = [
      { id: 1, name: "Rahul Sharma", location: "Mumbai", category: "Music Teacher", quote: "Made ₹75,000 in 3 months teaching guitar online! SkillPay made it so easy to connect with students.", avatar: "👨‍🎵", earnings: "₹75,000" },
      { id: 2, name: "Priya Patel", location: "Delhi", category: "Graphic Designer", quote: "SkillPay connected me with amazing graphic design clients. My freelance career took off instantly!", avatar: "👩‍🎨", earnings: "₹1,20,000" },
      { id: 3, name: "Anjali Gupta", location: "Bangalore", category: "Cooking Instructor", quote: "My cooking tutorials now earn me ₹2,000 per week. Perfect for housewives wanting financial independence!", avatar: "👩‍🍳", earnings: "₹8,000/month" },
      { id: 4, name: "Dev Malhotra", location: "Pune", category: "Content Writer", quote: "Found consistent freelance writing work through SkillPay. The platform is a game-changer for writers!", avatar: "👨‍💼", earnings: "₹45,000" }
    ];

    this.userTypes = [
      { id: "student", title: "Student", description: "Earn while you learn. Turn your academic skills into income.", icon: "🎓", benefits: ["Flexible schedule", "Build portfolio", "Gain experience"] },
      { id: "housewife", title: "Housewife", description: "Achieve financial independence from home with your talents.", icon: "🏠", benefits: ["Work from home", "Flexible hours", "Financial freedom"] },
      { id: "professional", title: "Working Professional", description: "Monetize your expertise and create additional income streams.", icon: "💼", benefits: ["Extra income", "Network growth", "Skill development"] },
      { id: "business", title: "Small Business Owner", description: "Scale your services and reach more customers across India.", icon: "🏪", benefits: ["Expand reach", "More customers", "Higher revenue"] }
    ];

    this.popularSkills = [
      "Graphic Design", "Content Writing", "Video Editing", "Web Development",
      "Digital Marketing", "Teaching", "Photography", "Music Production",
      "Translation", "Data Entry", "Social Media", "Logo Design"
    ];

    this.init();
  }

  init() {
    this.showSplashScreen();
    this.setupEventListeners();
    this.populateContent();
    this.setupIntersectionObserver();
  }

  showSplashScreen() {
    const splashScreen = document.getElementById('splash-screen');
    const mainContent = document.getElementById('main-content');
    
    // Show splash screen
    splashScreen.classList.add('active');
    
    // Hide splash screen after 3 seconds and show main content
    setTimeout(() => {
      splashScreen.classList.remove('active');
      mainContent.classList.remove('hidden');
      
      // Trigger main content animation
      setTimeout(() => {
        mainContent.classList.add('visible');
      }, 100);
    }, 3000);
  }

  setupEventListeners() {
    // Navigation
    document.addEventListener('click', (e) => {
      if (e.target.matches('.nav-link[href^="#"]')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        this.smoothScrollTo(targetId);
      }
    });

    // Hero CTA buttons
    document.getElementById('start-freelancing')?.addEventListener('click', () => {
      this.startOnboarding('freelance');
    });

    document.getElementById('sell-skills')?.addEventListener('click', () => {
      this.startOnboarding('sell');
    });

    // Get Started and Join Now buttons
    document.querySelector('.btn-get-started')?.addEventListener('click', () => {
      this.startOnboarding('freelance');
    });

    document.getElementById('join-now')?.addEventListener('click', () => {
      this.startOnboarding('freelance');
    });

    // Testimonial slider
    document.getElementById('prev-testimonial')?.addEventListener('click', () => {
      this.prevTestimonial();
    });

    document.getElementById('next-testimonial')?.addEventListener('click', () => {
      this.nextTestimonial();
    });

    // Onboarding flow
    this.setupOnboardingListeners();

    // Mobile menu toggle
    document.querySelector('.nav-mobile-toggle')?.addEventListener('click', (e) => {
      const navLinks = document.querySelector('.nav-links');
      navLinks.classList.toggle('active');
    });

    // Auto-advance testimonials
    setInterval(() => {
      this.nextTestimonial();
    }, 5000);
  }

  setupOnboardingListeners() {
    // Step 1: Choice selection
    document.querySelectorAll('.choice-card').forEach(card => {
      card.addEventListener('click', () => {
        document.querySelectorAll('.choice-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        
        const choice = card.getAttribute('data-choice');
        this.userOnboardingData.userType = choice;
        
        setTimeout(() => {
          this.nextStep();
        }, 500);
      });
    });

    // Step 2: Skill input and continue
    document.getElementById('continue-step-2')?.addEventListener('click', () => {
      const skillInput = document.getElementById('skill-input');
      const skill = skillInput.value.trim();
      
      if (skill) {
        this.userOnboardingData.skill = skill;
        this.nextStep();
      } else {
        this.showError('Please enter your skill');
      }
    });

    // Popular skills selection
    document.addEventListener('click', (e) => {
      if (e.target.matches('.skill-tag')) {
        document.querySelectorAll('.skill-tag').forEach(tag => tag.classList.remove('selected'));
        e.target.classList.add('selected');
        
        const skill = e.target.textContent;
        document.getElementById('skill-input').value = skill;
        this.userOnboardingData.skill = skill;
      }
    });

    // Step 3: User type selection
    document.addEventListener('click', (e) => {
      if (e.target.closest('.user-type-card')) {
        const card = e.target.closest('.user-type-card');
        document.querySelectorAll('.user-type-card').forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        
        const userType = card.getAttribute('data-user-type');
        this.userOnboardingData.category = userType;
        
        setTimeout(() => {
          this.nextStep();
        }, 500);
      }
    });

    // Step 4: Registration form
    document.getElementById('registration-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const formData = {
        name: document.getElementById('full-name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        city: document.getElementById('city').value
      };
      
      if (this.validateForm(formData)) {
        this.userOnboardingData = { ...this.userOnboardingData, ...formData };
        this.saveUserData();
        this.nextStep();
      }
    });

    // Step 5: Go to dashboard
    document.getElementById('go-to-dashboard')?.addEventListener('click', () => {
      this.nextStep();
    });

    // Step 6: Back to home
    document.getElementById('back-to-home')?.addEventListener('click', () => {
      this.exitOnboarding();
    });

    // Back button
    document.getElementById('back-btn')?.addEventListener('click', () => {
      if (this.currentStep > 1) {
        this.prevStep();
      } else {
        this.exitOnboarding();
      }
    });
  }

  populateContent() {
    this.populateCategories();
    this.populateTestimonials();
    this.populatePopularSkills();
    this.populateUserTypes();
  }

  populateCategories() {
    const categoriesGrid = document.getElementById('categories-grid');
    if (!categoriesGrid) return;

    categoriesGrid.innerHTML = this.categories.map(category => `
      <div class="category-card" data-category="${category.id}">
        <span class="category-icon">${category.icon}</span>
        <h3 class="category-name">${category.name}</h3>
        <p class="category-description">${category.description}</p>
      </div>
    `).join('');
  }

  populateTestimonials() {
    const testimonialsTrack = document.getElementById('testimonials-track');
    if (!testimonialsTrack) return;

    testimonialsTrack.innerHTML = this.testimonials.map(testimonial => `
      <div class="testimonial-card">
        <div class="testimonial-earnings">${testimonial.earnings}</div>
        <blockquote class="testimonial-quote">"${testimonial.quote}"</blockquote>
        <div class="testimonial-author">
          <div class="testimonial-avatar">${testimonial.avatar}</div>
          <div class="testimonial-info">
            <h4>${testimonial.name}</h4>
            <div class="testimonial-category">${testimonial.category}</div>
            <div class="testimonial-location">${testimonial.location}</div>
          </div>
        </div>
      </div>
    `).join('');
  }

  populatePopularSkills() {
    const popularSkillsContainer = document.getElementById('popular-skills');
    if (!popularSkillsContainer) return;

    popularSkillsContainer.innerHTML = this.popularSkills.map(skill => `
      <span class="skill-tag">${skill}</span>
    `).join('');
  }

  populateUserTypes() {
    const userTypesGrid = document.getElementById('user-types-grid');
    if (!userTypesGrid) return;

    userTypesGrid.innerHTML = this.userTypes.map(type => `
      <div class="user-type-card" data-user-type="${type.id}">
        <div class="user-type-icon">${type.icon}</div>
        <h3 class="user-type-title">${type.title}</h3>
        <p class="user-type-description">${type.description}</p>
        <ul class="user-type-benefits">
          ${type.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
        </ul>
      </div>
    `).join('');
  }

  smoothScrollTo(targetId) {
    const element = document.getElementById(targetId);
    if (element) {
      const navbarHeight = document.querySelector('.navbar').offsetHeight;
      const elementPosition = element.offsetTop - navbarHeight;
      
      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth'
      });
    }
  }

  startOnboarding(type = 'freelance') {
    this.userOnboardingData.userType = type;
    this.currentStep = 1;
    
    const onboardingFlow = document.getElementById('onboarding-flow');
    const mainContent = document.getElementById('main-content');
    
    mainContent.classList.add('hidden');
    onboardingFlow.classList.remove('hidden');
    onboardingFlow.classList.add('visible');
    
    this.showStep(1);
    this.updateProgress();
  }

  exitOnboarding() {
    const onboardingFlow = document.getElementById('onboarding-flow');
    const mainContent = document.getElementById('main-content');
    
    onboardingFlow.classList.remove('visible');
    onboardingFlow.classList.add('hidden');
    mainContent.classList.remove('hidden');
    mainContent.classList.add('visible');
    
    this.currentStep = 1;
    this.userOnboardingData = {};
  }

  showStep(stepNumber) {
    document.querySelectorAll('.onboarding-step').forEach(step => {
      step.classList.remove('active');
    });
    
    const currentStepElement = document.getElementById(`step-${stepNumber}`);
    if (currentStepElement) {
      currentStepElement.classList.add('active');
    }
    
    this.currentStep = stepNumber;
    this.updateProgress();
  }

  nextStep() {
    if (this.currentStep < this.totalSteps) {
      this.showStep(this.currentStep + 1);
    }
  }

  prevStep() {
    if (this.currentStep > 1) {
      this.showStep(this.currentStep - 1);
    }
  }

  updateProgress() {
    const progressBar = document.getElementById('progress-bar');
    const progressText = document.getElementById('progress-text');
    
    if (progressBar && progressText) {
      const percentage = (this.currentStep / this.totalSteps) * 100;
      progressBar.style.width = `${percentage}%`;
      progressText.textContent = `Step ${this.currentStep} of ${this.totalSteps}`;
    }
  }

  validateForm(formData) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]{10}$/;
    
    if (!formData.name.trim()) {
      this.showError('Please enter your full name');
      return false;
    }
    
    if (!emailRegex.test(formData.email)) {
      this.showError('Please enter a valid email address');
      return false;
    }
    
    if (!phoneRegex.test(formData.phone.replace(/\D/g, ''))) {
      this.showError('Please enter a valid 10-digit phone number');
      return false;
    }
    
    if (!formData.city.trim()) {
      this.showError('Please enter your city');
      return false;
    }
    
    return true;
  }

  showError(message) {
    // Create a simple error notification
    const errorElement = document.createElement('div');
    errorElement.className = 'error-notification';
    errorElement.textContent = message;
    errorElement.style.cssText = `
      position: fixed;
      top: 20px;
      right: 20px;
      background: #ff1493;
      color: white;
      padding: 1rem 1.5rem;
      border-radius: 8px;
      font-weight: 600;
      z-index: 10000;
      animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(errorElement);
    
    setTimeout(() => {
      errorElement.remove();
    }, 3000);
  }

  saveUserData() {
    try {
      localStorage.setItem('skillpay_user_data', JSON.stringify(this.userOnboardingData));
    } catch (error) {
      console.log('LocalStorage not available, data will not persist');
    }
  }

  loadUserData() {
    try {
      const savedData = localStorage.getItem('skillpay_user_data');
      if (savedData) {
        this.userOnboardingData = JSON.parse(savedData);
      }
    } catch (error) {
      console.log('Could not load saved data');
    }
  }

  nextTestimonial() {
    const testimonialsTrack = document.getElementById('testimonials-track');
    if (!testimonialsTrack) return;
    
    this.currentTestimonial = (this.currentTestimonial + 1) % this.testimonials.length;
    const translateX = -this.currentTestimonial * 100;
    testimonialsTrack.style.transform = `translateX(${translateX}%)`;
  }

  prevTestimonial() {
    const testimonialsTrack = document.getElementById('testimonials-track');
    if (!testimonialsTrack) return;
    
    this.currentTestimonial = this.currentTestimonial === 0 
      ? this.testimonials.length - 1 
      : this.currentTestimonial - 1;
    const translateX = -this.currentTestimonial * 100;
    testimonialsTrack.style.transform = `translateX(${translateX}%)`;
  }

  setupIntersectionObserver() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '-10% 0px -10% 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    // Observe sections for animations
    document.querySelectorAll('.hero-section, .categories-section, .how-it-works-section, .testimonials-section, .final-cta-section').forEach(section => {
      observer.observe(section);
    });

    // Observe category cards
    document.querySelectorAll('.category-card').forEach(card => {
      observer.observe(card);
    });

    // Observe step items
    document.querySelectorAll('.step-item').forEach(item => {
      observer.observe(item);
    });
  }

  // Add some interactive effects
  addInteractiveEffects() {
    // Category card hover effects
    document.addEventListener('mouseenter', (e) => {
      if (e.target.matches('.category-card')) {
        this.animateCardHover(e.target, true);
      }
    }, true);

    document.addEventListener('mouseleave', (e) => {
      if (e.target.matches('.category-card')) {
        this.animateCardHover(e.target, false);
      }
    }, true);

    // Button hover effects
    document.addEventListener('mouseenter', (e) => {
      if (e.target.matches('.btn')) {
        e.target.style.transform = 'translateY(-2px) scale(1.02)';
      }
    }, true);

    document.addEventListener('mouseleave', (e) => {
      if (e.target.matches('.btn')) {
        e.target.style.transform = 'translateY(0) scale(1)';
      }
    }, true);
  }

  animateCardHover(card, isHover) {
    if (isHover) {
      card.style.transform = 'translateY(-10px) scale(1.05)';
      card.style.boxShadow = '0 0 30px rgba(255, 20, 147, 0.3)';
    } else {
      card.style.transform = 'translateY(0) scale(1)';
      card.style.boxShadow = '';
    }
  }

  // Keyboard navigation support
  setupKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
      // If onboarding is active
      if (!document.getElementById('onboarding-flow').classList.contains('hidden')) {
        switch (e.key) {
          case 'Escape':
            this.exitOnboarding();
            break;
          case 'ArrowRight':
            if (this.currentStep < this.totalSteps) {
              this.nextStep();
            }
            break;
          case 'ArrowLeft':
            if (this.currentStep > 1) {
              this.prevStep();
            }
            break;
        }
      }
    });
  }

  // Add some loading animations
  showLoadingState(element) {
    element.style.opacity = '0.6';
    element.style.pointerEvents = 'none';
  }

  hideLoadingState(element) {
    element.style.opacity = '1';
    element.style.pointerEvents = 'auto';
  }

  // Simulate API calls with loading states
  async simulateAPICall(duration = 1000) {
    return new Promise(resolve => {
      setTimeout(resolve, duration);
    });
  }

  // Add success animations
  showSuccessAnimation() {
    const successIcon = document.querySelector('.success-icon');
    if (successIcon) {
      successIcon.style.animation = 'bounce 2s infinite';
    }
  }

  // Mobile-specific enhancements
  setupMobileEnhancements() {
    // Touch gestures for testimonial slider
    let startX = 0;
    let startY = 0;
    const testimonialSlider = document.querySelector('.testimonials-slider');
    
    if (testimonialSlider) {
      testimonialSlider.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
      });

      testimonialSlider.addEventListener('touchend', (e) => {
        const endX = e.changedTouches[0].clientX;
        const endY = e.changedTouches[0].clientY;
        const diffX = startX - endX;
        const diffY = startY - endY;

        // Horizontal swipe
        if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
          if (diffX > 0) {
            this.nextTestimonial();
          } else {
            this.prevTestimonial();
          }
        }
      });
    }
  }

  // Analytics and tracking (mock)
  trackEvent(eventName, data = {}) {
    console.log(`SkillPay Event: ${eventName}`, data);
    // In a real app, this would send data to analytics service
  }

  // Initialize everything
  start() {
    this.addInteractiveEffects();
    this.setupKeyboardNavigation();
    this.setupMobileEnhancements();
    this.loadUserData();
    
    // Track page load
    this.trackEvent('page_load', { 
      timestamp: new Date().toISOString(),
      userAgent: navigator.userAgent 
    });
  }
}

// Create custom styles for animations
const style = document.createElement('style');
style.textContent = `
  @keyframes slideIn {
    from { transform: translateX(100%); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }

  .animate-in {
    animation: fadeInUp 0.8s ease forwards;
  }

  .category-card:nth-child(odd) {
    animation-delay: 0.1s;
  }

  .category-card:nth-child(even) {
    animation-delay: 0.2s;
  }

  .step-item:nth-child(1) { animation-delay: 0.1s; }
  .step-item:nth-child(3) { animation-delay: 0.2s; }
  .step-item:nth-child(5) { animation-delay: 0.3s; }

  .error-notification {
    animation: slideIn 0.3s ease;
  }

  @media (max-width: 768px) {
    .nav-links.active {
      display: flex !important;
      position: absolute;
      top: 100%;
      left: 0;
      right: 0;
      background: rgba(26, 26, 26, 0.95);
      backdrop-filter: blur(20px);
      flex-direction: column;
      padding: 1rem;
      border-radius: 0 0 12px 12px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-top: none;
    }

    .nav-links.active .nav-link {
      padding: 0.75rem 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }

    .nav-links.active .nav-link:last-child {
      border-bottom: none;
    }
  }

  /* Enhanced mobile responsiveness */
  @media (max-width: 480px) {
    .floating-card {
      font-size: 0.8rem;
      padding: 0.5rem 0.75rem;
    }

    .hero-stats {
      flex-direction: column;
      gap: 1rem;
    }

    .success-stats {
      flex-direction: column;
      gap: 1rem;
    }

    .choice-cards,
    .user-types-grid {
      gap: 1rem;
    }

    .testimonials-slider {
      margin: 0 -1rem;
    }

    .testimonial-card {
      padding: 1.5rem 1rem;
    }
  }
`;
document.head.appendChild(style);

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  const app = new SkillPayApp();
  app.start();
  
  // Add some easter eggs
  console.log(`
    🚀 SkillPay - Turn Your Skills Into Income
    ✨ Built with passion for India's freelancers
    💎 Premium design meets functionality
    
    Welcome to the future of freelancing in India!
  `);
});

// Service Worker registration for future PWA capabilities
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // Service worker would be registered here for offline capabilities
    console.log('SkillPay: Ready for PWA enhancement');
  });
}

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
  module.exports = SkillPayApp;
}