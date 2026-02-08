// ========================================
// SESSION.JS - Stopwatch & Timer
// ========================================

let mode = 'stopwatch';
let isRunning = false;
let isPaused = false;
let elapsedSeconds = 0;
let timerDuration = 0;
let intervalId = null;
let startTime = null;

// DOM Elements
const stopwatchModeBtn = document.getElementById('stopwatchModeBtn');
const timerModeBtn = document.getElementById('timerModeBtn');
const timerSetup = document.getElementById('timerSetup');
const timerDisplay = document.getElementById('timerDisplay');
const hoursDisplay = document.getElementById('hours');
const minutesDisplay = document.getElementById('minutes');
const secondsDisplay = document.getElementById('seconds');
const sessionStatus = document.getElementById('sessionStatus');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resumeBtn = document.getElementById('resumeBtn');
const stopBtn = document.getElementById('stopBtn');
const resetBtn = document.getElementById('resetBtn');
const timerHours = document.getElementById('timerHours');
const timerMinutes = document.getElementById('timerMinutes');
const timerSeconds = document.getElementById('timerSeconds');
const presetBtns = document.querySelectorAll('.preset-btn');
const modal = document.getElementById('sessionCompleteModal');
const finalDuration = document.getElementById('finalDuration');
const newSessionBtn = document.getElementById('newSessionBtn');
const fullscreenBtn = document.getElementById('fullscreenBtn');
const fullscreenIcon = document.getElementById('fullscreenIcon');
const sessionContainer = document.querySelector('.session-container');
const materialSelect = document.getElementById('materialSelect');

// Initialize
document.addEventListener('DOMContentLoaded', function () {
    setupEventListeners();
    updateDisplay(0);
    setupFullscreenListeners();
});

function setupEventListeners() {
    // Mode selection
    stopwatchModeBtn?.addEventListener('click', () => switchMode('stopwatch'));
    timerModeBtn?.addEventListener('click', () => switchMode('timer'));

    // Controls
    startBtn?.addEventListener('click', startSession);
    pauseBtn?.addEventListener('click', pauseSession);
    resumeBtn?.addEventListener('click', resumeSession);
    stopBtn?.addEventListener('click', stopSession);
    resetBtn?.addEventListener('click', resetSession);

    // Timer presets
    presetBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            const minutes = parseInt(this.dataset.minutes);
            timerHours.value = 0;
            timerMinutes.value = minutes;
            timerSeconds.value = 0;
        });
    });

    // New session button in modal
    newSessionBtn?.addEventListener('click', function () {
        modal.style.display = 'none';
        resetSession();
    });
}

function switchMode(newMode) {
    mode = newMode;

    // Update UI
    stopwatchModeBtn.classList.toggle('active', mode === 'stopwatch');
    timerModeBtn.classList.toggle('active', mode === 'timer');
    timerSetup.style.display = mode === 'timer' ? 'block' : 'none';

    // Reset on mode switch
    resetSession();
}

function startSession() {
    if (mode === 'timer') {
        // Calculate total seconds from inputs
        const hours = parseInt(timerHours.value) || 0;
        const mins = parseInt(timerMinutes.value) || 0;
        const secs = parseInt(timerSeconds.value) || 0;
        timerDuration = hours * 3600 + mins * 60 + secs;

        if (timerDuration <= 0) {
            alert('Please set a timer duration');
            return;
        }
        elapsedSeconds = timerDuration;
    } else {
        elapsedSeconds = 0;
    }

    startTime = new Date();
    isRunning = true;
    isPaused = false;

    updateDisplay(elapsedSeconds);
    updateControlsVisibility();
    sessionStatus.textContent = mode === 'stopwatch' ? 'Session in progress...' : 'Timer counting down...';

    // Start interval
    intervalId = setInterval(tick, 1000);
}

function tick() {
    if (mode === 'stopwatch') {
        elapsedSeconds++;
        updateDisplay(elapsedSeconds);
    } else {
        elapsedSeconds--;
        updateDisplay(elapsedSeconds);

        if (elapsedSeconds <= 0) {
            // Timer completed
            clearInterval(intervalId);
            isRunning = false;
            sessionStatus.textContent = 'Timer complete!';

            // Play notification sound (browser beep)
            playNotificationSound();

            // Save and show modal
            saveSession(timerDuration);
        }
    }
}

function pauseSession() {
    clearInterval(intervalId);
    isPaused = true;
    updateControlsVisibility();
    sessionStatus.textContent = 'Session paused';
}

function resumeSession() {
    isPaused = false;
    intervalId = setInterval(tick, 1000);
    updateControlsVisibility();
    sessionStatus.textContent = mode === 'stopwatch' ? 'Session in progress...' : 'Timer counting down...';
}

function stopSession() {
    clearInterval(intervalId);
    isRunning = false;
    isPaused = false;

    let duration;
    if (mode === 'stopwatch') {
        duration = elapsedSeconds;
    } else {
        // For timer, duration is how much time was actually used
        duration = timerDuration - elapsedSeconds;
    }

    if (duration > 0) {
        saveSession(duration);
    } else {
        resetSession();
    }
}

function resetSession() {
    clearInterval(intervalId);
    isRunning = false;
    isPaused = false;
    elapsedSeconds = 0;
    timerDuration = 0;
    startTime = null;

    updateDisplay(0);
    updateControlsVisibility();
    sessionStatus.textContent = 'Ready to start';
}

function updateDisplay(totalSeconds) {
    const hours = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    hoursDisplay.textContent = String(hours).padStart(2, '0');
    minutesDisplay.textContent = String(mins).padStart(2, '0');
    secondsDisplay.textContent = String(secs).padStart(2, '0');
}

function updateControlsVisibility() {
    startBtn.style.display = !isRunning && !isPaused ? 'flex' : 'none';
    pauseBtn.style.display = isRunning && !isPaused ? 'flex' : 'none';
    resumeBtn.style.display = isPaused ? 'flex' : 'none';
    stopBtn.style.display = isRunning || isPaused ? 'flex' : 'none';
    resetBtn.style.display = isRunning || isPaused ? 'flex' : 'none';
}

function formatDuration(totalSeconds) {
    const hours = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

async function saveSession(duration) {
    const endTime = new Date();
    const materialId = materialSelect?.value || null;

    try {
        const response = await fetch(saveSessionUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': csrfToken
            },
            body: JSON.stringify({
                session_type: mode,
                duration: duration,
                started_at: startTime.toISOString(),
                ended_at: endTime.toISOString(),
                material_id: materialId
            })
        });

        const data = await response.json();

        if (data.success) {
            // Show completion modal
            finalDuration.textContent = formatDuration(duration);
            modal.style.display = 'flex';
        } else {
            alert('Failed to save session: ' + data.error);
        }
    } catch (error) {
        console.error('Error saving session:', error);
        alert('Failed to save session. Please try again.');
    }
}

function playNotificationSound() {
    // Create a simple beep using Web Audio API
    try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();

        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);

        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        gainNode.gain.value = 0.3;

        oscillator.start();
        setTimeout(() => {
            oscillator.stop();
        }, 200);
    } catch (e) {
        console.log('Audio not supported');
    }
}

// ========================================
// FULLSCREEN FUNCTIONALITY
// ========================================

function setupFullscreenListeners() {
    fullscreenBtn?.addEventListener('click', toggleFullscreen);

    // Listen for fullscreen change events
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
}

function toggleFullscreen() {
    const timerDisplay = document.getElementById('timerDisplay');

    if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        // Enter fullscreen
        if (timerDisplay.requestFullscreen) {
            timerDisplay.requestFullscreen();
        } else if (timerDisplay.webkitRequestFullscreen) {
            timerDisplay.webkitRequestFullscreen();
        }
    } else {
        // Exit fullscreen
        if (document.exitFullscreen) {
            document.exitFullscreen();
        } else if (document.webkitExitFullscreen) {
            document.webkitExitFullscreen();
        }
    }
}

function handleFullscreenChange() {
    const isFullscreen = document.fullscreenElement || document.webkitFullscreenElement;
    const timerDisplay = document.getElementById('timerDisplay');

    if (isFullscreen) {
        timerDisplay.classList.add('fullscreen-mode');
        fullscreenIcon.textContent = '⛶';
        fullscreenIcon.style.transform = 'rotate(45deg)';
    } else {
        timerDisplay.classList.remove('fullscreen-mode');
        fullscreenIcon.textContent = '⛶';
        fullscreenIcon.style.transform = 'rotate(0deg)';
    }
}
