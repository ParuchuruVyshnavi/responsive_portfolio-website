
"use strict";

// Select navigation elements
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");

// Close mobile menu
function closeMenu() {

    navLinks.classList.remove("active");

    menuBtn.setAttribute("aria-expanded", "false");

    menuBtn.setAttribute(
        "aria-label",
        "Open navigation menu"
    );

}

// Mobile navigation toggle
menuBtn.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuBtn.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuBtn.setAttribute(
        "aria-label",
        isOpen
            ? "Close navigation menu"
            : "Open navigation menu"
    );

});

// Close menu after clicking navigation links
document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", closeMenu);

});

// Close menu using Escape key
document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        const wasOpen = navLinks.classList.contains("active");

        closeMenu();

        if (wasOpen) {
            menuBtn.focus();
        }

    }

});

// Automatic copyright year
const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}
