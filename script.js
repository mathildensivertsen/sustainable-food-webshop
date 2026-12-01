const menuToggle = document.querySelector('.menu-toggle')
const menuClose = document.querySelector('.menu-close')
const mainMenu = document.getElementById('main-menu')

menuToggle.addEventListener('click', () => {
    mainMenu.classList.add('is-open')
    menuToggle.setAttribute('aria-expanded', 'true')
})

menuClose.addEventListener('click', () => {
    mainMenu.classList.remove('is-open')
    menuToggle.setAttribute('aria-expanded', 'false')
})

