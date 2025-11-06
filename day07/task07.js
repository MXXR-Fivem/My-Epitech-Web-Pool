// const btn = document.querySelector("footer > div > a")

// function createNewDivAndButton() {
//     document.querySelector("footer > div").style.display = "none"

//     const newDiv = document.createElement("div")
//     newDiv.style.margin = 0
//     document.querySelector("footer").appendChild(newDiv)

//     const newBtn = document.createElement("button")
//     newBtn.textContent = "Delete the cookie"
//     newBtn.onclick = function() {
//         document.cookie = "acceptsCookies=true; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
//         document.querySelector("footer > div").style.display = ""
//         newDiv.remove()
//     }
//     newDiv.appendChild(newBtn)
// }

// if (!document.cookie || !document.cookie.split('; ').includes('acceptsCookies=true')) {
//     btn.onclick = function() {
//         if (document.cookie) return;
//         document.cookie = "acceptsCookies=true; max-age=86400; path=/";   
//         createNewDivAndButton()
//     }
// } else {
//     createNewDivAndButton()
// }

const btn = document.querySelector("footer > div > a");
const cookieName = "acceptsCookies";

function setCookie(name, value) {
    const date = new Date();
    date.setTime(date.getTime() + 86400000);
    document.cookie = `${name}=${value}; expires=${date.toUTCString()}; path=/`;
}

function getCookie(name) {
    const cookies = document.cookie.split('; ');
    for (let c of cookies) {
        const [key, value] = c.split('=');
        if (key === name) return value;
    }
    return null;
}

function deleteCookie(name) {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
}

function createSecondBox() {
    document.querySelector("footer > div").style.display = "none";
    const newDiv = document.createElement("div");
    newDiv.style.margin = "0";
    const newBtn = document.createElement("button");
    newBtn.textContent = "Delete the cookie";
    newBtn.onclick = function () {
        deleteCookie(cookieName);
        document.querySelector("footer > div").style.display = "";
        newDiv.remove();
    };
    newDiv.appendChild(newBtn);
    document.querySelector("footer").appendChild(newDiv);
}

btn.onclick = function(e) {
    e.preventDefault();

    if (getCookie(cookieName) === "true") return;

    setCookie(cookieName, "true", 1);
    createSecondBox();
};

if (getCookie(cookieName) === "true") {
    createSecondBox();
}