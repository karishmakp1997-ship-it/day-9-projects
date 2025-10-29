let time = 0;
let interval = null;

function updateDisplay() {
    document.getElementById('display').textContent = time + 's';
}

function startTimer() {
    if (interval) return;
    interval = setInterval(() => {
        time++;
        updateDisplay();
    }, 1000);
}

function stopTimer() {
    clearInterval(interval);
    interval = null;
}

function resetTimer() {
    stopTimer();
    time = 0;
    updateDisplay();
}