
document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll(".counter");

    counters.forEach(counter => {
        const target = +counter.getAttribute("data-target");
        let count = 0;

        const speed = 200; // jitna zyada number, utna slow

        const updateCounter = () => {
            const increment = Math.ceil(target / speed);

            if (count < target) {
                count += increment;
                counter.innerText = count;
                setTimeout(updateCounter, 20);
            } else {
                counter.innerText = target + "+";
            }
        };

        updateCounter();
    });

    
});

const swiper = new Swiper(".swiper", {
  loop: true,
});


const scrollRevealOption = {
  distance: "50px",
  duration: 1000,
  delay: 200,
  easing: "ease-in-out",
};

ScrollReveal().reveal(".reveal-right", {
  ...scrollRevealOption,
  origin: "right",
});


ScrollReveal().reveal(".reveal-left", {
    ...scrollRevealOption,
    origin: "left",
});

ScrollReveal().reveal(".reveal-bottom", {
    ...scrollRevealOption,
    origin:"bottom",
    interval: 150,
});


const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("menu-list");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.className = isOpen ? "ri-close-line" : "ri-menu-line";
});

// Auto close on link click
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtnIcon.className = "ri-menu-line";
  });
});


