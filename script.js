const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    sections.forEach(section => {
        const top = section.getBoundingClientRect().top;
        const trigger = window.innerHeight - 100;

        if (top < trigger) {
            section.classList.add("show");
        }
    });
});

// Image slider for experience section
const sliders = document.querySelectorAll(".exp-right");

sliders.forEach(slider => {
    const slides = slider.querySelectorAll(".exp-slide");
    let index = 0;

    setInterval(() => {
        slides[index].classList.remove("active");
        index = (index + 1) % slides.length;
        slides[index].classList.add("active");
    }, 1500);
});

// Smooth scrolling for navigation links
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Active nav link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('nav a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

const aboutText = document.getElementById("about-text");

const words = aboutText.innerText.split(" ");
aboutText.innerHTML = words.map(word => `<span>${word}</span>`).join(" ");

const spans = aboutText.querySelectorAll("span");

let animated = false;

function animateAbout() {
    if (animated) return;

    const rect = aboutText.getBoundingClientRect();

    if (rect.top < window.innerHeight - 100) {
        spans.forEach((span, index) => {
            setTimeout(() => {
                span.classList.add("show");
            }, index * 65); 
        });

        animated = true;
    }
}

window.addEventListener("scroll", animateAbout);