
// =========================
// DARK MODE BY DEFAULT
// =========================

const themeToggle = document.getElementById("theme-toggle");

const savedTheme = localStorage.getItem("portfolio-theme");

// First visit: Dark Mode
// Returning visitor: Restore saved preference

if (savedTheme === "light") {
    document.body.classList.remove("dark-mode");
    themeToggle.textContent = "☾";
} else {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀";
}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark-mode");

    const isDarkMode = document.body.classList.contains("dark-mode");

    if (isDarkMode) {
        localStorage.setItem("portfolio-theme", "dark");
        themeToggle.textContent = "☀";
    } else {
        localStorage.setItem("portfolio-theme", "light");
        themeToggle.textContent = "☾";
    }

});


// =========================
// PROJECT FILTER
// =========================

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".small-project");

filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const selectedCategory = button.dataset.filter;

        projectCards.forEach((project) => {

            const projectCategory = project.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === projectCategory
            ) {
                project.classList.remove("hidden");
            } else {
                project.classList.add("hidden");
            }

        });

    });

});


// =========================
// MOBILE NAVIGATION
// =========================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";

});

document.querySelectorAll(".nav-links a").forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";

    });

});


// =========================
// DYNAMIC FOOTER YEAR
// =========================

document.getElementById("year").textContent =
    new Date().getFullYear();
