# Quick Notes

Quick Notes is a one-page note-taking app. Write a note, save it, and see it appear in the list without refreshing the page. Notes are stored in a local SQLite database, so they remain available after the Flask server restarts.

![Quick Notes screenshot](screenshot.png)

> Before submitting: run the app, take a screenshot of the page, save it in this project folder as `screenshot.png`, and commit it to GitHub.

## Built with

- Python and Flask
- SQLite
- HTML, CSS and JavaScript (`fetch`)

## Requirements

- Python 3.10 or newer
- Visual Studio Code (or another editor)

## Run on Windows (PowerShell)

Open this project folder in VS Code. Select **Terminal → New Terminal**, then run:

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python app.py
```

If PowerShell blocks activation, you can skip activation and run:

```powershell
.venv\Scripts\python -m pip install -r requirements.txt
.venv\Scripts\python app.py
```

Open http://127.0.0.1:5000 in your browser.

Keep the terminal running while using the app. Press `Ctrl+C` in the terminal to stop the server.

## Run on macOS / Linux

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python app.py
```

Open http://127.0.0.1:5000.

## API

| Method | Path | Description |
|---|---|---|
| GET | `/notes` | Returns all notes as a JSON list, newest first. |
| POST | `/notes` | Saves a note sent as JSON: `{"text": "Your note"}`. |

A successful save returns HTTP `201`. Invalid, empty, or over-1000-character notes return HTTP `400` with an error message. The server trims spaces at the beginning and end of notes.

## Database and timestamps

The app creates `notes.db` beside `app.py` automatically. It uses SQLite parameter placeholders (`?`) when inserting note text. Notes are ordered by their increasing ID in descending order, so the newest note appears first.

SQLite's `CURRENT_TIMESTAMP` is stored and displayed as UTC. The page labels the timestamp accordingly.

## Test the API

With the Flask server running, open a second VS Code terminal in this folder and run:

```powershell
python check_notes.py
```

Then test persistence:

1. Stop the Flask server with `Ctrl+C`.
2. Start it again with `python app.py`.
3. Run:

```powershell
python check_notes.py --after-restart
```

The checker creates test notes beginning with `check-`. You can delete those notes from the `notes` table if desired.

## Project structure

```text
quick_notes_project/
├── app.py
├── notes.db              # created automatically when the app runs
├── requirements.txt
├── check_notes.py
├── templates/
│   └── index.html
└── static/
    ├── app.js
    └── style.css
```

## What I learned

- How a browser sends and receives JSON using `fetch()`.
- How Flask handles GET and POST API requests.
- How to create and query a persistent SQLite database.
- Why input must be validated on the server.
- How to update a page without reloading it.

## Credits

Starter task materials provided for the VirtualWorks Full Stack Development internship practice task.
