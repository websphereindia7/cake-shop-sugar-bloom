document.addEventListener('DOMContentLoaded', () => {
  const navlist = document.getElementById('navlist');
  const hamburger = document.getElementById('hamburger');

  // ---- Mobile Menu ----
  hamburger.addEventListener('click', () => {
    navlist.classList.toggle('navlist-active');
  });

  // ---- Product Tabs Filter ----
  const tabs = document.querySelectorAll('.tab');
  const cards = document.querySelectorAll('.card[data-type="item"]');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      // Remove active class from all tabs
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const category = tab.dataset.category;

      cards.forEach((card) => {
        const cardCategory = card.dataset.category;
        if (category === 'all' || cardCategory === category) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Set "All" tab active by default
  const defaultTab = document.querySelector('.tab[data-category="all"]');
  if (defaultTab) defaultTab.classList.add('active');

  // ✅ ---- Scroll to Top Button ---- (ADD THIS PART INSIDE DOMContentLoaded)
  const scrollTopBtn = document.getElementById('scrollTopBtn');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('show');
    } else {
      scrollTopBtn.classList.remove('show');
    }
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  });
});

// ---- Navbar Glass Scroll Effect ----
window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});

// ---- Scroll Spy for Active Navbar Links ----
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navlinks');

window.addEventListener('scroll', () => {
  let scrollY = window.scrollY + 150; // offset for header height

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
});
