// Theme toggle
const toggle = document.getElementById("theme-toggle");
const saved = localStorage.getItem("theme");
if (saved) document.documentElement.setAttribute("data-theme", saved);

toggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
});

// Contact form
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = new FormData(form);
    const name = data.get("name");
    const email = data.get("email");
    const message = data.get("message");

    // Replace this with your actual form endpoint (Formspree, Netlify Forms, etc.)
    // Example with Formspree: fetch("https://formspree.io/f/YOUR_ID", { ... })

    status.hidden = false;
    status.textContent = `Thanks, ${name}! Your message has been received.`;
    form.reset();
});
