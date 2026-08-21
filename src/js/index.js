const titleOneRef = document.querySelector(".titleOne");
const startOneRef = document.querySelector(".startOne")
let timerOne = 1 * 60;
let intervalOneId = null;

const updateTimerOne = () => {
    const minutes = Math.floor(timerOne / 60);
    const seconds = timerOne % 60;
    titleOneRef.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
};

startOneRef.addEventListener("click", () => {
    if (intervalOneId !== null) return;

    intervalOneId = setInterval(() => {
        if (timerOne === 30) {
            alert("3алишилось менше половини часу!!!")
        }
        if (timerOne === 0) {
            clearInterval(intervalOneId);
            intervalOneId = null;
            return;
        }
        timerOne -= 1;
        updateTimerOne(timerOne);
    }, 1000);
});

updateTimerOne(timerOne);

const titleTwoRef = document.querySelector(".titleTwo");
const startTwoRef = document.querySelector(".startTwo")
let timerTwo = 30;
let intervalTwoId = null;

const updateTimerTwo = () => {
    const seconds = Math.floor(timerTwo);
    const millis = Math.floor((timerTwo % 1) * 1000);
    titleTwoRef.setAttribute('data-time', `${String(seconds).padStart(2, "0")}:${String(millis).padStart(3, "0")}`);
    titleTwoRef.textContent = `${String(seconds).padStart(2, "0")}:${String(millis).padStart(3, "0")}`;
};

startTwoRef.addEventListener("click", () => {
    if (intervalTwoId !== null) return;

    intervalTwoId = setInterval(() => {
        if (timerTwo === 10) {
            titleTwoRef.classList.add("glitch");
        }
        if (timerTwo === 0) {
            clearInterval(intervalTwoId);
            titleTwoRef.classList.remove("glitch")
            intervalTwoId = null;
            return;
        }
        timerTwo -= 1;
        updateTimerTwo(timerTwo);
    }, 1);
});

updateTimerTwo(timerTwo);