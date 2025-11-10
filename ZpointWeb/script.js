// script.js
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active'); // for X animation
  navLinks.classList.toggle('active');  // for menu dropdown
});


// Theme toggle logic
const themeButton = document.getElementById('theme-toggle');
let themeIndex = 0; // 0 = default, 1 = light, 2 = dark

themeButton.addEventListener('click', () => {
  document.body.classList.remove('☀', '🌑︎');
  
  themeIndex = (themeIndex + 1) % 3; // cycles through 0,1,2
  
  if (themeIndex === 1) {
    document.body.classList.add('☀');
    themeButton.textContent = "🌑︎";
  } else if (themeIndex === 2) {
    document.body.classList.add('🌑︎');
    themeButton.textContent = "🌗︎ ";
  } else {
    themeButton.textContent = "☀";
  }
});
