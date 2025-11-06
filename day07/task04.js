const divButtonPlus = document.querySelector("footer > div > button");
const divButtonMinus = document.querySelector("footer > div > button:last-of-type");
const dropDownList = document.querySelector("footer > div > select")

let fontSize = parseInt(window.getComputedStyle(document.body).getPropertyValue("font-size"));
let bgColor = window.getComputedStyle(document.body).getPropertyValue("background-color")

dropDownList.addEventListener("change", function (event) {
    document.body.style.backgroundColor = event.target.value
})

divButtonPlus.addEventListener("click", function (event) {
    fontSize++;
    document.body.style.fontSize = fontSize + "px"
});

divButtonMinus.addEventListener("click", function (event) {
    fontSize--;
    document.body.style.fontSize = fontSize + "px"
});