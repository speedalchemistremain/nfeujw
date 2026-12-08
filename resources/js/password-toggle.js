// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
document.querySelectorAll('[data-password-toggle]').forEach((toggle) => {
    const input = document.getElementById(toggle.dataset.passwordToggle);
    toggle.closest('label').hidden = false;
    toggle.addEventListener('change', () => {
        input.type = toggle.checked ? 'text' : 'password';
    });
});
