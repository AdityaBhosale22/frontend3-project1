const hoursInput = document.getElementById('hours');
const minutesInput = document.getElementById('minutes');
const secondsInput = document.getElementById('seconds');
const setBtn = document.getElementById('set-btn');
const timersContainer = document.getElementById('timers-container');
const noTimersMsg = document.getElementById('no-timers-msg');

const alertSound = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');

setBtn.addEventListener('click', () => {
  const h = parseInt(hoursInput.value) || 0;
  const m = parseInt(minutesInput.value) || 0;
  const s = parseInt(secondsInput.value) || 0;

  if (h === 0 && m === 0 && s === 0) {
    alert('Please enter a valid time to set a timer.');
    return;
  }

  const totalSeconds = (h * 3600) + (m * 60) + s;

  hoursInput.value = '';
  minutesInput.value = '';
  secondsInput.value = '';

  createTimer(totalSeconds);
});

function createTimer(totalSeconds) {
  noTimersMsg.style.display = 'none';

  const timerRow = document.createElement('div');
  timerRow.className = 'timer-row';

  timerRow.innerHTML = `
    <span>Time Left :</span>
    <span class="timer-display">${formatTime(totalSeconds)}</span>
    <button class="delete-btn">Delete</button>
  `;

  timersContainer.appendChild(timerRow);

  const displaySpan = timerRow.querySelector('.timer-display');
  const actionBtn = timerRow.querySelector('.delete-btn');

  let interval = setInterval(() => {
    totalSeconds--;

    if (totalSeconds <= 0) {
      clearInterval(interval);
      triggerTimerEnd(timerRow);
    } else {
      displaySpan.textContent = formatTime(totalSeconds);
    }
  }, 1000);

  actionBtn.addEventListener('click', () => {
    clearInterval(interval);
    timerRow.remove();
    checkEmptyState();
  });
}

function triggerTimerEnd(timerRow) {
  // Play alert sound
  alertSound.currentTime = 0; // Reset sound in case multiple go off
  alertSound.play();

  timerRow.classList.add('timer-ended');
  timerRow.innerHTML = `
    <span class="ended-text">Timer Is Up !</span>
    <button class="stop-btn">Stop</button>
  `;

  // Stop button functionality (after timer ends)
  const stopBtn = timerRow.querySelector('.stop-btn');
  stopBtn.addEventListener('click', () => {
    timerRow.remove();
    checkEmptyState();
    alertSound.pause();
    alertSound.currentTime = 0;
  });
}

function formatTime(sec) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;

  const paddedH = String(h).padStart(2, '0');
  const paddedM = String(m).padStart(2, '0');
  const paddedS = String(s).padStart(2, '0');

  return `${paddedH} : ${paddedM} : ${paddedS}`;
}

function checkEmptyState() {
  if (timersContainer.querySelectorAll('.timer-row').length === 0) {
    noTimersMsg.style.display = 'block';
  }
}