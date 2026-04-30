// auth.js
// LocalStorage 기반 로그인/회원가입 모의(Mocking) 로직

const USERS_KEY = 'fn_users';
const CURRENT_USER_KEY = 'fn_currentUser';

function getUsers() {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
}

function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function isLoggedIn() {
    return localStorage.getItem(CURRENT_USER_KEY) !== null;
}

function handleSignup(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    let users = getUsers();
    const existingUser = users.find(u => u.email === email);
    
    if (existingUser) {
        alert('이미 가입된 이메일입니다.');
        return;
    }

    const newUser = { id: Date.now(), name, email, password };
    users.push(newUser);
    saveUsers(users);

    alert('회원가입이 완료되었습니다. 로그인 페이지로 이동합니다.');
    window.location.href = 'login.html';
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        localStorage.setItem(CURRENT_USER_KEY, JSON.stringify({
            id: user.id,
            name: user.name,
            email: user.email
        }));
        alert('로그인 성공! 대시보드로 이동합니다.');
        window.location.href = 'dashboard.html';
    } else {
        alert('이메일 또는 비밀번호가 일치하지 않습니다.');
    }
}

function logout(e) {
    if(e) e.preventDefault();
    localStorage.removeItem(CURRENT_USER_KEY);
    alert('로그아웃 되었습니다.');
    window.location.href = 'index.html';
}
