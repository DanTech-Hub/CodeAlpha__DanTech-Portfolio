// ======== INIT AOS ========
// Initialize after DOM is ready. Set `once: false` so animations can run again
// and `mirror: true` to allow animating when scrolling past elements in both
// directions.
document.addEventListener('DOMContentLoaded', function () {
  if (window.AOS) {
    AOS.init({ duration: 700, once: false, mirror: true, easing: 'ease-out-cubic' });
  }
});

// ======== GSAP subtle entrance ======== 
gsap.from(".avatar-card", { scale: 0.98, opacity: 0, duration: 1, delay: 0.12, ease: "power3.out" });

// ======== NAV TOGGLE ========
const navToggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('primary-nav');
navToggle?.addEventListener('click', () => {
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!expanded));
  nav.classList.toggle('open');
  // toggle burger animation
  navToggle.classList.toggle('open');
});

// close nav on link click
document.querySelectorAll('#primary-nav a').forEach(a => {
  a.addEventListener('click', () => {
    nav.classList.remove('open');
    navToggle?.setAttribute('aria-expanded','false');
  });
});

// ======== SCROLL BEHAVIOR & ACTIVE DOTS ========
const sections = document.querySelectorAll('main section[id]');
const dots = document.querySelectorAll('.shortcut-dots .dot');

function setActiveDot() {
  let idx = 0;
  sections.forEach((sec, i) => {
    const rect = sec.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.45 && rect.bottom >= 120) idx = i;
  });
  dots.forEach((d,i)=> d.classList.toggle('active', i === idx));
}
setActiveDot();
window.addEventListener('scroll', setActiveDot);

// smooth scroll for all in-page links
document.querySelectorAll('a[href^="#"]').forEach(link=>{
  link.addEventListener('click', (e)=>{
    const id = link.getAttribute('href');
    if (!id || id === '#') return;
    const el = document.querySelector(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start'});
    }
  });
});

// ======== YEAR ========
document.getElementById('year').textContent = new Date().getFullYear();

// ======== Contact form (EmailJS) ========
const contactForm = document.getElementById('contact-form');
const feedback = document.getElementById('form-feedback');
const popup = document.getElementById('success-popup');
const resetBtn = document.getElementById('reset-btn');

function showPopup(msg='Sent') {
  popup.textContent = msg;
  popup.style.opacity = '1';
  popup.style.transform = 'translate(-50%,-50%) scale(1)';
  popup.setAttribute('aria-hidden','false');
  setTimeout(()=> {
    popup.style.opacity = '0';
    popup.style.transform = 'translate(-50%,-50%) scale(0.95)';
    popup.setAttribute('aria-hidden','true');
  }, 2200);
}

if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    feedback.textContent = '';

    const name = document.getElementById('cf-name').value.trim();
    const email = document.getElementById('cf-email').value.trim();
    const message = document.getElementById('cf-message').value.trim();

    if (!name || !email || !message) {
      feedback.textContent = 'Please fill all fields.';
      return;
    }

    // basic email regex
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      feedback.textContent = 'Enter a valid email.';
      return;
    }

    // **SEND via EmailJS**
    // Replace 'your_service_id' and 'your_template_id' with your EmailJS IDs.
    const serviceID = 'dantechhub77@gmail.com';
    const templateID = 'template_zge7f6b';

    // Template params match your EmailJS template variables
    const templateParams = {
      from_name: name,
      from_email: email,
      message: message,
      subject: `New message from ${name} -- DanTech Portfolio`
    };

    try {
      feedback.textContent = 'Sending...';
      await emailjs.send(serviceID, templateID, templateParams);
      feedback.textContent = 'Message sent! Thanks.';
      showPopup('Message sent ✅');
      contactForm.reset();
    } catch (err) {
      console.error('EmailJS error:', err);
      feedback.textContent = 'Could not send -- try again later.';
    }
  });
}

resetBtn?.addEventListener('click', () => {
  contactForm.reset();
  feedback.textContent = '';
});

// ======== Small enhancements ========
// animate project cards on hover
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('mouseenter', () => gsap.to(card, { y: -6, duration: 0.25, ease: 'power2.out' }));
  card.addEventListener('mouseleave', () => gsap.to(card, { y: 0, duration: 0.3, ease: 'power2.out' }));
});

// Initialize EmailJS
(function() {
    emailjs.init("kVN6l8ibLj3T-wipn"); // Replace with your Public Key
})();

document.getElementById("contact-form").addEventListener("submit", function(e) {
    e.preventDefault();

    emailjs.sendForm("dantechhub77@gmail.com", "template_zge7f6b", this)
    .then(function(response) {
        alert("✅ Message sent successfully!");
        document.getElementById("contact-form").reset();
    }, function(error) {
        alert("❌ Failed to send message. Please try again.");
        console.log("FAILED...", error);
    });
});
