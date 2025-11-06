var img = document.createElement("img");

img.crossOrigin = "anonymous";
img.src = document.querySelector("section > a").href;   

img.onload = function () {
    var canvas = document.createElement("canvas");

    canvas.width = img.width;
    canvas.height = img.height;

    canvas.getContext("2d").drawImage(img, 0, 0);

    var dataURL = canvas.toDataURL("image/png");
    localStorage.setItem("task01_img", dataURL);

    var loadedImg = document.createElement("img");
    loadedImg.src = localStorage.getItem("task01_img");

    loadedImg.style.maxWidth = "100%";
    
    parent = document.querySelector("footer > div");
    parent.appendChild(loadedImg);
};
