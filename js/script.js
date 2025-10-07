//Light theme 
const toggleBtn = document.getElementById('theme-toggle');
const icon = toggleBtn.querySelector('span');
const iframe = document.querySelector('.blog-iframe');

toggleBtn.addEventListener('click', () => {
  const isLight = document.body.classList.toggle('light-mode');
  icon.textContent = isLight ? 'light_mode' : 'dark_mode';

  // Sync theme with iframe (if same domain)
  if (iframe && iframe.contentWindow) {
    iframe.contentWindow.postMessage({ action: 'setTheme', theme: isLight ? 'light' : 'dark' }, '*');
  }
});

// Scroll Progress Indicator
const scrollIndicator = document.querySelector(".scroll-indicator");

        window.addEventListener("scroll", () => {
            let scrollTop = window.scrollY;
            let scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
            let position = (scrollTop / scrollHeight) * (window.innerHeight - 50); // Adjust height
            scrollIndicator.style.top = `${position}px`;
        });

// Smooth Scroll to Section
function scrollToSection(targetId) {
  const target = document.getElementById(targetId);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}

// Quote Modal Logic
  const openBtn = document.getElementById("quote-btn");
  const modal = document.getElementById("quote-modal");
  const closeBtn = document.getElementById("close-modal");

  openBtn.addEventListener("click", () => {
    modal.classList.remove("hidden");
  });

  closeBtn.addEventListener("click", () => {
    modal.classList.add("hidden");
  });

  modal.addEventListener("click", (e) => {
    if (e.target.id === "quote-modal") {
      modal.classList.add("hidden");
    }
  });
  
  // Scroll to top 
  const scrollUpBtn = document.getElementById("scroll-up-indicator");

window.addEventListener("scroll", () => {
  const scrollThreshold = document.documentElement.scrollHeight * 0.8 - window.innerHeight;
  
  if (window.scrollY > scrollThreshold) {
    scrollUpBtn.classList.add("show");
  } else {
    scrollUpBtn.classList.remove("show");
  }
});

scrollUpBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
    
    
        // Testimonial slider 
        const testimonials = [
  {
    text: `"Reliable, fast installation, and top-notch service."`,
    author: "- Engr. Yusuf, Port Harcourt"
  },
  {
    text: `"Best solar investment I’ve made in years."`,
    author: "- Mr. Chinedu, Abuja"
  },
  {
    text: `"No stress. Just sun and power!"`,
    author: "- Blessing I., Enugu"
  },
  {
    text: `"Great support. Great product. I highly recommend them."`,
    author: "- Fatima K., Kaduna"
  }
];

const card = document.getElementById("testimonial");
const textEl = card.querySelector(".testimonial-text");
const authorEl = card.querySelector(".testimonial-author");

let idx = 0;

function updateTestimonial() {
  card.classList.add("fade-out");

  setTimeout(() => {
    textEl.textContent = testimonials[idx].text;
    authorEl.textContent = testimonials[idx].author;
    card.classList.remove("fade-out");

    idx = (idx + 1) % testimonials.length;
  }, 500);
}

setInterval(updateTestimonial, 6000);
    
    
    // Iframe height receiver 
  window.addEventListener("message", function (event) {
    if (event.data.iframeHeight) {
      const iframe = document.querySelector(".blog-iframe");
      iframe.style.height = event.data.iframeHeight + "px";
    }
  });
  
  // Side bar 
  function toggleSidebar() {
    document.getElementById("sidebar").classList.toggle("active");
    document.getElementById("overlay").classList.toggle("active");
  }
  
  // Served JS
  document.addEventListener('DOMContentLoaded', () => {
  const counters = document.querySelectorAll('.counter');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = +counter.getAttribute('data-target');
        const speed = 700; // adjust speed if needed

        const updateCount = () => {
          const count = +counter.innerText.replace('+', ''); // strip plus sign if any
          const increment = Math.ceil(target / speed);

          if (count < target) {
            counter.innerText = `${count + increment}+`;
            setTimeout(updateCount, 30); // adjust speed here
          } else {
            counter.innerText = `${target}+`;
          }
        };

        updateCount();
        observer.unobserve(counter); // stop observing once animated
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => observer.observe(counter));
});