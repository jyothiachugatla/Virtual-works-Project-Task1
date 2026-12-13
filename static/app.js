// Send a request to the Flask API. Return a result even if the server is unavailable.
async function api(method, url, body) {
  const options = { method, headers: {} };

  if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }

  try {
    const response = await fetch(url, options);
    const data = await response.json().catch(() => null);
    return { ok: response.ok, status: response.status, data };
  } catch (error) {
    return {
      ok: false,
      status: 0,
      data: { error: "Cannot reach the server. Is it running?" }
    };
  }
}

function errorText(data) {
  if (data && typeof data.error === "string") return data.error;
  return "Something went wrong. Please try again.";
}

const form = document.getElementById("note-form");
const textBox = document.getElementById("note-text");
const saveButton = document.getElementById("save");
const message = document.getElementById("message");
const list = document.getElementById("notes");
const empty = document.getElementById("empty");

function showMessage(text, isError = false) {
  message.textContent = text;
  message.className = isError ? "error" : "muted";
}

function renderNotes(notes) {
  list.replaceChildren();
  empty.hidden = notes.length > 0;

  for (const note of notes) {
    const item = document.createElement("li");
    const noteText = document.createElement("p");
    const date = document.createElement("small");

    // textContent displays user text safely; it does not interpret HTML.
    noteText.textContent = note.text;
    date.textContent = `Saved: ${note.created_at} UTC`;

    item.append(noteText, date);
    list.appendChild(item);
  }
}

async function loadNotes() {
  const result = await api("GET", "/notes");

  if (result.ok && Array.isArray(result.data)) {
    renderNotes(result.data);
  } else {
    showMessage(errorText(result.data), true);
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  saveButton.disabled = true;
  showMessage("Saving...");

  const result = await api("POST", "/notes", { text: textBox.value });

  if (result.ok) {
    textBox.value = "";
    showMessage("Saved!");
    await loadNotes();
  } else {
    showMessage(errorText(result.data), true);
  }

  saveButton.disabled = false;
});

loadNotes();
