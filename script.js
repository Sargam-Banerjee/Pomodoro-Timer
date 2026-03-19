document.querySelector('.ring').insertAdjacentHTML('afterbegin', `
    <defs>
        <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" style="stop-color:#e040fb"/>
            <stop offset="50%" style="stop-color:#7c4dff"/>
            <stop offset="100%" style="stop-color:#448aff"/>
        </linearGradient>
    </defs>
`);
let WORK_MINUTES = 25;
let BREAK_MINUTES = 5;
let minutes = 25;
let seconds = 0;
let timerInterval;
let isRunning = false;
let isWorkSession = true;

function startTimer() {
    if (isRunning) return;
    isRunning = true;

    timerInterval = setInterval(() => {
        if (seconds === 0) {
            if (minutes === 0) {
                clearInterval(timerInterval);
                isRunning = false;
                switchMode();
                return;
            }
            minutes--;
            seconds = 59;
        } else {
            seconds--;
        }
        updateDisplay();
    }, 1000);
}

function pauseTimer() {
    clearInterval(timerInterval);
    isRunning = false;
}

function resetTimer() {
    clearInterval(timerInterval);
    isRunning = false;
    isWorkSession = true;
    minutes = WORK_MINUTES;
    seconds = 0;
    document.getElementById('mode').textContent = 'Work Session';
    updateDisplay();
}

function switchMode() {
    isWorkSession = !isWorkSession;
    if (isWorkSession) {
        minutes = WORK_MINUTES;
        document.getElementById('mode').textContent = 'Work Session';
    } else {
        minutes = BREAK_MINUTES;
        document.getElementById('mode').textContent = 'Break Time';
    }
    seconds = 0;
    updateDisplay();
    startTimer();
}

function updateRing() {
    const totalSeconds = isWorkSession ? WORK_MINUTES * 60 : BREAK_MINUTES * 60;
    const remainingSeconds = minutes * 60 + seconds;
    const circumference = 534;
    const offset = circumference * (remainingSeconds / totalSeconds);
    document.getElementById('ringFill').style.strokeDashoffset = circumference - offset;
}

function updateDisplay() {
    document.getElementById('timer').textContent =
        `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    updateRing();
}
document.getElementById('setBtn').addEventListener('click', () => {
    const workVal = parseInt(document.getElementById('workInput').value);
    const breakVal = parseInt(document.getElementById('breakInput').value);

    if (workVal < 1 || workVal > 60 || breakVal < 1 || breakVal > 60) {
        alert('Please enter values between 1 and 60 minutes');
        return;
    }

    WORK_MINUTES = workVal;
    BREAK_MINUTES = breakVal;

    clearInterval(timerInterval);
    isRunning = false;
    isWorkSession = true;
    minutes = WORK_MINUTES;
    seconds = 0;
    document.getElementById('mode').textContent = 'Work Session';
    updateDisplay();
});
document.getElementById('startBtn').addEventListener('click', startTimer);
document.getElementById('pauseBtn').addEventListener('click', pauseTimer);
document.getElementById('resetBtn').addEventListener('click', resetTimer);

updateDisplay();