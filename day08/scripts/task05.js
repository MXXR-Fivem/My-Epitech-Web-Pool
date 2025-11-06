const form = document.querySelector("form");
const fileInput = form.querySelector('input[type="file"]');
const contentDisplay = document.querySelector(".content_display");

form.addEventListener("submit", function (event) {
    event.preventDefault();
    const file = fileInput.files[0];
    checkFile(file)
        .then((extension) => {
            if (extension === ".txt") {
                return readTextFile(file);
            }
        })
        .then((textContent) => {
            if (textContent !== null) {
                contentDisplay.textContent = textContent;
            }
        })
});

function checkFile(file) {
    return new Promise((resolve, reject) => {
        if (!file) {
            reject("Aucun fichier sélectionné.");
        } else {
            const fileName = file.name;
            const extension = fileName.substring(fileName.lastIndexOf(".")).toLowerCase();
            resolve(extension);
        }
    });
}

function readTextFile(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = function () {
            resolve(reader.result);
        };
        reader.onerror = function () {
            reject("Erreur lors de la lecture du fichier.");
        };
        reader.readAsText(file);
    });
}