let hours = 0;
let minutes = 0;
let seconds = 0;
let timer;
let running = false;

// Time ko screen pe show karne wala function
let updateDisplay = () => {
  let display = document.querySelector("h1:nth-of-type(2)");
  let h = hours < 10 ? "0" + hours : hours;
  let m = minutes < 10 ? "0" + minutes : minutes;
  let s = seconds < 10 ? "0" + seconds : seconds;
  display.textContent = `${h}:${m}:${s}`;
};

// Start button ka function
let start = () => {
  if (!running) {
    running = true;
    timer = setInterval(() => {
      seconds++;
      if (seconds === 60) {
        seconds = 0;
        minutes++;
      }
      if (minutes === 60) {
        minutes = 0;
        hours++;
      }
      updateDisplay();
    }, 1000);
  }
};

// Stop button ka function
let stop = () => {
  running = false;
  clearInterval(timer);
};

// Reset button ka function
let reset = () => {
  running = false;
  clearInterval(timer);
  hours = 0;
  minutes = 0;
  seconds = 0;
  updateDisplay();
};

// Buttons ko function se connect karna
document.querySelector("#start").addEventListener("click", start);
document.querySelector("#stop").addEventListener("click", stop);
document.querySelector("#reset").addEventListener("click", reset);
