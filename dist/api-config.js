const isLocalDevelopment = ['localhost', '127.0.0.1'].includes(window.location.hostname);
window.QUICKSCAN_API_BASE_URL = isLocalDevelopment ? 'http://127.0.0.1:3000' : '';
