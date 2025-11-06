const footerDiv = document.querySelector("footer > div");

const dateInput = document.createElement("input");
dateInput.setAttribute("type", "date");
dateInput.setAttribute("id", "date")

const displayLabel = document.createElement("label");
displayLabel.setAttribute("for", "date")
displayLabel.style.marginLeft = "8px";

footerDiv.appendChild(dateInput);
footerDiv.appendChild(displayLabel);

dateInput.addEventListener("change", () => {
    const selectedDate = new Date(dateInput.value);
    if (isNaN(selectedDate)) return;
    const formattedDate = selectedDate.toLocaleDateString("en-GB", {weekday: "long", day: "numeric", month: "long", year: "numeric"});
    displayLabel.textContent = formattedDate;
});