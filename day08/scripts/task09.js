function $(selector) {
    if (typeof selector !== "string") return null;
    const firstChar = selector.charAt(0);
    if (firstChar === "#") {
        return document.querySelector(selector);
    }
    return document.querySelectorAll(selector);
}