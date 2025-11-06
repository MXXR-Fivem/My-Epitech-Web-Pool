function combineImages(urlArray) {
    const loadImage = (url) => {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.crossOrigin = "anonymous";
            img.onload = () => resolve(img);
            img.onerror = () => reject(`Impossible de charger l'image : ${url}`);
            img.src = url;
        });
    };

    Promise.all(urlArray.map(loadImage))
        .then(images => {
            const canvasWidth = 800;
            const canvasHeight = 600;
            const canvas = document.createElement("canvas");
            canvas.width = canvasWidth;
            canvas.height = canvasHeight;
            const ctx = canvas.getContext("2d");
            images.forEach(img => {
                const maxX = canvasWidth - img.width;
                const maxY = canvasHeight - img.height;
                const x = Math.floor(Math.random() * (maxX + 1));
                const y = Math.floor(Math.random() * (maxY + 1));
                ctx.drawImage(img, x, y);
            });
            const footer = document.querySelector("footer > div");
            footer.appendChild(canvas);
        })
        .catch(error => {
            console.error(error);
            alert("Erreur lors du chargement d'une ou plusieurs images.");
        });
}