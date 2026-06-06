const STUDY_TIME = 25*60;
const BREAK_TIME = 5*60;

let time = STUDY_TIME;
let totalTime = STUDY_TIME;

let timer = null;
let isBreak = false;

let completedPomodoros =
    Number(localStorage.getItem("pomodoros")) || 0;

function updateDisplay() {

    let minutes = Math.floor(time / 60);
    let seconds = time % 60;

    document.getElementById("timer").innerText =
        `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;

    let progress = (time / totalTime) * 691;

    document.querySelector(".progress-circle")
        .style.strokeDashoffset = 691 - progress;
}

function showNotification(message) {

    const notification =
        document.getElementById("notification");

    notification.innerText = message;

    notification.classList.add("show");

    setTimeout(() => {
        notification.classList.remove("show");
    }, 3000);
}

function startTimer() {

    if (timer) return;

    timer = setInterval(() => {

        if (time > 0) {

            time--;
            updateDisplay();

        } else {

            clearInterval(timer);
            timer = null;

            if (!isBreak) {

                // Study finished

                completedPomodoros++;

                localStorage.setItem(
                    "pomodoros",
                    completedPomodoros
                );

                document.getElementById("counter").innerText =
                    `Pomodoros Completed: ${completedPomodoros}`;

                showNotification(
                    "🎉 Study Complete! Break Time ☕"
                );

                isBreak = true;

                time = BREAK_TIME;
                totalTime = BREAK_TIME;

                document.querySelector(".progress-circle")
                    .style.stroke = "#4CAF50";

                updateDisplay();

                setTimeout(() => {
                    startTimer();
                }, 100);

            } else {

                // Break finished

                showNotification(
                    "🚀 Break Finished! Back To Work"
                );

                isBreak = false;

                time = STUDY_TIME;
                totalTime = STUDY_TIME;

                document.querySelector(".progress-circle")
                    .style.stroke = "#667eea";

                updateDisplay();

                setTimeout(() => {
                    startTimer();
                }, 100);
            }
        }

    }, 1000);
}

function pauseTimer() {

    clearInterval(timer);
    timer = null;
}

function resetTimer() {

    clearInterval(timer);
    timer = null;

    isBreak = false;

    time = STUDY_TIME;
    totalTime = STUDY_TIME;

    document.querySelector(".progress-circle")
        .style.stroke = "#667eea";

    updateDisplay();
}

function resetStats() {

    completedPomodoros = 0;

    localStorage.setItem(
        "pomodoros",
        0
    );

    document.getElementById("counter").innerText =
        `Pomodoros Completed: ${completedPomodoros}`;
}

document.getElementById("counter").innerText =
    `Pomodoros Completed: ${completedPomodoros}`;

updateDisplay();