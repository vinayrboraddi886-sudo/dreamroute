/* ============================================================
   api.js — Connects your HTML pages to Django database
   ============================================================ */

const DJANGO_API = 'http://127.0.0.1:8000/api';

async function apiCall(endpoint, method = 'GET', body = null) {
    try {
        const options = {
            method: method,
            headers: { 'Content-Type': 'application/json' },
        };
        if (body) options.body = JSON.stringify(body);
        const response = await fetch(DJANGO_API + endpoint, options);
        const data     = await response.json();
        return data;
    } catch (error) {
        console.error('API Error:', error);
        return { success: false, error: 'Cannot connect to Django server!' };
    }
}

// ── Get all destinations ──
async function apiGetDestinations(category = 'all') {
    let url = '/destinations/';
    if (category !== 'all') url += `?category=${category}`;
    return await apiCall(url);
}

// ── Get all packages ──
async function apiGetPackages() {
    return await apiCall('/packages/');
}

// ── Submit booking ──
async function apiSubmitBooking(formData) {
    return await apiCall('/bookings/', 'POST', formData);
}

// ── Get reviews ──
async function apiGetReviews() {
    return await apiCall('/reviews/');
}

// ── Submit review ──
async function apiSubmitReview(reviewData) {
    return await apiCall('/reviews/', 'POST', reviewData);
}

// ── AI recommendation ──
async function apiGetRecommendations(budget_inr, interest, duration_days) {
    return await apiCall('/recommend/', 'POST', {
        budget_inr, interest, duration_days
    });
}

// ── Login ──
async function apiLogin(email, password) {
    return await apiCall('/login/', 'POST', { email, password });
}

// ── Register ──
async function apiRegister(name, email, phone, password) {
    return await apiCall('/register/', 'POST', { name, email, phone, password });
}

// ── Save session ──
function saveSession(user) {
    localStorage.setItem('avp_user', JSON.stringify(user));
}
function getSession() {
    return JSON.parse(localStorage.getItem('avp_user') || 'null');
}
function clearSession() {
    localStorage.removeItem('avp_user');
}
function isLoggedIn() {
    return getSession() !== null;
}