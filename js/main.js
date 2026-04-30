// main.js
// 네비게이션 상태 및 UI 초기화

document.addEventListener('DOMContentLoaded', () => {
    updateNavigation();
    setupProductPage();
});

function updateNavigation() {
    const navLogin = document.getElementById('nav-login');
    const navSignup = document.getElementById('nav-signup');
    const navDashboard = document.getElementById('nav-dashboard');
    const navLogout = document.getElementById('nav-logout');

    if (isLoggedIn()) {
        if(navLogin) navLogin.style.display = 'none';
        if(navSignup) navSignup.style.display = 'none';
        if(navDashboard) navDashboard.style.display = 'block';
        if(navLogout) navLogout.style.display = 'block';
    } else {
        if(navLogin) navLogin.style.display = 'block';
        if(navSignup) navSignup.style.display = 'block';
        if(navDashboard) navDashboard.style.display = 'none';
        if(navLogout) navLogout.style.display = 'none';
    }
}

function setupProductPage() {
    // 상품 페이지에서 URL 파라미터(type)에 따라 스크롤 이동
    const urlParams = new URLSearchParams(window.location.search);
    const type = urlParams.get('type');
    
    if (type === 'plum') {
        const el = document.getElementById('plum-product');
        if(el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (type === 'pine') {
        const el = document.getElementById('pine-product');
        if(el) el.scrollIntoView({ behavior: 'smooth' });
    }
}
