const root = document.documentElement;
const changeTheme = document.querySelector('#change-theme-button')

changeTheme.addEventListener('click', function() {
    const isDark = root.dataset.theme === 'dark';

    if (isDark) {
        delete root.dataset.theme;
        changeTheme.textContent = 'Dark Mode';
    } else {
        root.dataset.theme = 'dark';
        changeTheme.textContent = 'Light Mode';
    }
})