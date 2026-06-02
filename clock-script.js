// Default time zones to display
const DEFAULT_TIMEZONES = [
    'UTC',
    'America/New_York',
    'Europe/London',
    'Asia/Tokyo',
    'Australia/Sydney',
    'Asia/Dubai'
];

const clocksGrid = document.getElementById('clocks-grid');
const addTimezoneBtn = document.getElementById('add-timezone-btn');
const timezoneInput = document.getElementById('timezone-input');
const resetBtn = document.querySelector('.btn-reset');

let currentTimezones = [...DEFAULT_TIMEZONES];

// Initialize the clock
function initClock() {
    loadTimezones();
    updateClocks();
    setInterval(updateClocks, 1000);
}

// Load timezones from localStorage
function loadTimezones() {
    const saved = localStorage.getItem('timezones');
    if (saved) {
        currentTimezones = JSON.parse(saved);
    }
}

// Save timezones to localStorage
function saveTimezones() {
    localStorage.setItem('timezones', JSON.stringify(currentTimezones));
}

// Update all clock displays
function updateClocks() {
    const cards = document.querySelectorAll('.clock-card');
    cards.forEach((card, index) => {
        const timezone = currentTimezones[index];
        if (timezone) {
            updateClock(card, timezone);
        }
    });
}

// Update a single clock
function updateClock(card, timezone) {
    try {
        const now = new Date();
        const formatter = new Intl.DateTimeFormat('en-US', {
            timeZone: timezone,
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false
        });

        const dateFormatter = new Intl.DateTimeFormat('en-US', {
            timeZone: timezone,
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });

        const dayFormatter = new Intl.DateTimeFormat('en-US', {
            timeZone: timezone,
            weekday: 'long'
        });

        const timeString = formatter.format(now);
        const dateString = dateFormatter.format(now);
        const dayString = dayFormatter.format(now);

        const timeDisplay = card.querySelector('.time-display');
        const dateDisplay = card.querySelector('.date-display');
        const dayDisplay = card.querySelector('.day-display');

        if (timeDisplay) timeDisplay.textContent = timeString;
        if (dateDisplay) dateDisplay.textContent = dateString;
        if (dayDisplay) dayDisplay.textContent = dayString;

    } catch (error) {
        console.error(`Error updating timezone ${timezone}:`, error);
    }
}

// Render all clocks
function renderClocks() {
    clocksGrid.innerHTML = '';

    currentTimezones.forEach((timezone, index) => {
        const card = document.createElement('div');
        card.className = 'clock-card';
        card.innerHTML = `
            <div class="timezone-name">${formatTimezoneName(timezone)}</div>
            <div class="time-display">00:00:00</div>
            <div class="date-display">Loading...</div>
            <div class="day-display"></div>
            <button class="btn-remove" onclick="removeTimezone(${index})">Remove</button>
        `;
        clocksGrid.appendChild(card);
    });

    updateClocks();
}

// Format timezone name for display
function formatTimezoneName(timezone) {
    return timezone
        .split('/')
        .pop()
        .replace(/_/g, ' ');
}

// Add a new timezone
function addTimezone() {
    const timezone = timezoneInput.value.trim();

    if (!timezone) {
        showMessage('Please enter a timezone', 'error');
        return;
    }

    // Validate timezone by trying to format a date
    try {
        new Intl.DateTimeFormat('en-US', { timeZone: timezone });
    } catch (error) {
        showMessage(`Invalid timezone: ${timezone}`, 'error');
        timezoneInput.value = '';
        return;
    }

    if (currentTimezones.includes(timezone)) {
        showMessage(`${timezone} is already added`, 'error');
        timezoneInput.value = '';
        return;
    }

    if (currentTimezones.length >= 12) {
        showMessage('Maximum 12 timezones allowed', 'error');
        return;
    }

    currentTimezones.push(timezone);
    saveTimezones();
    renderClocks();
    timezoneInput.value = '';
    showMessage(`${timezone} added successfully!`, 'success');
}

// Remove a timezone
function removeTimezone(index) {
    currentTimezones.splice(index, 1);
    saveTimezones();
    renderClocks();
}

// Reset to default timezones
function resetToDefault() {
    currentTimezones = [...DEFAULT_TIMEZONES];
    saveTimezones();
    renderClocks();
    showMessage('Reset to default timezones', 'success');
}

// Show message to user
function showMessage(message, type) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `${type}-message`;
    messageDiv.textContent = message;
    messageDiv.style.position = 'fixed';
    messageDiv.style.top = '20px';
    messageDiv.style.right = '20px';
    messageDiv.style.zIndex = '1000';
    messageDiv.style.padding = '15px 20px';
    messageDiv.style.borderRadius = '8px';
    messageDiv.style.fontSize = '1em';
    messageDiv.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';

    if (type === 'success') {
        messageDiv.style.background = 'rgba(0, 255, 136, 0.2)';
        messageDiv.style.color = '#00ff88';
        messageDiv.style.border = '1px solid #00ff88';
    } else {
        messageDiv.style.background = 'rgba(255, 107, 107, 0.2)';
        messageDiv.style.color = '#ff6b6b';
        messageDiv.style.border = '1px solid #ff6b6b';
    }

    document.body.appendChild(messageDiv);
    setTimeout(() => messageDiv.remove(), 3000);
}

// Event listeners
addTimezoneBtn.addEventListener('click', addTimezone);
timezoneInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTimezone();
});
resetBtn.addEventListener('click', resetToDefault);

// Initialize on page load
window.addEventListener('load', initClock);

// Common timezone suggestions for reference
const COMMON_TIMEZONES = [
    'UTC',
    'America/New_York',
    'America/Chicago',
    'America/Los_Angeles',
    'Europe/London',
    'Europe/Paris',
    'Europe/Berlin',
    'Asia/Tokyo',
    'Asia/Shanghai',
    'Asia/Hong_Kong',
    'Asia/Singapore',
    'Asia/Bangkok',
    'Asia/Dubai',
    'Australia/Sydney',
    'Australia/Melbourne',
    'Pacific/Auckland',
    'America/Toronto',
    'America/Mexico_City',
    'America/Denver',
    'Asia/Kolkata'
];

// Log common timezones for user reference
console.log('Common timezones you can use:', COMMON_TIMEZONES);
