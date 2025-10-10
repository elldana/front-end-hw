// ==== ЭЛЕМЕНТЫ ====
const profileContainer = document.getElementById('profileContainer');
const profileMenu = document.getElementById('profileMenu');

// ==== ПРОВЕРКА ПОЛЬЗОВАТЕЛЯ ====
function getUser() {
    return JSON.parse(localStorage.getItem('user'));
}

// ==== НАЖАТИЕ НА ПРОФИЛЬ ====
if (profileContainer) {
    const profileMenu = document.getElementById('profileMenu');

    profileContainer.addEventListener('click', () => {
        const user = getUser();
        const isLoggedIn = localStorage.getItem('isLoggedIn');

        if (!user || !isLoggedIn) {
            window.location.href = "/registration/login.html";
        } else {
            profileMenu.style.display = (profileMenu.style.display === 'flex') ? 'none' : 'flex';
        }
    });
}

// ==== ВЫХОД ====
function logout() {
    localStorage.removeItem('isLoggedIn'); 
    alert("Вы вышли из аккаунта!");
    profileMenu.style.display = 'none';
    document.getElementById('profileName').textContent = "Profile";
}

// ==== ЗАКРЫТИЕ МЕНЮ ПРИ КЛИКЕ ВНЕ ====
document.addEventListener('click', (event) => {
    if (!profileContainer.contains(event.target)) {
        profileMenu.style.display = 'none';
    }
});

// ==== ПРОВЕРКА ВХОДА ПРИ ЗАГРУЗКЕ ====
window.addEventListener('load', () => {
    const user = getUser();
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    const profileName = document.getElementById('profileName');

    if (user && isLoggedIn) {
        profileName.textContent = user.username;
    } else {
        profileName.textContent = "Profile";
    }
});

function createAccount() {
            const username = document.getElementById('newUsername').value.trim();
            const password = document.getElementById('newPassword').value.trim();

            if (username === "" || password === "") {
                alert("Заполните все поля!");
                return;
            }

            const user = { username, password };
            localStorage.setItem('user', JSON.stringify(user));
            localStorage.setItem('isLoggedIn', 'true');

            alert("Регистрация успешна!");
            window.location.href = "../index.html";
}

const loginBtn = document.getElementById("loginBtn");
if (loginBtn) {
    loginBtn.addEventListener("click", () => {
        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();
        const savedUser = JSON.parse(localStorage.getItem("user"));
        const errorMessage = document.getElementById("errorMessage");

        if (savedUser && username === savedUser.username && password === savedUser.password) {
            localStorage.setItem("isLoggedIn", "true");
            alert("Добро пожаловать, " + username + "!");
            window.location.href = "../index.html"; 
        } else {
            if (errorMessage) errorMessage.style.display = "block";
        }
    });
}
