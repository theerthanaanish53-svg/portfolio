// Small, beginner-friendly interactions for the portfolio.
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const themeToggle = document.getElementById("themeToggle");
  const backToTop = document.getElementById("backToTop");

  // Mobile navigation: open/close and close after choosing a section.
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });
  navItems.forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));

  // Typing effect for the short role line.
  const typedRole = document.getElementById("typedRole");
  const roles = ["BCA student", "curious learner", "future problem-solver"];
  let roleIndex = 0, letterIndex = 0, deleting = false;
  function typeRole() {
    const current = roles[roleIndex];
    typedRole.textContent = current.substring(0, letterIndex);
    if (!deleting && letterIndex < current.length) {
      letterIndex++;
      setTimeout(typeRole, 95);
    } else if (deleting && letterIndex > 0) {
      letterIndex--;
      setTimeout(typeRole, 45);
    } else {
      deleting = !deleting;
      if (!deleting) roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeRole, deleting ? 1200 : 250);
    }
  }
  typeRole();

  // Reveal elements when they enter the screen.
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(item => revealObserver.observe(item));

  // Highlight the navigation item for the section currently in view.
  const sections = document.querySelectorAll("main section[id]");
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(link => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach(section => sectionObserver.observe(section));

  // Theme switch. The choice is remembered in this browser.
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "light") document.body.classList.add("light-theme");
  updateThemeButton();
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    localStorage.setItem("portfolio-theme", document.body.classList.contains("light-theme") ? "light" : "dark");
    updateThemeButton();
  });
  function updateThemeButton() {
    const light = document.body.classList.contains("light-theme");
    themeToggle.textContent = light ? "☾" : "☼";
    themeToggle.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
  }

  // Back-to-top button appears after scrolling.
  window.addEventListener("scroll", () => {
    backToTop.classList.toggle("visible", window.scrollY > 500);
  });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Certificate preview modal. Add a real image path in data-image to show it.
  const modal = document.getElementById("certificateModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalDetails = document.getElementById("modalDetails");
  const modalImage = document.getElementById("modalImage");
  document.querySelectorAll(".certificate-preview").forEach(button => {
    button.addEventListener("click", () => {
      modalTitle.textContent = button.dataset.title;
      modalDetails.textContent = button.dataset.details;
      const imagePath = button.dataset.image;
      if (imagePath) {
        modalImage.src = imagePath;
        modalImage.hidden = false;
      } else {
        modalImage.hidden = true;
        modalImage.removeAttribute("src");
      }
      modal.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });
  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }
  modal.querySelectorAll("[data-close-modal]").forEach(item => item.addEventListener("click", closeModal));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !modal.hidden) closeModal();
  });

  // Contact form validation only. No message is sent because there is no backend.
  const contactForm = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const name = contactForm.elements.name.value.trim();
    const email = contactForm.elements.email.value.trim();
    const subject = contactForm.elements.subject.value.trim();
    const message = contactForm.elements.message.value.trim();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !email || !subject || !message) {
      showFormMessage("Please complete every field before continuing.", "error");
    } else if (!validEmail) {
      showFormMessage("Please enter a valid email address.", "error");
    } else {
      showFormMessage("Looks good! This demo does not send messages. Add a backend or form service to enable sending.", "success");
    }
  });
  function showFormMessage(message, type) {
    formNote.textContent = message;
    formNote.className = `form-note ${type}`;
  }

  // Replace placeholder links with real URLs before publishing.
  document.querySelectorAll(".placeholder-link").forEach(link => {
    link.addEventListener("click", event => {
      if (link.getAttribute("href") === "#") {
        event.preventDefault();
        alert("Replace this sample link with your real profile, repository, or project URL.");
      }
    });
  });

  document.getElementById("year").textContent = new Date().getFullYear();
});
