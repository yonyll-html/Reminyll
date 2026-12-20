const glass = document.querySelector(".magnifying-glass");
const watermelons = document.querySelectorAll(".object");

let x = 0;
let y = 0;

document.onkeydown = function (event) {
    if (!event.key.includes("Arrow")) return;

    if (event.key === "ArrowUp") y -= 10;
    if (event.key === "ArrowDown") y += 10;
    if (event.key === "ArrowLeft") x -= 10;
    if (event.key === "ArrowRight") x += 10;
    if (x < 0) x = 0;
    if (x > 600) x = 600;
    if (y < 0) y = 0;
    if (y > 300) y = 300;
    
    glass.style.left = x - 10 + "px";
    glass.style.top = y - 10 + "px";

    for (const watermelon of watermelons) {
        if (x === watermelon.offsetLeft && y === watermelon.offsetTop) {
            watermelon.classList.add("big");
        } else {
            watermelon.classList.remove("big");
        }
    }
};