const themeToggle = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");

function updateTheme(isDark) {
    document.body.classList.toggle("dark-mode", isDark);
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.textContent = isDark ? "Light mode" : "Dark mode";
}

updateTheme(savedTheme === "dark");

themeToggle.addEventListener("click", function () {
    const isDark = !document.body.classList.contains("dark-mode");
    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
    updateTheme(isDark);
});