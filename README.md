# FRAM – Sustainable Food Delivery Webshop

A website for FRAM, a fictional Norwegian food delivery service that connects customers with fresh produce from local farms. Built as a project exam in the course Frontend Essentials, based on a provided Figma design.

The site has four pages: a home page, a product page with a map of partner farms, a contact form, and a chatbot connected to the OpenAI API.

## Setup and installation

1. Clone the repository:
   ```
   git clone https://github.com/mathildenoviksivertsen/sustainable-food-webshop.git
   ```
2. Open the folder in VS Code.

No installation, Node.js or npm is needed.

### API key (for the chatbot)

The API key is NOT included in the repository.

1. Copy `config.example.js` and name the copy `config.js`.
2. Open `config.js` and replace the placeholder with your own key:
   ```javascript
   const API_KEY = 'your-key-here'
   ```
3. `config.js` is listed in `.gitignore`. Never commit it.

## Running locally

Open `index.html` in a browser, for example with `open index.html` on the terminal.

The embedded map may not load when the page is opened as a file. If so, start a local server in the project folder:

```
python3 -m http.server 8000
```

and open `http://localhost:8000`.

## Usage

- Use the menu (top left) to go to Products, Chat or Contact.
- Press "Add to basket" on a product to increase the number in the basket icon.
- Fill in the contact form or the newsletter form in the footer. Errors are shown under the fields.
- Write a message in the chat to talk to the FRAM assistant.

## Known limitations

- The basket only counts items. It does not show what is in it, and it resets when the page changes.
- Checkout is a placeholder, since it is not part of the assignment.
- The forms do not send data. Email validation only checks for `@` and `.`.
- Header, footer and menu are copied into every HTML file.
- The API key is used in browser code and can be seen in DevTools. This is for learning only and should not be used in production.
- The Google map is third-party content and can set cookies.
- The AI chatbot can give wrong answers and messages are sent to OpenAI. As the website is not a working website, the bot will not be able to answer realistically about products og services .

## Future improvements

- A checkout page and a basket that shows and remembers items
- Stronger email validation (accurate placement of @ and . etc.)
- Splitting the CSS into several files
- Reusing header and footer instead of copying them

## Resources

- Frontend Essentials course material and the Figma design
- Google Fonts (Arimo, Frank Ruhl Libre) and Google Maps embed
- OpenAI API 
- Browser DevTools
- Claude 

## License

MIT