
/* =====================================
   1. MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});

// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");

    });

});


/* =====================================
   2. SCROLL REVEAL ANIMATIONS
===================================== */

const revealElements = document.querySelectorAll(
    ".section, .project-card"
);

// Add reveal class to elements

revealElements.forEach(element => {
    element.classList.add("reveal");
});

// Observe elements when they enter the screen

const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

// Start observing

revealElements.forEach(element => {
    revealObserver.observe(element);
});


/* =====================================
   3. ACTIVE NAVIGATION
===================================== */

const sections = document.querySelectorAll("main section");
const navigationLinks = document.querySelectorAll(".nav-links a");

const activeObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const currentId = entry.target.getAttribute("id");

            navigationLinks.forEach(link => {

                link.classList.remove("active-link");

                if (link.getAttribute("href") === `#${currentId}`) {
                    link.classList.add("active-link");
                }

            });

        }

    });

}, {
    threshold: 0,
    rootMargin: "-30% 0px -60% 0px"
});

sections.forEach(section => {
    activeObserver.observe(section);
});


/* =====================================
   4. CLOSE MENU WHEN RESIZING
===================================== */

window.addEventListener("resize", () => {

    if (window.innerWidth > 768) {

        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    }

});
