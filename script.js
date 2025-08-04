// Looping Typing Animation
const typingElement = document.querySelector('.typing');
const text = "King'ori";
let index = 0;
let isDeleting = false;

function type() {
  const currentText = text.slice(0, index);
  typingElement.textContent = currentText;

  if (!isDeleting && index < text.length) {
    index++;
    setTimeout(type, 150);
  } else if (isDeleting && index > 0) {
    index--;
    setTimeout(type, 100);
  } else if (index === text.length) {
    isDeleting = true;
    setTimeout(type, 1000); // Pause before deleting
  } else if (index === 0) {
    isDeleting = false;
    setTimeout(type, 500); // Pause before restarting
  }
}
setTimeout(type, 500);

// Particles Animation
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particlesArray = [];
const numberOfParticles = 50;

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 5 + 1;
    this.speedX = Math.random() * 1 - 0.5;
    this.speedY = Math.random() * 1 - 0.5;
  }
  update() {
    this.x += this.speedX;
    this.y += this.speedY;
    if (this.size > 0.2) this.size -= 0.1;
  }
  draw() {
    ctx.fillStyle = 'rgba(0, 255, 136, 0.8)';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function initParticles() {
  for (let i = 0; i < numberOfParticles; i++) {
    particlesArray.push(new Particle());
  }
}

function handleParticles() {
  for (let i = 0; i < particlesArray.length; i++) {
    particlesArray[i].update();
    particlesArray[i].draw();
    if (particlesArray[i].size <= 0.2) {
      particlesArray.splice(i, 1);
      i--;
      particlesArray.push(new Particle());
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  handleParticles();
  requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Form submission feedback (optional, Formspree handles submission)
document.getElementById('contactForm').addEventListener('submit', function(e) {
  console.log('Form submitted to Formspree');
});