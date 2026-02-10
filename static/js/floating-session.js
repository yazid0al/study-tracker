// ========================================
// FLOATING SESSION WIDGET
// Shows on all pages (except session page) when a session is active
// ========================================

(function () {
    const SESSION_KEY = 'activeStudySession';

    // Don't show on the session page itself (URL-based detection)
    if (window.location.pathname.indexOf('/session/') !== -1) return;

    const saved = localStorage.getItem(SESSION_KEY);
    if (!saved) return;

    let state;
    try {
        state = JSON.parse(saved);
    } catch (e) {
        return;
    }

    if (!state.isRunning && !state.isPaused) return;

    // Build the widget
    const widget = document.createElement('div');
    widget.id = 'floatingSession';
    widget.className = 'floating-session';
    widget.innerHTML = `
        <div class="floating-session-header">
            <span class="floating-session-label">⏱️ <span id="floatingLabel">Session Active</span></span>
            <button class="floating-session-minimize" id="floatingMinimize" title="Minimize">−</button>
        </div>
        <div class="floating-session-body" id="floatingBody">
            <div class="floating-session-time" id="floatingTime">00:00:00</div>
            <div class="floating-session-status" id="floatingStatus"></div>
            <div class="floating-session-controls">
                <button class="floating-btn" id="floatingPauseResume" title="Pause/Resume">⏸</button>
                <button class="floating-btn floating-btn-stop" id="floatingStop" title="Stop & Save">⏹</button>
                <a href="/session/new/" class="floating-btn floating-btn-expand" title="Open Session">↗</a>
            </div>
        </div>
    `;
    document.body.appendChild(widget);

    const floatingTime = document.getElementById('floatingTime');
    const floatingStatus = document.getElementById('floatingStatus');
    const floatingPauseResume = document.getElementById('floatingPauseResume');
    const floatingStop = document.getElementById('floatingStop');
    const floatingMinimize = document.getElementById('floatingMinimize');
    const floatingBody = document.getElementById('floatingBody');

    let minimized = false;
    let currentMode = state.mode;
    let currentlyRunning = state.isRunning;
    let currentlyPaused = state.isPaused;
    let currentElapsed = state.elapsedSeconds;
    let currentTimerDuration = state.timerDuration || 0;
    let lastTick = state.lastTick || Date.now();
    let tickInterval;

    // Calculate current elapsed accounting for time away
    if (currentlyRunning && !currentlyPaused) {
        const away = Math.floor((Date.now() - lastTick) / 1000);
        if (currentMode === 'stopwatch') {
            currentElapsed += away;
        } else {
            currentElapsed = Math.max(0, currentElapsed - away);
        }
    }

    function formatTime(totalSeconds) {
        const h = Math.floor(totalSeconds / 3600);
        const m = Math.floor((totalSeconds % 3600) / 60);
        const s = totalSeconds % 60;
        return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
    }

    function updateUI() {
        floatingTime.textContent = formatTime(currentElapsed);
        if (currentlyPaused) {
            floatingStatus.textContent = 'Paused';
            floatingPauseResume.textContent = '▶';
            floatingPauseResume.title = 'Resume';
        } else {
            floatingStatus.textContent = currentMode === 'stopwatch' ? 'Running' : 'Timer';
            floatingPauseResume.textContent = '⏸';
            floatingPauseResume.title = 'Pause';
        }
    }

    function saveToStorage() {
        const s = JSON.parse(localStorage.getItem(SESSION_KEY) || '{}');
        s.isRunning = currentlyRunning;
        s.isPaused = currentlyPaused;
        s.elapsedSeconds = currentElapsed;
        s.lastTick = Date.now();
        localStorage.setItem(SESSION_KEY, JSON.stringify(s));
    }

    function startTicking() {
        tickInterval = setInterval(function () {
            if (!currentlyRunning || currentlyPaused) return;

            if (currentMode === 'stopwatch') {
                currentElapsed++;
            } else {
                currentElapsed--;
                if (currentElapsed <= 0) {
                    currentElapsed = 0;
                    currentlyRunning = false;
                    clearInterval(tickInterval);
                    floatingStatus.textContent = 'Complete!';
                    saveToStorage();
                    autoSaveSession(currentTimerDuration);
                    return;
                }
            }
            updateUI();
            saveToStorage();
        }, 1000);
    }

    // Minimize toggle
    floatingMinimize.addEventListener('click', function () {
        minimized = !minimized;
        floatingBody.style.display = minimized ? 'none' : 'block';
        floatingMinimize.textContent = minimized ? '+' : '−';
    });

    // Pause/Resume
    floatingPauseResume.addEventListener('click', function () {
        if (currentlyPaused) {
            currentlyPaused = false;
            startTicking();
        } else {
            currentlyPaused = true;
            clearInterval(tickInterval);
        }
        updateUI();
        saveToStorage();
    });

    // Stop
    floatingStop.addEventListener('click', function () {
        clearInterval(tickInterval);
        let duration;
        if (currentMode === 'stopwatch') {
            duration = currentElapsed;
        } else {
            duration = currentTimerDuration - currentElapsed;
        }
        currentlyRunning = false;
        currentlyPaused = false;

        if (duration > 0) {
            autoSaveSession(duration);
        }
        localStorage.removeItem(SESSION_KEY);
        widget.remove();
    });

    async function autoSaveSession(duration) {
        // Get CSRF token from cookies
        const csrfCookie = document.cookie.split(';').find(c => c.trim().startsWith('csrftoken='));
        const token = csrfCookie ? csrfCookie.split('=')[1] : '';

        const s = JSON.parse(localStorage.getItem(SESSION_KEY) || '{}');

        try {
            await fetch('/session/save/', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRFToken': token
                },
                body: JSON.stringify({
                    session_type: currentMode,
                    duration: duration,
                    started_at: s.startTime || new Date().toISOString(),
                    ended_at: new Date().toISOString(),
                    material_id: s.materialId || null
                })
            });
        } catch (e) {
            console.error('Failed to save session from widget:', e);
        }

        localStorage.removeItem(SESSION_KEY);
    }

    // Listen for storage changes (another tab/page cleared the session)
    window.addEventListener('storage', function (e) {
        if (e.key === SESSION_KEY && !e.newValue) {
            clearInterval(tickInterval);
            widget.remove();
        }
    });

    // Initialize
    updateUI();
    if (currentlyRunning && !currentlyPaused) {
        startTicking();
    }
})();
