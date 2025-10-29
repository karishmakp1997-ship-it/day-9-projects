const text = document.getElementById("text");
const count = document.getElementById("count");

text.addEventListener("input", () => {
    let words = text.value.trim().split(/\s+/);
    if (text.value.trim() === "") {
        count.textContent = 0;
    } else {
        count.textContent = words.length;
    }
});