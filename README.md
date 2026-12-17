# IncidentDesk

A MERN app for logging and tracking server and cloud incidents.

## Features
- Create, view, edit and delete incidents
- Track status: Open, Investigating, Resolved
- Search by title or service, filter by status and severity
- Live counts by status
- Server-side validation and 8 API integration tests

## Tech stack
- **Frontend:** React, Vite
- **Backend:** Node.js, Express
- **Database:** MongoDB Atlas, Mongoose
- **Testing:** Node.js built-in test runner

## Screenshots
![Dashboard](screenshots/dashboard.png)
![Editing an incident](screenshots/edit.png)
![Search and filters](screenshots/filter.png)
![Passing tests](screenshots/tests.png)

## Project structure
```
client/             React frontend
  src/components/   UI components
  src/api.js        API calls
server/             Express backend
  src/config/       Database connection
  src/models/       Mongoose schema
  src/controllers/  Request logic
  src/routes/       API routes
  src/middleware/   Error handling
  test/             Integration tests
```

## Running locally
You need Node.js (developed on v24) and a MongoDB connection string.

```bash
git clone https://github.com/havelisakshi-source/incident-desk.git
cd incident-desk/server
npm install
```

Create `server/.env`:
```
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:
```bash
npm run dev
```

In a second terminal, from `incident-desk`:
```bash
cd client
npm install
npm run dev
```

Open http://localhost:5173. To run the tests, use `npm test` inside `server`. They use a separate `incidentdesk_test` database.

## API
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/incidents` | List (supports `search`, `status`, `severity`) |
| GET | `/api/incidents/stats` | Counts by status |
| POST | `/api/incidents` | Create |
| PATCH | `/api/incidents/:id` | Update |
| DELETE | `/api/incidents/:id` | Delete |

## How I used Code0
I used the Code0 VS Code extension with OpenRouter's free models.

### 1. Understanding the data flow
- **Task:** Trace what happens when an incident's status changes, from the dropdown to the counter.
- **How it helped:** It walked through `IncidentList.jsx`, `App.jsx` and `api.js`.
- **What I verified:** I confirmed the `PATCH` and the two follow-up `GET`s in Firefox DevTools. Code0 described the two fetches as separate steps, but the code sends them in parallel using `Promise.all`.
- **Outcome:** I understood how the UI stays in sync with the database.

### 2. Finding a missing test case
- **Task:** Find edge cases my API tests didn't cover.
- **How it helped:** It suggested three, including validation during updates, and wrote the test I chose.
- **What I verified:** Omitting fields is valid in a PATCH, so I narrowed its suggestion to the real risk: a title containing only spaces. I reviewed the diff and ran the suite. I also disabled `runValidators`, saw the test fail, then restored it and saw all tests pass.
- **Outcome:** A test proving that a blank title is rejected and the stored data doesn't change.

### 3. Debugging a stale error message
- **Task:** After a backend restart, incidents loaded but the old error message stayed on screen.
- **How it helped:** It found that `load()` set the error on failure and never cleared it on success.
- **What I verified:** Code0 suggested clearing the error before the request. I moved it to after `Promise.all`, so it is cleared only when both requests succeed.
- **Outcome:** A one-line fix in commit `e022c44`.

## Other AI assistance
I also used Claude for planning, guidance and much of the initial code, which I ran, tested and studied.

## Problem and workflow
When a service breaks, incident details often get scattered across chats and messages. IncidentDesk keeps them in one place:

1. Log the incident with its service and severity (it starts as Open)
2. Move it to Investigating once someone is working on it
3. Mark it Resolved when it's fixed
4. Use search, filters and the status counts to see what still needs attention

## Known limitations
- No authentication, so anyone who can reach the app can edit or delete incidents
- No pagination, so all matching incidents load at once
- No history of who changed an incident or what changed
- Updates from other users don't appear until the data is fetched again
- Automated tests cover the backend API only; the frontend was tested manually
- Designed to run locally; it isn't deployed
