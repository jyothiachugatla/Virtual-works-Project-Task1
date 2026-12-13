from pathlib import Path
import sqlite3

from flask import Flask, jsonify, render_template, request

app = Flask(__name__)
DB_PATH = Path(__file__).with_name("notes.db")


def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    with get_db() as conn:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS notes (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                text TEXT NOT NULL,
                created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            )
        """)


@app.get("/")
def home():
    return render_template("index.html")


@app.get("/notes")
def get_notes():
    with get_db() as conn:
        rows = conn.execute(
            "SELECT id, text, created_at FROM notes ORDER BY id DESC"
        ).fetchall()
    return jsonify([dict(row) for row in rows]), 200


@app.post("/notes")
def create_note():
    if not request.is_json:
        return jsonify({"error": 'Send JSON like {"text": "..."}'}), 400

    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": 'Send JSON like {"text": "..."}'}), 400

    note_text = data.get("text")
    if not isinstance(note_text, str) or not note_text.strip():
        return jsonify({"error": "Write something before saving."}), 400

    note_text = note_text.strip()
    if len(note_text) > 1000:
        return jsonify({"error": "Notes can be at most 1000 characters."}), 400

    with get_db() as conn:
        cursor = conn.execute(
            "INSERT INTO notes (text) VALUES (?)",
            (note_text,)
        )
        row = conn.execute(
            "SELECT id, text, created_at FROM notes WHERE id = ?",
            (cursor.lastrowid,)
        ).fetchone()

    return jsonify(dict(row)), 201


# Create the database/table whenever the app starts.
init_db()

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
