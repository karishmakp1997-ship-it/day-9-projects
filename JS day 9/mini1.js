function toggleMode() {
    document.body.classList.toggle("dark-mode");
    const btn = document.querySelector('.toggle-btn');
    if (document.body.classList.contains('dark-mode')) {
        btn.textContent = "Switch to Light Mode";
    } else {
        btn.textContent = "Switch to Dark Mode";
    }
}