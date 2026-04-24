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
const sliders = document.querySelectorAll(".exp-right");

sliders.forEach(slider => {
    const slides = slider.querySelectorAll(".exp-slide");
    let index = 0;

    setInterval(() => {
        slides[index].classList.remove("active");

        index = (index + 1) % slides.length;

        slides[index].classList.add("active");
    }, 1500); // 1.5 seconds
});