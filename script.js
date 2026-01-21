const body = document.body;
const redbtn = document.getElementById("red");
const greenbtn = document.getElementById("green");
const bluebtn = document.getElementById("blue");
const randombtn = document.getElementById("random");
const resetbtn = document.getElementById("reset");

function setColor(color){
    body.style.backgroundColor = color;
}

redbtn.addEventListener("click", () => setColor("red"));
greenbtn.addEventListener("click", () => setColor("green"));
bluebtn.addEventListener("click", () => setColor("blue"));

randombtn.addEventListener("click",() => {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    body.style.backgroundColor = `rgb(${r},${g},${b})`;
})

resetbtn.addEventListener("click", () => setColor("black"));