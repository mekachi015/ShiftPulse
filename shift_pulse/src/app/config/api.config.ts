const HOST = typeof window === 'undefined' ? 'localhost' : window.location.hostname;

export const API_URL = `http://${HOST}:8080/api`;
