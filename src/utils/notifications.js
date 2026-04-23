export function requestNotificationPermission() {
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
  }
}

export function isNotificationEnabled() {
  return 'Notification' in window && Notification.permission === 'granted';
}

export function sendNotification(title, body, icon = '🔥') {
  if (!isNotificationEnabled()) return;
  try {
    new Notification(title, { body, icon });
  } catch {
    // fallback for mobile
    if (navigator.serviceWorker?.ready) {
      navigator.serviceWorker.ready.then(reg => {
        reg.showNotification(title, { body });
      });
    }
  }
}

// Schedule periodic reminders
let waterInterval = null;
let workoutTimeout = null;

export function startReminders(waterTitle, waterBody, workoutTitle, workoutBody) {
  stopReminders();

  // Water reminder every 90 minutes
  waterInterval = setInterval(() => {
    sendNotification(waterTitle, waterBody);
  }, 90 * 60 * 1000);

  // Workout reminder at 5 PM if not reminded today
  const now = new Date();
  const target = new Date();
  target.setHours(17, 0, 0, 0);
  if (target > now) {
    const delay = target - now;
    workoutTimeout = setTimeout(() => {
      sendNotification(workoutTitle, workoutBody);
    }, delay);
  }
}

export function stopReminders() {
  if (waterInterval) clearInterval(waterInterval);
  if (workoutTimeout) clearTimeout(workoutTimeout);
  waterInterval = null;
  workoutTimeout = null;
}
