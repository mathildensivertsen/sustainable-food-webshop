const chatForm = document.getElementById('chat-form')
const chatInput = document.getElementById('chat-input')
const chatLog = document.getElementById('chat-log')
const chatStatus = document.getElementById('chat-status')

const messages = [
    {
        role: 'system',
        content: 'You are an AI customer service assistant for FRAM, a sustainable food delivery service in Norway. You will answer customer questions regarding topics such as products, delivery, ordering, how to get in touch (i.e., the contact form), newsletters, the farms involved, and so on. Always greet the user in the first message and let them know you are an AI assistant. Please respond in a friendly, concise, and simple manner; maintain a service-oriented approach; and always reply in the same language as the customers latest message. If the question is not related to FRAM, politely say that you can only help with questions about FRAM. If you do not know the answer, say so and refer the customer to the contact form.'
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
    getReply()
})

async function getReply() {
    chatStatus.textContent = ''
    chatStatus.classList.remove('is-error')

    const typing = document.createElement('li')
    typing.className = 'chat-message chat-message--bot'
    typing.innerHTML = '<span class="chat-sender">FRAM</span><p class="chat-bubble typing-dots"><span></span><span></span><span></span></p>'
    chatLog.appendChild(typing)

    try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + API_KEY
            },
            body: JSON.stringify({
                model: 'gpt-6-luna',
                messages: messages
            })
        })

        if (!response.ok) {
            throw new Error('HTTP ' + response.status)
        }

        const data = await response.json()
        const reply = data.choices[0].message.content

        typing.remove()
        addMessage(reply, 'bot')
        messages.push({ role: 'assistant', content: reply })
    } catch (error) {
        typing.remove()
        chatStatus.textContent = 'Failed to connect. Wait and try again later.'
        chatStatus.classList.add('is-error')
    }
}

chatInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault()
        chatForm.requestSubmit()
    }
})