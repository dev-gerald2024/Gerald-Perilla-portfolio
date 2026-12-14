
// ==============================
// MOBILE NAVIGATION
// ==============================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {

    const isOpen = navMenu.classList.toggle("active");

    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", isOpen);

});

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// ==============================
// SCROLL REVEAL ANIMATION
// ==============================

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries, observer) => {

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

    revealObserver.observe(element);

});


// ==============================
// ACTIVE NAVIGATION LINK
// ==============================

const pageSections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const currentId = entry.target.getAttribute("id");

            navLinks.forEach(link => {

                link.classList.remove("active");

                if (link.getAttribute("href") === `#${currentId}`) {

                    link.classList.add("active");

                }

            });

        }

    });

}, {
    rootMargin: "-35% 0px -55% 0px"
});

pageSections.forEach(section => {

    sectionObserver.observe(section);

});


// ==============================
// AUTOMATIC COPYRIGHT YEAR
// ==============================

const currentYear = document.getElementById("currentYear");

currentYear.textContent = new Date().getFullYear();


// ==============================
// PROJECT SLIDER
// ==============================

const projectTrack = document.getElementById("projectTrack");
const projectCards = document.querySelectorAll(".project-card");
const projectPrev = document.getElementById("projectPrev");
const projectNext = document.getElementById("projectNext");
const projectDots = document.getElementById("projectDots");
let projectIndex = 0;

function getVisibleProjects() {
    return window.innerWidth <= 700 ? 1 : 2;
}

function getMaxProjectIndex() {
    return Math.max(0, projectCards.length - getVisibleProjects());
}

function updateProjectSlider() {
    if (!projectTrack || projectCards.length === 0) return;

    const cardWidth = projectCards[0].getBoundingClientRect().width;
    const gap = 30;
    projectTrack.style.transform = `translateX(-${projectIndex * (cardWidth + gap)}px)`;

    projectPrev.disabled = projectIndex === 0;
    projectNext.disabled = projectIndex >= getMaxProjectIndex();

    projectDots.querySelectorAll(".project-dot").forEach((dot, index) => {
        dot.classList.toggle("active", index === projectIndex);
        dot.setAttribute("aria-current", index === projectIndex ? "true" : "false");
    });
}

function createProjectDots() {
    if (!projectTrack || projectCards.length === 0) return;

    projectDots.innerHTML = "";

    for (let i = 0; i < getMaxProjectIndex() + 1; i++) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "project-dot";
        dot.setAttribute("aria-label", `Show project slide ${i + 1}`);
        dot.addEventListener("click", () => {
            projectIndex = i;
            updateProjectSlider();
        });
        projectDots.appendChild(dot);
    }
}

projectNext.addEventListener("click", () => {
    if (projectIndex < getMaxProjectIndex()) {
        projectIndex++;
        updateProjectSlider();
    }
});

projectPrev.addEventListener("click", () => {
    if (projectIndex > 0) {
        projectIndex--;
        updateProjectSlider();
    }
});

if (projectCards.length > 0) {
    createProjectDots();
    updateProjectSlider();
}

window.addEventListener("resize", () => {
    if (projectCards.length > 0) {
        projectIndex = Math.min(projectIndex, getMaxProjectIndex());
        createProjectDots();
        updateProjectSlider();
    }
});


// ==============================
// ACHIEVEMENT SLIDER
// ==============================

const achievementTrack = document.getElementById("achievementTrack");

const achievementCards = document.querySelectorAll(".achievement-card");

const achievementPrev = document.getElementById("achievementPrev");

const achievementNext = document.getElementById("achievementNext");

const achievementDots = document.getElementById("achievementDots");

let achievementIndex = 0;
let achievementAutoplay;


// Determine visible cards based on screen width

function getVisibleAchievements() {

    if (window.innerWidth <= 700) {
        return 1;
    }

    if (window.innerWidth <= 900) {
        return 2;
    }

    return 3;

}


// Calculate maximum slider position

function getMaxAchievementIndex() {

    return Math.max(
        0,
        achievementCards.length - getVisibleAchievements()
    );

}


// Update slider position and controls

function updateAchievementSlider() {

    if (!achievementTrack || achievementCards.length === 0) {
        return;
    }

    const visibleCards = getVisibleAchievements();

    const cardWidth = achievementCards[0].getBoundingClientRect().width;

    const gap = 25;

    const distance = achievementIndex * (cardWidth + gap);

    achievementTrack.style.transform = `translateX(-${distance}px)`;

    achievementPrev.disabled = achievementIndex === 0;

    achievementNext.disabled =
        achievementIndex >= getMaxAchievementIndex();


    // Update pagination dots

    const dots = achievementDots.querySelectorAll(".achievement-dot");

    dots.forEach((dot, index) => {

        dot.classList.toggle("active", index === achievementIndex);

        dot.setAttribute(
            "aria-current",
            index === achievementIndex ? "true" : "false"
        );

    });

}


// Create pagination dots

function createAchievementDots() {

    if (!achievementTrack || achievementCards.length === 0) {
        return;
    }

    achievementDots.innerHTML = "";

    const totalDots = getMaxAchievementIndex() + 1;

    for (let i = 0; i < totalDots; i++) {

        const dot = document.createElement("button");

        dot.type = "button";

        dot.classList.add("achievement-dot");

        dot.setAttribute("aria-label", `Show achievement slide ${i + 1}`);

        dot.addEventListener("click", () => {

            achievementIndex = i;

            updateAchievementSlider();

        });

        achievementDots.appendChild(dot);

    }

}


// Next achievement

achievementNext.addEventListener("click", () => {

    if (achievementIndex < getMaxAchievementIndex()) {

        achievementIndex++;

        updateAchievementSlider();

    }

});


// Previous achievement

achievementPrev.addEventListener("click", () => {

    if (achievementIndex > 0) {

        achievementIndex--;

        updateAchievementSlider();

    }

});


// Initialize slider

function stopAchievementAutoplay() {

    if (achievementAutoplay) {

        window.clearInterval(achievementAutoplay);

        achievementAutoplay = null;

    }

}


function startAchievementAutoplay() {

    stopAchievementAutoplay();

    if (achievementCards.length <= getVisibleAchievements()) {
        return;
    }

    achievementAutoplay = window.setInterval(() => {

        const maxIndex = getMaxAchievementIndex();

        achievementIndex = achievementIndex >= maxIndex
            ? 0
            : achievementIndex + 1;

        updateAchievementSlider();

    }, 5000);

}


if (achievementCards.length > 0) {

    createAchievementDots();

    updateAchievementSlider();

    startAchievementAutoplay();

}


// Update slider when screen size changes

window.addEventListener("resize", () => {

    if (achievementCards.length > 0) {

        achievementIndex = Math.min(
            achievementIndex,
            getMaxAchievementIndex()
        );

        createAchievementDots();

        updateAchievementSlider();

        startAchievementAutoplay();

    }

});


const achievementSlider = document.querySelector(".achievement-slider");

achievementSlider.addEventListener("mouseenter", stopAchievementAutoplay);
achievementSlider.addEventListener("mouseleave", startAchievementAutoplay);
achievementSlider.addEventListener("focusin", stopAchievementAutoplay);
achievementSlider.addEventListener("focusout", startAchievementAutoplay);

achievementPrev.addEventListener("click", startAchievementAutoplay);
achievementNext.addEventListener("click", startAchievementAutoplay);

achievementDots.addEventListener("click", startAchievementAutoplay);

document.addEventListener("visibilitychange", () => {

    if (document.hidden) {
        stopAchievementAutoplay();
    } else {
        startAchievementAutoplay();
    }

});
