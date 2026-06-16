document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('.nav-links button').classList.add('active');
});

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');

    document.querySelectorAll('.nav-links button').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}