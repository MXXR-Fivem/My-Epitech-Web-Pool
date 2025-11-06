const draggableElement = document.querySelector("canvas");
const parent = document.querySelector("footer > div:first-child");
    document.querySelector("footer > div:last-child").textContent = `New coordinates => {x:352, y:20}`;

parent.style.position = "relative";
draggableElement.style.position = "absolute";

draggableElement.addEventListener("mousedown", (event) => {

  const startX = event.clientX; // x initial souris
  const startY = event.clientY; // y initial souris
  const startLeft = draggableElement.offsetLeft;
  const startTop = draggableElement.offsetTop;

  const moveHandler = (event) => {
    // décallage en fonction de la souris
    const diffOldXNewX = event.clientX - startX;
    const diffOldYNewY = event.clientY - startY;

    // calcul nouvelles coordonnées potentielles du carré
    let newLeft = startLeft + diffOldXNewX;
    let newTop = startTop + diffOldYNewY;

    // coordonnées max parent top et left
    const maxLeft = parent.clientWidth - draggableElement.offsetWidth;
    const maxTop = parent.clientHeight - draggableElement.offsetHeight;

    // Tcheck si les nouvelles coordonnées du carré ne dépasse pas le parent
    if (newLeft < 0) newLeft = -5;
    if (newTop < 0) newTop = 0;
    if (newLeft > maxLeft) newLeft = maxLeft-4;
    if (newTop > maxTop) newTop = maxTop;

    // update les coordonnées
    draggableElement.style.left = newLeft + "px";
    draggableElement.style.top = newTop + "px";

    // update affichage
    let newCoords = draggableElement.getBoundingClientRect()
    document.querySelector("footer > div:last-child").textContent = `New coordinates => {x:${Math.round(newLeft)+5}, y:${Math.round(newTop)}}`;
  };

  const upHandler = () => {
    document.removeEventListener("mousemove", moveHandler);
    document.removeEventListener("mouseup", upHandler);
  };

  document.addEventListener("mousemove", moveHandler);
  document.addEventListener("mouseup", upHandler);
});