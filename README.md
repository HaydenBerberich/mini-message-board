# Mini Message Board

A small message board built with **Node.js**, **Express 5**, and **EJS**. Users can view messages, submit a new message, and open an individual message to see its details.

## Features

- Display all messages on the home page
- Submit a message with an author name and message text
- Generate a unique ID for each message
- View an individual message on its own page
- Render pages with EJS templates
- Handle form submissions with Express URL-encoded middleware

## Built With

- Node.js
- Express 5
- EJS
- JavaScript (ES modules)

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) and npm

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/HaydenBerberich/mini-message-board.git
   ```

2. Navigate into the project directory:

   ```bash
   cd mini-message-board
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the server:

   ```bash
   npm start
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Routes

| Method | Route | Description |
| --- | --- | --- |
| GET | `/` | Display all messages |
| GET | `/new` | Display the new message form |
| POST | `/new` | Add a message and redirect to the home page |
| GET | `/:messageId` | Display an individual message |

## Project Structure

```text
mini-message-board/
├── app.js
├── package.json
├── routes/
│   └── indexRouter.js
└── views/
    ├── index.ejs
    ├── form.ejs
    └── message.ejs
```

## Notes

Messages are currently stored in an in-memory array, so they are reset when the server restarts. The project does not use a database yet.
