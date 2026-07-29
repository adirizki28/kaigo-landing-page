const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

// SWIPER
// Desktop
new Swiper(".desktop-swiper", {
    slidesPerView: 1,
    speed: 600,
    grabCursor: true,
    navigation: {
        nextEl: ".desktop-next",
        prevEl: ".desktop-prev",
    },
});

// Mobile
new Swiper(".mobile-swiper", {
    slidesPerView: 1,
    speed: 600,
    grabCursor: true,
    navigation: {
        nextEl: ".mobile-next",
        prevEl: ".mobile-prev",
    },
});

// SCROLL
window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});
