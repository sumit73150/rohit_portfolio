// Theme Management
// Initialize EmailJS
emailjs.init("YG0F8y0k9Byjf945h");
const themeToggleBtn = document.getElementById('theme-toggle');
const themeToggleDarkIcon = document.getElementById('theme-toggle-dark-icon');
const themeToggleLightIcon = document.getElementById('theme-toggle-light-icon');

// Set theme based on localStorage or system preferences
if (
  localStorage.getItem('color-theme') === 'dark' ||
  (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)
) {
  document.documentElement.classList.add('dark');
  themeToggleLightIcon.classList.remove('hidden');
  themeToggleDarkIcon.classList.add('hidden');
} else {
  document.documentElement.classList.remove('dark');
  themeToggleLightIcon.classList.add('hidden');
  themeToggleDarkIcon.classList.remove('hidden');
}

themeToggleBtn.addEventListener('click', () => {
  // Toggle icons
  themeToggleDarkIcon.classList.toggle('hidden');
  themeToggleLightIcon.classList.toggle('hidden');

  // Toggle theme
  if (document.documentElement.classList.contains('dark')) {
    document.documentElement.classList.remove('dark');
    localStorage.setItem('color-theme', 'light');
  } else {
    document.documentElement.classList.add('dark');
    localStorage.setItem('color-theme', 'dark');
  }
});

// Mobile Navigation Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuLinks = mobileMenu.querySelectorAll('a');

mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
  mobileMenu.classList.toggle('flex');
});

// Close mobile menu on clicking any navigation link
mobileMenuLinks.forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    mobileMenu.classList.remove('flex');
  });
});

// Typing Text Effect for Hero Section
const typingTextElement = document.getElementById('typing-text');
const words = ['Civil Design Professional', 'AutoCAD Drafter', 'MS Excel Specialist', 'Data Management Specialist'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeDelay = 100;

function typeEffect() {
  const currentWord = words[wordIndex];
  
  if (isDeleting) {
    typingTextElement.textContent = currentWord.substring(0, charIndex - 1);
    charIndex--;
    typeDelay = 50; // Deleting is faster
  } else {
    typingTextElement.textContent = currentWord.substring(0, charIndex + 1);
    charIndex++;
    typeDelay = 120; // Typing speed
  }

  if (!isDeleting && charIndex === currentWord.length) {
    isDeleting = true;
    typeDelay = 2000; // Pause at full word
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
    typeDelay = 500; // Pause before typing next word
  }

  setTimeout(typeEffect, typeDelay);
}

// Start typing effect if element exists
if (typingTextElement) {
  setTimeout(typeEffect, 1000);
}

// Scroll Reveal Animations using Intersection Observer
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.remove('opacity-0', 'translate-y-8', 'scale-95');
      entry.target.classList.add('opacity-100', 'translate-y-0', 'scale-100');
      // Unobserve to keep element visible once animated
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
});

revealElements.forEach(element => {
  revealObserver.observe(element);
});

// EmailJS & Contact Form Logic
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
const submitBtn = contactForm.querySelector('button[type="submit"]');
const submitText = document.getElementById('submit-text');
const submitSpinner = document.getElementById('submit-spinner');

contactForm.addEventListener('submit', function (e) {
  e.preventDefault();

  // Show loading state
  submitBtn.disabled = true;
  submitText.textContent = 'Sending Message...';
  submitSpinner.classList.remove('hidden');
  
  // Set up values for EmailJS
  const serviceID = 'service_q041bcp'; // User replaces this
  const templateID = 'template_jjdhank'; // User replaces this
  const publicKey = 'YG0F8y0k9Byjf945h'; // User replaces this

  // Check if credentials are still placeholder
  if (publicKey.startsWith('YOUR_') || serviceID.startsWith('YOUR_')) {
    // Form Simulation (Out-of-the-box demo mode)
    setTimeout(() => {
      // Restore button state
      submitBtn.disabled = false;
      submitText.textContent = 'Send Message';
      submitSpinner.classList.add('hidden');

      // Show professional Success Feedback
      formStatus.classList.remove('hidden', 'text-red-500', 'bg-red-50', 'dark:bg-red-950/20');
      formStatus.classList.add('text-emerald-500', 'bg-emerald-50', 'dark:bg-emerald-950/20');
      formStatus.innerHTML = `
        <div class="flex items-center gap-2">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          <span><strong>Success!</strong> (Demo Mode) Thank you for your message. I'll get back to you shortly.</span>
        </div>
      `;
      
      console.warn("EmailJS is currently running in Demo Mode. Please replace placeholders in app.js with actual EmailJS keys to send real emails.");
      contactForm.reset();
      
      // Auto-hide success message after 5 seconds
      setTimeout(() => {
        formStatus.classList.add('hidden');
      }, 5000);
    }, 1500);
    return;
  }

  // Real EmailJS Send
// Real EmailJS Send
emailjs.sendForm(
    serviceID,
    templateID,
    this,
    publicKey
)
    .then(() => {
      submitBtn.disabled = false;
      submitText.textContent = 'Send Message';
      submitSpinner.classList.add('hidden');

      formStatus.classList.remove('hidden', 'text-red-500', 'bg-red-50', 'dark:bg-red-950/20');
      formStatus.classList.add('text-emerald-500', 'bg-emerald-50', 'dark:bg-emerald-950/20');
      formStatus.innerHTML = `
        <div class="flex items-center gap-2">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          <span><strong>Message Sent!</strong> Thank you for reaching out. I will respond to your email shortly.</span>
        </div>
      `;
      contactForm.reset();
      
      setTimeout(() => {
        formStatus.classList.add('hidden');
      }, 6000);
    })
    .catch((error) => {
      submitBtn.disabled = false;
      submitText.textContent = 'Send Message';
      submitSpinner.classList.add('hidden');

      formStatus.classList.remove('hidden', 'text-emerald-500', 'bg-emerald-50', 'dark:bg-emerald-950/20');
      formStatus.classList.add('text-red-500', 'bg-red-50', 'dark:bg-red-950/20');
      formStatus.innerHTML = `
        <div class="flex items-center gap-2">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
          <span><strong>Failed to send.</strong> Error: ${error.text || error}. Please email rv4431481@gmail.com directly.</span>
        </div>
      `;
    });
});

// Resume Download/Print Handler
const downloadResumeBtn = document.getElementById('download-resume-btn');
if (downloadResumeBtn) {
  downloadResumeBtn.addEventListener('click', () => {
    window.print();
  });
}
