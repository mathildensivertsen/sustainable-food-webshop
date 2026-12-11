const chatForm = document.getElementById('chat-form')
const chatInput = document.getElementById('chat-input')
const chatLog = document.getElementById('chat-log')
const chatStatus = document.getElementById('chat-status')

const messages = [
    {
        role: 'system',
        content: 'You are an AI customer service assistant for FRAM, a sustainable food delivery service in Norway. You will answer customer questions regarding topics such as products, delivery, ordering, how to get in touch (i.e., the contact form), newsletters, the farms involved, and so on. Please respond in a friendly, concise, and simple manner; maintain a service-oriented approach; and reply in the same language used by the user. If the question is not related to FRAM, politely say that you can only help with questions about FRAM. If you do not know the answer, say so and refer the customer to the contact form.'
    }
]

function addMessage(text, sender) {
    const li = document.createElement('li')
    li.className = 'chat-message chat-message--' + sender

    const p = document.createElement('p')
    p.className = 'chat-bubble'
    p.textContent = text

    if (sender === 'bot') {
        const span = document.createElement('span')
        span.className = 'chat-sender'
        span.textContent = 'FRAM'
        li.appendChild(span)
    }

    li.appendChild(p)
    chatLog.appendChild(li)
}

chatForm.addEventListener('submit', (event) => {
    event.preventDefault()

    const text = chatInput.value.trim()

    if (text === '') {
        return
    }
    addMessage(text, 'user')
    messages.push({ role: 'user', content: text })

    chatInput.value = ''
})