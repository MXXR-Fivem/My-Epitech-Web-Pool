var count = 0
let divChild = document.querySelector("footer > div")
divChild.textContent = 0

divChild.onclick = function() {
    count ++
    divChild.textContent = count
}