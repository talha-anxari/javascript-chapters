let dark_mode = localStorage.getItem('dark_mode');
const themeSwitch = document.getElementById('theme_switch');

const enableDark_mode = () => {
    document.body.classList.add('dark-mode');
    localStorage.setItem('dark_mode', 'enabled');
}

const disableDark_mode = () => {
    document.body.classList.remove('dark-mode');
    localStorage.setItem('dark_mode', 'disabled');
}

themeSwitch.addEventListener('click', () => {
    dark_mode = localStorage.getItem('dark_mode'); // Update the value of dark_mode
    dark_mode !== 'enabled' ? enableDark_mode() : disableDark_mode();
});

// Apply the saved theme on page load
window.addEventListener('load', () => {
    dark_mode = localStorage.getItem('dark_mode');
    if (dark_mode === 'enabled') {
        enableDark_mode();
    } else {
        disableDark_mode();
    }
});
