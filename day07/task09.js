const firstButton = document.querySelector("button");

firstButton.addEventListener("click", () => {
    const paragraphs = document.querySelectorAll("p");
    paragraphs.forEach(p => {
        p.style.display = "none";
    });
});