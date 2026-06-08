// ===================== DARK MODE =====================

// Get the elements we need from the HTML
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const body = document.body;

// Check if user already chose dark mode before (saved in browser)
const savedTheme = localStorage.getItem("theme");

// If they saved "dark", turn on dark mode when page loads
if (savedTheme === "dark") {
    body.classList.add("dark-mode");
    themeIcon.textContent = "light_mode"; // show sun icon in dark mode
}

// When user clicks the theme button
themeToggle.addEventListener("click", function () {
    // Toggle dark-mode class on/off
    body.classList.toggle("dark-mode");

    // Check if dark mode is now ON
    const isDark = body.classList.contains("dark-mode");

    // Change the icon
    if (isDark) {
        themeIcon.textContent = "light_mode"; // sun icon
        localStorage.setItem("theme", "dark"); // save choice
    } else {
        themeIcon.textContent = "dark_mode"; // moon icon
        localStorage.setItem("theme", "light"); // save choice
    }
});


// ===================== MOBILE SIDEBAR MENU =====================

const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");

// Open/close sidebar when menu button is clicked
menuBtn.addEventListener("click", function () {
    sidebar.classList.toggle("open");
    sidebarOverlay.classList.toggle("show");
});

// Close sidebar when clicking the dark overlay
sidebarOverlay.addEventListener("click", function () {
    sidebar.classList.remove("open");
    sidebarOverlay.classList.remove("show");
});