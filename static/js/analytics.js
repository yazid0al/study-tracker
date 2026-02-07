// ========================================
// ANALYTICS.JS - Charts & Data
// ========================================

let dailyChart = null;
let breakdownChart = null;
let currentPeriod = 'week';

document.addEventListener('DOMContentLoaded', function () {
    setupEventListeners();
    loadAnalyticsData('week');
});

function setupEventListeners() {
    // Period buttons
    document.querySelectorAll('.period-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            document.querySelectorAll('.period-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const period = this.dataset.period;
            currentPeriod = period;

            if (period === 'custom') {
                document.getElementById('customDateRange').style.display = 'block';
            } else {
                document.getElementById('customDateRange').style.display = 'none';
                loadAnalyticsData(period);
            }
        });
    });

    // Apply custom date range
    document.getElementById('applyDateRange')?.addEventListener('click', function () {
        const startDate = document.getElementById('startDate').value;
        const endDate = document.getElementById('endDate').value;

        if (startDate && endDate) {
            loadAnalyticsData('custom', startDate, endDate);
        }
    });

    // Set default dates for custom range
    const today = new Date();
    const weekAgo = new Date(today);
    weekAgo.setDate(weekAgo.getDate() - 7);

    document.getElementById('endDate').value = today.toISOString().split('T')[0];
    document.getElementById('startDate').value = weekAgo.toISOString().split('T')[0];
}

async function loadAnalyticsData(period, startDate = null, endDate = null) {
    let url = `${analyticsDataUrl}?period=${period}`;
    if (period === 'custom' && startDate && endDate) {
        url += `&start=${startDate}&end=${endDate}`;
    }

    try {
        const response = await fetch(url);
        const data = await response.json();

        updateSummary(data.summary);
        updateDailyChart(data.labels, data.data);
        updateBreakdownChart(data.breakdown);
    } catch (error) {
        console.error('Failed to load analytics:', error);
    }
}

function updateSummary(summary) {
    document.getElementById('totalHours').textContent = summary.total_hours;
    document.getElementById('sessionCount').textContent = summary.session_count;
    document.getElementById('avgSession').textContent = summary.avg_session_minutes;
}

function updateDailyChart(labels, data) {
    const ctx = document.getElementById('dailyChart').getContext('2d');

    // Get theme colors
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const gridColor = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)';
    const textColor = isDark ? '#94a3b8' : '#64748b';

    if (dailyChart) {
        dailyChart.destroy();
    }

    dailyChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Study Time (minutes)',
                data: data,
                backgroundColor: 'rgba(99, 102, 241, 0.7)',
                borderColor: 'rgba(99, 102, 241, 1)',
                borderWidth: 2,
                borderRadius: 8,
                hoverBackgroundColor: 'rgba(139, 92, 246, 0.8)'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: gridColor
                    },
                    ticks: {
                        color: textColor
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: textColor
                    }
                }
            }
        }
    });
}

function updateBreakdownChart(breakdown) {
    const ctx = document.getElementById('breakdownChart').getContext('2d');

    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const textColor = isDark ? '#f1f5f9' : '#1a1a2e';

    if (breakdownChart) {
        breakdownChart.destroy();
    }

    breakdownChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Stopwatch', 'Timer'],
            datasets: [{
                data: [breakdown.stopwatch, breakdown.timer],
                backgroundColor: [
                    'rgba(16, 185, 129, 0.8)',
                    'rgba(99, 102, 241, 0.8)'
                ],
                borderColor: [
                    'rgba(16, 185, 129, 1)',
                    'rgba(99, 102, 241, 1)'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: textColor,
                        padding: 20
                    }
                }
            },
            cutout: '60%'
        }
    });
}

// Re-render charts when theme changes
const observer = new MutationObserver(function (mutations) {
    mutations.forEach(function (mutation) {
        if (mutation.attributeName === 'data-theme') {
            loadAnalyticsData(currentPeriod);
        }
    });
});

observer.observe(document.documentElement, { attributes: true });
