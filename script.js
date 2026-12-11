/* ---------- Meny ---------- */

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

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        mainMenu.classList.remove('is-open')
        menuToggle.setAttribute('aria-expanded', 'false')
    }
})

/* ---------- Handlekurv ----------- */

const cart = []
const cartCount = document.getElementById('cart-count')
const cartButton = document.getElementById('cart-button')
const addButtons = document.querySelectorAll('.button-basket')

function updateCart() {
    cartCount.textContent = cart.length
    cartButton.setAttribute('aria-label', 'Shopping basket, ' + cart.length + ' items')
}

addButtons.forEach(button => {
    button.addEventListener('click', () => {
        cart.push(cart.length)
        updateCart()
    })
})

/* ---------- Kontaktskjema ---------- */
const contactForm = document.getElementById('contact-form')
const contactName = document.getElementById('contact-name')
const contactNameError = document.getElementById('contact-name-error')
const contactEmail = document.getElementById('contact-email')
const contactEmailError = document.getElementById('contact-email-error')
const contactMessage = document.getElementById('contact-message')
const contactMessageError = document.getElementById('contact-message-error')
const contactSuccess = document.getElementById('contact-success')

if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault()

        const name = contactName.value.trim()
        const email = contactEmail.value.trim()
        const message = contactMessage.value.trim()

        let isValid = true
        contactSuccess.textContent = ''

        if (name === '') {
            contactNameError.textContent = 'Please enter your first name.'
            isValid = false
        } else {
            contactNameError.textContent = ''
        }

        if (email === '' || !email.includes('@')|| !email.includes('.')) {
            contactEmailError.textContent = 'Please enter a valid e-mail address.'
            isValid = false
        } else {
            contactEmailError.textContent = ''
        }

         if (message === '') {
            contactMessageError.textContent = 'Please write a message'
            isValid = false
        } else {
            contactMessageError.textContent = ''
        }

        if (isValid) {
            contactSuccess.textContent = 'Thank you! We will get back to you soon.'
            contactForm.reset()
        }
    })
}


/* ---------- Nyhetsbrev i footer ---------- */

const newsletterForm = document.getElementById('newsletter-form')
const newsletterName = document.getElementById('newsletter-name')
const newsletterNameError = document.getElementById('newsletter-name-error')
const newsletterEmail = document.getElementById('newsletter-email')
const newsletterEmailError = document.getElementById('newsletter-email-error')
const newsletterSuccess = document.getElementById('newsletter-success')

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (event) => {
        event.preventDefault()

        const name = newsletterName.value.trim()
        const email = newsletterEmail.value.trim()

        let isValid = true
        newsletterSuccess.textContent = ''

         if (name === '') {
            newsletterNameError.textContent = 'Please enter your first name.'
            isValid = false
        } else {
            newsletterNameError.textContent = ''
        }

        if (email === '' || !email.includes('@')|| !email.includes('.')) {
            newsletterEmailError.textContent = 'Please enter a valid e-mail address.'
            isValid = false
        } else {
           newsletterEmailError.textContent = ''
        }

        if (isValid) {
            newsletterSuccess.textContent = 'Thank you for signing up!'
            newsletterForm.reset()
        }
    })
}

