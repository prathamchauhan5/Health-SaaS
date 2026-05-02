export async function registerServiceWorker(): Promise<void> {
  if (!('serviceWorker' in navigator)) {
    return
  }

  await navigator.serviceWorker.register('/sw.js')
}

export async function requestNotificationPermission(): Promise<NotificationPermission> {
  if (!('Notification' in window)) {
    return 'denied'
  }

  if (Notification.permission !== 'default') {
    return Notification.permission
  }

  return Notification.requestPermission()
}

export async function notifyNewPatientAdded(): Promise<void> {
  if (!('Notification' in window) || Notification.permission !== 'granted') {
    return
  }

  const registration = await navigator.serviceWorker.ready
  await registration.showNotification('New patient added', {
    body: 'A new patient record has been created.',
    tag: 'patient-created',
  })
}
