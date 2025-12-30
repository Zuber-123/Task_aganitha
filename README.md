# Pastebin‑Lite

Simple paste sharing service implemented according to the attached take‑home assignment PDF. Create text pastes, receive a short link, and optionally set an expiry.

## Features
- Create a paste with optional title
- Short ID and shareable URL
- Optional expiry (never, 10m, 1h, 1d)
- View pastes in the browser or via API
- Minimal, file‑based storage with automatic expiry purge

## Tech Stack
- Node.js with Express
- EJS templates for server‑rendered pages
- dotenv for environment configuration

## Getting Started
1. Install Node.js 18+  
2. Install dependencies:
   ```
   npm install
   ```
3. Configure environment:
   - Edit `.env` if needed:
     ```
     PORT=3000
     BASE_URL=http://localhost:3000
     ```
4. Run the server:
   ```
   npm start
   ```
5. Open the app:  
   http://localhost:3000/

## Usage
- Create a new paste on the homepage. Choose an expiry and submit. You will be redirected to the paste view page with a shareable link.
- API:
  - Create:
    ```
    POST /api/pastes
    Content-Type: application/json

    {
      "content": "hello world",
      "title": "greeting",
      "expireSeconds": 600
    }
    ```
    Response:
    ```
    201 Created
    {
      "id": "AbCd1234",
      "url": "http://localhost:3000/p/AbCd1234"
    }
    ```
  - Retrieve:
    ```
    GET /api/pastes/:id
    ```
    Response:
    ```
    200 OK
    {
      "id": "AbCd1234",
      "title": "greeting",
      "content": "hello world",
      "createdAt": 1730000000000,
      "expiresAt": 1730000600000
    }
    ```
    Returns `404` if not found or expired.

## Environment
- `PORT`: Server port
- `BASE_URL`: Public base URL used for share links
- Default values are set in [.env](file:///c:/Users/dell/Desktop/task_aganitha/.env).

## Storage
- File located at [pastes.json](file:///c:/Users/dell/Desktop/task_aganitha/data/pastes.json) holds all pastes.
- Expired pastes are purged every minute.

## Project Structure
- Server entry: [server.js](file:///c:/Users/dell/Desktop/task_aganitha/server.js)
- Views: [views](file:///c:/Users/dell/Desktop/task_aganitha/views/)
- Static assets: [public](file:///c:/Users/dell/Desktop/task_aganitha/public/)
- Data: [data](file:///c:/Users/dell/Desktop/task_aganitha/data/)
- Config: [.env](file:///c:/Users/dell/Desktop/task_aganitha/.env)
- Package: [package.json](file:///c:/Users/dell/Desktop/task_aganitha/package.json)

## Notes
- Input validation requires non‑empty content.
- Title is optional.
- Setting `expireSeconds=0` creates a non‑expiring paste.
- If `BASE_URL` changes, existing share links continue to work when accessed with the current base.

