var letters = []
let divChild = document.querySelector("footer > div")

document.addEventListener("keydown", (event) => {
    if (event.key.length === 1) {
        letters.push(event.key);
        if (letters.length > 42) {
            letters.shift();
        }
        divChild.textContent = letters.join("");
    }
});