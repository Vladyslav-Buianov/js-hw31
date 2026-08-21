const titleOneRef = document.querySelector(".titleOne");
const startOneRef = document.querySelector(".startOne")
let minute = 1 * 60;
let intervalOneId = null;

const updateTimerOne = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    titleOneRef.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
};

startOneRef.addEventListener("click", () => {
    if (intervalOneId !== null) return;
        startOneRef.disabled = true;

    intervalOneId = setInterval(() => {
        if (minute === 30) {
            alert("3алишилось менше половини часу!!!")
        }
        if (minute === 0) {
            clearInterval(intervalOneId);
            intervalOneId = null;
            startOneRef.disabled = false;
            minute = 1 *60;
            return;
        }
        minute -= 1;
        updateTimerOne(minute);
    }, 1000);
});

updateTimerOne(minute);

const titleTwoRef = document.querySelector(".titleTwo");
const startTwoRef = document.querySelector(".startTwo");

let totalMs = 30 * 1000;
let intervalTwoId = null;

const updateTimerTwo = (msLeft) => {
    const seconds = Math.floor(msLeft / 1000);
    const millis = msLeft % 1000;  
    const formattedTime = `${String(seconds).padStart(2, "0")}:${String(millis).padStart(3, "0")}`;
    titleTwoRef.setAttribute('data-time', formattedTime);
    titleTwoRef.textContent = formattedTime;
};

startTwoRef.addEventListener("click", () => {
    if (intervalTwoId !== null) return;
    startTwoRef.disabled = true;
    const step = 10; 
    intervalTwoId = setInterval(() => {
        totalMs -= step;
        if (totalMs <= 10000 && !titleTwoRef.classList.contains("glitch")) {
            titleTwoRef.classList.add("glitch");
        }
        if (totalMs <= 0) {
            totalMs = 0;
            clearInterval(intervalTwoId);
            intervalTwoId = null;
            titleTwoRef.classList.remove("glitch");
            startTwoRef.disabled = false;
            totalMs = 30 * 1000;
        }
        updateTimerTwo(totalMs);
    }, 10);
});

updateTimerTwo(totalMs);