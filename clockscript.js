const clock = document.getElementById("clock");

function showClock() {
  clock.innerText = new Date().toLocaleTimeString();
}

showClock();
setInterval(showClock, 1000);

let hours = 0;
let minutes = 0;
let seconds = 0;

let interval = null;

const stopwatch = document.getElementById("stopwatch");
const history = document.getElementById("history");

function formatTime() {
  let h = String(hours).padStart(2, "0");
  let m = String(minutes).padStart(2, "0");
  let s = String(seconds).padStart(2, "0");

  return `${h}:${m}:${s}`;
}

function updateStopwatch() {
  seconds++;

  if (seconds === 60) {
    seconds = 0;
    minutes++;
  }

  if (minutes === 60) {
    minutes = 0;
    hours++;
  }

  stopwatch.innerText = formatTime();
}

document.getElementById("startBtn").addEventListener("click", () => {
  if (interval !== null) {
    return;
  }
  interval = setInterval(updateStopwatch, 1000);
});

document.getElementById("stopBtn").addEventListener("click", () => {
  clearInterval(interval);
  interval = null;
  saveHistory();
});

document.getElementById("resetBtn").addEventListener("click", () => {
  clearInterval(interval);
  interval = null;

  hours = 0;
  minutes = 0;
  seconds = 0;

  stopwatch.innerText = formatTime();
});

document.getElementById("getTimeBtn").addEventListener("click", () => {
  saveHistory();
});

function saveHistory() {
  if (formatTime() === "00:00:00") return;

  const div = document.createElement("div");

  div.classList.add("history-item");

  div.innerText = `Your Time is : ${formatTime()}`;

  history.appendChild(div);
}


document.getElementById("clearBtn").addEventListener("click", () => {
  history.innerHTML = "";
});
