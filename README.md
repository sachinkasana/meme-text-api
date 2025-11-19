# Meme Text API

A simple Node.js + Express API that returns funny 2-line meme text based on a topic using the Google Gemini API.

## Features

- Generates funny meme text (top and bottom text) using Gemini AI.
- Built with Node.js and Express.
- Modular project structure.
- Input validation and error handling.
- Automated tests with Jest.

## Prerequisites

- Node.js (v14 or higher)
- Google Gemini API Key

## Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd meme-generator
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables:**
    Create a `.env` file in the root directory and add your Gemini API key:
    ```env
    PORT=3000
    GEMINI_API_KEY=your_gemini_api_key_here
    ```

## Usage

### Development Server
Run the server in development mode with nodemon:
```bash
npm run dev
```

### Production Server
Start the server:
```bash
npm start
```

### API Endpoints

#### `GET /meme`

Generates meme text for a given topic.

**Query Parameters:**
- `topic` (required): The topic for the meme.

**Example Request:**
```bash
curl "http://localhost:3000/meme?topic=coding"
```

**Example Response:**
```json
{
  "topText": "When you write code",
  "bottomText": "And it works on the first try"
}
```

## Testing

Run unit and integration tests:
```bash
npm test
```

## Deployment

### Vercel
1.  Install Vercel CLI: `npm i -g vercel`
2.  Run `vercel` and follow the prompts.
3.  Add `GEMINI_API_KEY` in Vercel project settings.

### Render
1.  Connect your GitHub repo to Render.
2.  Create a new Web Service.
3.  Set Build Command: `npm install`
4.  Set Start Command: `npm start`
5.  Add `GEMINI_API_KEY` in Environment Variables.
