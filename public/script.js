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

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = new FormData(form);
    const body = {
        name: data.get("name"),
        email: data.get("email"),
        message: data.get("message"),
    };

    try {
        const res = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body),
        });
        const result = await res.json();
        status.hidden = false;
        status.textContent = result.message;
        form.reset();
    } catch {
        status.hidden = false;
        status.textContent = "Something went wrong. Please try again.";
    }
});
