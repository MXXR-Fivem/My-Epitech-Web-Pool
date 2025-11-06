const btn = document.querySelector("footer > div > button")
var a = null

async function getAPI() {
    const fetchAPI = await fetch("https://jsonplaceholder.typicode.com/posts");
    const response = await fetchAPI.json();
    const responseJSON = JSON.stringify(response, null, 2);
    const textFile = new Blob([responseJSON], {type: "txt"})
    const downloadURL = URL.createObjectURL(textFile)

    a = document.createElement("a");
    a.setAttribute("href", downloadURL);
    a.setAttribute("download", "myTxtFile")
}

getAPI();

btn.addEventListener("click", () => {
    a.click();
});