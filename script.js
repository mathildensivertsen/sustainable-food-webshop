const menuToggle = document.querySelector('.menu-toggle')
const menuClose = document.querySelector('.menu-close')
const mainMenu = document.getElementById('main-menu')
const cart = []
const cartCount = document.getElementById('cart-count')
const cartButton = document.getElementById('cart-button')
const addButtons = document.querySelectorAll('.button-basket')

menuToggle.addEventListener('click', () => {
    mainMenu.classList.add('is-open')
    menuToggle.setAttribute('aria-expanded', 'true')
})

menuClose.addEventListener('click', () => {
    mainMenu.classList.remove('is-open')
    menuToggle.setAttribute('aria-expanded', 'false')
})

function updateCart() {
    cartCount.textContent = cart.length
    cartButton.setAttribute('aria-label', 'Shopping basket, ' + cart.length + ' items')
}

addButtons.forEach(button => {
    button.addEventListener('click', () => {
        cart.push(cart.length)
        updateCart ()
    })
})