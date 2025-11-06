const dragZone = document.querySelector(".drag_drop");

["dragenter", "dragover", "dragleave", "drop"].forEach(eventName => {
    dragZone.addEventListener(eventName, event => {
        event.preventDefault();
        event.stopPropagation();
    });
});

dragZone.addEventListener("drop", (event) => {
    const file = event.dataTransfer.files[0];
    if (!file || !file.type.startsWith("image/")) return;

    const reader = new FileReader();
    reader.onload = e => {
        const img = document.createElement("img");
        img.src = e.target.result;
        img.style.maxWidth = "100%";
        dragZone.innerHTML = "";;
        dragZone.appendChild(img);
    };
    reader.readAsDataURL(file);
});