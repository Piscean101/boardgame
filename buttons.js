const menuButton = document.getElementById('menu-btn');
const mainMenu = document.getElementById('main-menu');
const hiddenMenu = document.getElementById('hidden-menu');

menuButton.addEventListener("click", () => {
    hiddenMenu.classList.toggle('hidden');
    mainMenu.classList.toggle('hidden');
    menuButton.classList.toggle('showing');
    menuButton.innerText == '- MENU -' ? menuButton.innerText = 'RETURN >' : menuButton.innerText = '- MENU -';
})