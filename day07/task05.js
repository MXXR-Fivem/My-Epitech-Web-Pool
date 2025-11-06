const canvas = document.querySelector("footer > div > canvas");
const pause = document.querySelector("footer > div:nth-child(2) > button:nth-child(2)")
const stop = document.querySelector("footer > div:nth-child(2) > button:nth-child(3)")
const ctx = canvas.getContext("2d");

ctx.fillStyle = "white";
ctx.strokeStyle = "black";
ctx.lineWidth = 1;

ctx.beginPath();
ctx.moveTo(6, 6);
ctx.lineTo(14, 10);
ctx.lineTo(6, 14);
ctx.closePath();

ctx.fill();
ctx.stroke();

const audioFile = document.querySelector("footer > div:nth-child(2) > audio")
audioFile.src = document.querySelector("section > pre").textContent.trim()

canvas.onclick = function() {
    if (audioFile) audioFile.play();
}

pause.onclick = function() {
    if (audioFile) audioFile.pause();
}

stop.onclick = function() {
    if (audioFile) {
        audioFile.pause();
        audioFile.currentTime = 0
    };
}