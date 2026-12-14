// =======================================
// 1. MOBILE NAVIGATION
// =======================================

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

if (menuBtn && navbar) {

  menuBtn.addEventListener("click", () => {

    const isOpen = navbar.classList.toggle("open");

    menuBtn.setAttribute("aria-expanded", String(isOpen));
    menuBtn.textContent = isOpen ? "✕" : "☰";

  });

  navbar.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

      navbar.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.textContent = "☰";

    });

  });

}


// =======================================
// 2. TYPING ANIMATION
// =======================================

const typing = document.getElementById("typing");

if (typing) {

  const words = [
    "Software Engineer",
    "Web Developer",
    "Frontend Developer",
    "Creative Developer"
  ];

  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeEffect() {

    const word = words[wordIndex];

    typing.textContent = word.substring(0, charIndex);

    if (!deleting && charIndex < word.length) {

      charIndex++;
      setTimeout(typeEffect, 95);

    }

    else if (deleting && charIndex > 0) {

      charIndex--;
      setTimeout(typeEffect, 48);

    }

    else {

      deleting = !deleting;

      if (!deleting) {
        wordIndex = (wordIndex + 1) % words.length;
      }

      setTimeout(typeEffect, deleting ? 1000 : 350);

    }

  }

  typeEffect();

}


// =======================================
// 3. 3D PHOTO TILT EFFECT
// =======================================

const avatar = document.getElementById("avatar");
const avatarArea = document.getElementById("avatarArea");

if (
  avatar &&
  avatarArea &&
  window.matchMedia("(pointer:fine)").matches
) {

  avatarArea.addEventListener("mousemove", event => {

    const rect = avatarArea.getBoundingClientRect();

    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    const rotateY = x / 22;
    const rotateX = -y / 22;

    avatar.style.animation = "none";

    avatar.style.transform =
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;

  });


  avatarArea.addEventListener("mouseleave", () => {

    avatar.style.transform = "";
    avatar.style.animation = "";

  });

}


// =======================================
// 4. SCROLL REVEAL ANIMATION
// =======================================

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("visible");

        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => {

    observer.observe(element);

  });

} else {

  revealElements.forEach(element => {

    element.classList.add("visible");

  });

}


// =======================================
// 5. COPY EMAIL FUNCTION
// =======================================

const copyButton = document.getElementById("copyEmail");
const message = document.getElementById("message");

const email = "abhishek212405pal@gmail.com";

if (copyButton && message) {

  copyButton.addEventListener("click", async () => {

    try {

      await navigator.clipboard.writeText(email);

      message.textContent = "Email copied successfully! ✓";

    }

    catch (error) {

      message.textContent = "Copy this email: " + email;

    }

  });

}


// =======================================
// 6. PARTICLE BACKGROUND ANIMATION
// =======================================

const canvas = document.getElementById("particles");

if (canvas) {

  const ctx = canvas.getContext("2d");

  let particles = [];
  let animationFrame;

  function resizeCanvas() {

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(
      75,
      Math.floor(window.innerWidth / 16)
    );

    particles = Array.from({ length: count }, () => ({

      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,

      size: Math.random() * 1.5 + 0.5,

      speed: Math.random() * 0.4 + 0.1,

      alpha: Math.random() * 0.5 + 0.2

    }));

  }


  function animateParticles() {

    ctx.clearRect(
      0,
      0,
      window.innerWidth,
      window.innerHeight
    );

    particles.forEach(p => {

      p.y -= p.speed;

      if (p.y < -5) {

        p.y = window.innerHeight + 5;

        p.x = Math.random() * window.innerWidth;

      }

      ctx.beginPath();

      ctx.arc(
        p.x,
        p.y,
        p.size,
        0,
        Math.PI * 2
      );

      ctx.fillStyle =
        `rgba(130,150,255,${p.alpha})`;

      ctx.fill();

    });

    animationFrame = requestAnimationFrame(animateParticles);

  }


  resizeCanvas();
  animateParticles();

  window.addEventListener("resize", resizeCanvas);


  document.addEventListener("visibilitychange", () => {

    if (document.hidden) {

      cancelAnimationFrame(animationFrame);

    } else {

      animateParticles();

    }

  });

}

(function () {

  // Check EmailJS library
  if (typeof emailjs === "undefined") {
    console.error("EmailJS library not loaded!");
    return;
  }

  emailjs.init({
    publicKey: "t3iHW52a8l9cxmC-R"
  });

  const form = document.getElementById("contact-form");
  const button = document.getElementById("submit-btn");
  const status = document.getElementById("form-status");

  if (!form || !button || !status) {
    console.error("Contact form elements not found!");
    return;
  }

  form.addEventListener("submit", async function (event) {

    event.preventDefault();

    button.disabled = true;
    button.textContent = "Sending...";
    status.textContent = "";

    try {

      await emailjs.sendForm(
        "service_cea0bar",
        "e4wkny8",
        form
      );

      status.textContent = "Message sent successfully! ✓";
      form.reset();

    } catch (error) {

      console.error("EmailJS Error:", error);

      status.textContent =
        "Message failed. Please try again.";

    } finally {

      button.disabled = false;
      button.textContent = "Send Message ✉";

    }

  });

})();

(function () {

  emailjs.init({
    publicKey: "JynJm3sQHZslXmOtR"
  });

  const form = document.getElementById("contact-form");

  if (!form) return;

  form.addEventListener("submit", async function (event) {

    event.preventDefault();

    const button = document.getElementById("submit-btn");
    const status = document.getElementById("form-status");

    button.disabled = true;
    button.textContent = "Sending...";

    try {

      await emailjs.sendForm(
        "service_cea0bar",
        "template_1o8npb9",
        form
      );

      status.textContent = "Message sent successfully! ✓";
      form.reset();

    } catch (error) {

      console.error("EmailJS Error:", error);

      status.textContent = "Message failed. Please try again.";

    } finally {

      button.disabled = false;
      button.textContent = "Send Message →";

    }

  });

})();