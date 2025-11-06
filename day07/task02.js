let divChild = document.querySelector("footer > div")
let clicked = false

divChild.onclick = function() {
    if (clicked) return;
    let name = prompt("What's your name ?")
    while (!name || name.length < 1 || name.trim() === "") {
        name = prompt("What's your name ?")
    }
    if (confirm(`Are you sure that ${name} is your name ?`) == true) {
        alert(`Hello ${name}!`);
        divChild.textContent = `Hello ${name}!`
        clicked = true
    } else {
        clicked = false
    }
}