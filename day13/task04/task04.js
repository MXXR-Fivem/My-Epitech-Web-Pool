document.getElementById("type").addEventListener("input", async function(event) {
    const typeField = document.getElementById("type");
    const validationType = document.querySelector(".validationType");
    if (typeField.value === "") {
        validationType.style.color = "red";
        validationType.textContent = "No type sent yet!";
    } else {
        try {
            const response = await fetch(`task04.php?type=${typeField.value}`);
            const data = await response.json();
            if (response.ok) {
                validationType.style.color = "green";
                validationType.textContent = data[0];
            } else {
                validationType.style.color = "red";
                validationType.textContent = data[0];
            }
        } catch (error) {
            validationType.style.color = "red";
            validationType.textContent = error;
        }
    }
});

document.getElementById("brand").addEventListener("input", async function(event) {
    const brandField = document.getElementById("brand");
    const validationBrand = document.querySelector(".validationBrand");
    if (brandField.value === "") {
        validationBrand.style.color = "red";
        validationBrand.textContent = "No brand sent yet!";
    } else {
        try {
            const response = await fetch(`task04.php?brand=${brandField.value}&type=${document.getElementById("type").value}`);
            const data = await response.json();
            if (response.ok) {
                validationBrand.style.color = "green";
                validationBrand.textContent = data[0];
            } else {
                validationBrand.style.color = "red";
                validationBrand.textContent = data[0];
            }
        } catch (error) {
            validationBrand.style.color = "red";
            validationBrand.textContent = error;
        }
    }
});