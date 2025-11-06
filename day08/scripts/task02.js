const parent = document.querySelector("footer > div")
const img = document.createElement("img");
img.src = localStorage.getItem("task01_img");
img.style.maxWidth = "100%";

parent.appendChild(img)

var baseHeigth = null
var baseWidth = null
var interval = null

function changeSize() {
    img.style.height = img.clientHeight*0.95 + "px";
    img.style.width = img.clientWidth*0.95 + "px";
};

parent.addEventListener("mouseenter", () => {
    if (!baseHeigth || !baseWidth) {
        baseHeigth = img.clientHeight;
        baseWidth = img.clientWidth;
    }
    interval = setInterval(changeSize, 1000);
});

parent.addEventListener("mouseleave", () => {
    clearInterval(interval);
    if (baseHeigth !== null && baseWidth !== null) {
        img.style.height = baseHeigth + "px";
        img.style.width = baseWidth + "px";
    };
});

img.addEventListener("click", () => {
    localStorage.removeItem("task01_img");
});