const btn = document.querySelector(".menu");
const menu = document.querySelector("header ul");
const container = document.querySelector(".container");

btn.addEventListener("click", () => {
    btn.classList.toggle("active");
    menu.classList.toggle("active");
    container.classList.toggle("active");
});
document.addEventListener("click", (e) => {
    if (!btn.contains(e.target)) {
        btn.classList.remove("active");
        menu.classList.remove("active");
        container.classList.remove("active");
    }
});