const btn = document.querySelector(".menu");
const menu = document.querySelector("header ul");

btn.addEventListener("click", () => {
    btn.classList.toggle("active");
    menu.classList.toggle("active");
});
menu.addEventListener("click", () => {
    if (menu.classList.contains) {
        btn.classList.remove("active");
        menu.classList.remove("active");
    }
});