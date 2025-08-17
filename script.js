// assets/script.js
// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    const expanded = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', String(!expanded));
    navMenu.classList.toggle('open');
  });
}

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Email validation helper
const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email).toLowerCase());
};

// CONTACT FORM VALIDATION
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const subject = document.getElementById('subject');
    const message = document.getElementById('message');

    let valid = true;

    const setError = (input, msg) => {
      const small = input.parentElement.querySelector('.error');
      small.textContent = msg;
      input.style.borderColor = '#ff6b6b';
    };
    const clearError = (input) => {
      const small = input.parentElement.querySelector('.error');
      small.textContent = '';
      input.style.borderColor = 'rgba(255,255,255,.08)';
    };

    // Name
    if (!name.value.trim()) { setError(name, 'Name is required'); valid = false; } else clearError(name);

    // Email
    if (!email.value.trim()) { setError(email, 'Email is required'); valid = false; }
    else if (!isValidEmail(email.value)) { setError(email, 'Please enter a valid email'); valid = false; }
    else clearError(email);

    // Subject
    if (!subject.value.trim()) { setError(subject, 'Subject is required'); valid = false; } else clearError(subject);

    // Message
    if (!message.value.trim()) { setError(message, 'Message is required'); valid = false; } else clearError(message);

    if (valid) {
      // Simulate success
      alert('Thank you! Your message has been sent.');
      contactForm.reset();
    }
  });
}

// LOGIN VALIDATION
const loginForm = document.getElementById('loginForm');
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail');
    const password = document.getElementById('loginPassword');

    let valid = true;
    const setError = (input, msg) => {
      const small = input.parentElement.querySelector('.error');
      small.textContent = msg;
      input.style.borderColor = '#ff6b6b';
    };
    const clearError = (input) => {
      const small = input.parentElement.querySelector('.error');
      small.textContent = '';
      input.style.borderColor = 'rgba(255,255,255,.08)';
    };

    if (!email.value.trim()) { setError(email, 'Email is required'); valid = false; }
    else if (!isValidEmail(email.value)) { setError(email, 'Please enter a valid email'); valid = false; }
    else clearError(email);

    if (!password.value.trim()) { setError(password, 'Password cannot be empty'); valid = false; }
    else clearError(password);

    if (valid) {
      alert('Logged in successfully (demo).');
      loginForm.reset();
      window.location.href = 'index.html';
    }
  });
}

// SIGNUP VALIDATION
const signupForm = document.getElementById('signupForm');
if (signupForm) {
  signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const fullName = document.getElementById('fullName');
    const email = document.getElementById('signupEmail');
    const password = document.getElementById('signupPassword');
    const confirmPassword = document.getElementById('confirmPassword');

    let valid = true;
    const setError = (input, msg) => {
      const small = input.parentElement.querySelector('.error');
      small.textContent = msg;
      input.style.borderColor = '#ff6b6b';
    };
    const clearError = (input) => {
      const small = input.parentElement.querySelector('.error');
      small.textContent = '';
      input.style.borderColor = 'rgba(255,255,255,.08)';
    };

    if (!fullName.value.trim()) { setError(fullName, 'Full name is required'); valid = false; } else clearError(fullName);

    if (!email.value.trim()) { setError(email, 'Email is required'); valid = false; }
    else if (!isValidEmail(email.value)) { setError(email, 'Please enter a valid email'); valid = false; }
    else clearError(email);

    if (!password.value.trim()) { setError(password, 'Password is required'); valid = false; }
    else if (password.value.length < 6) { setError(password, 'At least 6 characters'); valid = false; }
    else clearError(password);

    if (!confirmPassword.value.trim()) { setError(confirmPassword, 'Confirm your password'); valid = false; }
    else if (password.value !== confirmPassword.value) { setError(confirmPassword, 'Passwords do not match'); valid = false; }
    else clearError(confirmPassword);

    if (valid) {
      alert('Signup successful (demo).');
      signupForm.reset();
      window.location.href = 'login.html';
    }
  });
}
